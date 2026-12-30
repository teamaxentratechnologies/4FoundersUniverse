import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, ZoomIn, ZoomOut, Pause, Play } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useMotionProfile } from '../../context/MotionProfileContext';
import type { UniverseEdge, UniverseNode } from './universeLayout';

interface UniverseScene3DProps {
  nodes: UniverseNode[];
  edges: UniverseEdge[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onFatalError: () => void;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 7.6, 17.5);
const _pointer = new THREE.Vector2();
const _targetScale = new THREE.Vector3();
const _dummy = new THREE.Object3D();

/**
 * Interactive Three.js 3D Founder-Business Universe (#04, #17, #23).
 * Strict GPU lifecycle, RoomEnvironment reflections, composite multi-part
 * orbital nodes, non-hijacking OrbitControls, throttled raycasting, software-GL
 * pacing, and a collapsible non-blurred bottom control dock.
 */
export default function UniverseScene3D({
  nodes,
  edges,
  selectedId,
  onSelect,
  onFatalError,
}: UniverseScene3DProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { tokens, isTabVisible, isSoftwareGl } = useMotionProfile();

  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef<string | null>(selectedId);
  const isDarkRef = useRef<boolean>(isDark);
  const isTabVisibleRef = useRef<boolean>(isTabVisible);
  const onSelectRef = useRef(onSelect);
  const onFatalErrorRef = useRef(onFatalError);

  const [autoRotate, setAutoRotate] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  const controlsApiRef = useRef<{
    zoomIn: () => void;
    zoomOut: () => void;
    reset: () => void;
    applyTheme: (dark: boolean) => void;
    applySelection: (selId: string | null) => void;
  } | null>(null);

  selectedIdRef.current = selectedId;
  isDarkRef.current = isDark;
  isTabVisibleRef.current = isTabVisible;
  onSelectRef.current = onSelect;
  onFatalErrorRef.current = onFatalError;
  autoRotateRef.current = autoRotate;

  // Keep edge adjacency lookup fast
  const relatedMap = useMemo(() => {
    const map = new Map<string, Set<string>>();
    nodes.forEach((n) => {
      const set = new Set<string>([n.id]);
      if (n.kind === 'founder') {
        n.businessIds.forEach((bid) => set.add(bid));
      } else {
        n.founderIds.forEach((fid) => set.add(fid));
      }
      map.set(n.id, set);
    });
    return map;
  }, [nodes]);
  const relatedMapRef = useRef(relatedMap);
  relatedMapRef.current = relatedMap;

  useEffect(() => {
    controlsApiRef.current?.applyTheme(isDark);
  }, [isDark]);

  useEffect(() => {
    controlsApiRef.current?.applySelection(selectedId);
  }, [selectedId]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let rafId = 0;
    let paceTimeoutId = 0;
    let disposed = false;
    let isInView = true;

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometriesToDispose.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materialsToDispose.push(m);
      return m;
    };

    try {
      const initialWidth = Math.max(320, mount.clientWidth || 800);
      const initialHeight = Math.max(320, mount.clientHeight || 480);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
      });
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, tokens.maxDpr)
      );
      renderer.setSize(initialWidth, initialHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';

      mount.innerHTML = '';
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const darkBg = new THREE.Color('#09090D');
      const lightBg = new THREE.Color('#E8EEF5');
      scene.background = isDarkRef.current ? darkBg : lightBg;
      scene.fog = new THREE.FogExp2(
        isDarkRef.current ? 0x09090d : 0xe8eef5,
        isDarkRef.current ? 0.022 : 0.018
      );

      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTarget = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envTarget.texture;
      roomEnv.dispose();

      const camera = new THREE.PerspectiveCamera(44, initialWidth / initialHeight, 0.1, 120);
      camera.position.copy(DEFAULT_CAMERA_POS);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      // Keep native page scrolling authoritative — zoom via dock buttons or Shift+wheel
      controls.enableZoom = false;
      controls.minDistance = 8.5;
      controls.maxDistance = 29;
      controls.maxPolarAngle = Math.PI * 0.72;
      controls.minPolarAngle = Math.PI * 0.16;

      let userInteracted = false;
      controls.addEventListener('start', () => {
        userInteracted = true;
      });

      // Balanced studio 3-point lighting
      const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x1e1b2e, 1.15);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.2);
      keyLight.position.set(12, 14, 10);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xe50914, 1.55);
      rimLight.position.set(-14, 4, -10);
      scene.add(rimLight);

      const universeRoot = new THREE.Group();
      scene.add(universeRoot);

      // Background InstancedMesh starfield
      const starCount = isSoftwareGl ? 90 : 180;
      const starGeo = trackGeo(new THREE.OctahedronGeometry(0.065, 0));
      const starMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: isDarkRef.current ? 0xe2e8f0 : 0x475569,
          transparent: true,
          opacity: isDarkRef.current ? 0.55 : 0.25,
        })
      );
      const starField = new THREE.InstancedMesh(starGeo, starMat, starCount);
      for (let i = 0; i < starCount; i++) {
        const theta = ((i * 2.39996) % (Math.PI * 2));
        const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
        const r = 20 + (i % 7) * 3.1;
        _dummy.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi) * 0.65,
          r * Math.sin(phi) * Math.sin(theta)
        );
        const s = 0.6 + (i % 4) * 0.35;
        _dummy.scale.set(s, s, s);
        _dummy.updateMatrix();
        starField.setMatrixAt(i, _dummy.matrix);
      }
      starField.instanceMatrix.needsUpdate = true;
      starField.computeBoundingSphere();
      scene.add(starField);

      // Ambient reference orbital rings on floor plane
      const ringMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: isDarkRef.current ? 0xffffff : 0x334155,
          transparent: true,
          opacity: isDarkRef.current ? 0.08 : 0.1,
          side: THREE.DoubleSide,
        })
      );
      const innerPlaneRing = new THREE.Mesh(
        trackGeo(new THREE.RingGeometry(5.32, 5.38, 72)),
        ringMat
      );
      innerPlaneRing.rotation.x = -Math.PI / 2;
      innerPlaneRing.position.y = -0.35;
      universeRoot.add(innerPlaneRing);

      const outerPlaneRing = new THREE.Mesh(
        trackGeo(new THREE.RingGeometry(8.92, 8.98, 96)),
        ringMat
      );
      outerPlaneRing.rotation.x = -Math.PI / 2;
      outerPlaneRing.position.y = -0.5;
      universeRoot.add(outerPlaneRing);

      // Central Universe Core composite hub
      const coreGroup = new THREE.Group();
      const coreOcta = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.95, 1)),
        trackMat(
          new THREE.MeshPhysicalMaterial({
            color: 0x16161d,
            metalness: 0.78,
            roughness: 0.22,
            emissive: new THREE.Color(0xe50914),
            emissiveIntensity: 0.35,
            clearcoat: 0.8,
          })
        )
      );
      coreGroup.add(coreOcta);

      const coreRingA = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.42, 0.04, 14, 64)),
        trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xe50914,
            metalness: 0.82,
            roughness: 0.24,
            emissive: new THREE.Color(0xe50914),
            emissiveIntensity: 0.45,
          })
        )
      );
      coreRingA.rotation.x = Math.PI * 0.36;
      coreGroup.add(coreRingA);

      const coreRingB = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.78, 0.025, 12, 64)),
        trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xf1f5f9,
            metalness: 0.9,
            roughness: 0.18,
          })
        )
      );
      coreRingB.rotation.y = Math.PI * 0.28;
      coreRingB.rotation.x = -Math.PI * 0.22;
      coreGroup.add(coreRingB);
      universeRoot.add(coreGroup);

      // Shared geometries for nodes
      const founderCoreGeo = trackGeo(new THREE.IcosahedronGeometry(0.66, 2));
      const founderRingGeo = trackGeo(new THREE.TorusGeometry(0.96, 0.055, 14, 48));
      const founderProxyGeo = trackGeo(new THREE.SphereGeometry(1.25, 12, 12));

      const bizCoreGeo = trackGeo(new THREE.SphereGeometry(0.42, 20, 16));
      const bizRingGeo = trackGeo(new THREE.TorusGeometry(0.62, 0.036, 12, 36));
      const bizProxyGeo = trackGeo(new THREE.SphereGeometry(0.9, 10, 10));

      const proxyMat = trackMat(
        new THREE.MeshBasicMaterial({ visible: false })
      );

      interface NodeVisual {
        node: UniverseNode;
        group: THREE.Group;
        ring: THREE.Mesh;
        coreMat: THREE.MeshPhysicalMaterial;
        ringMat: THREE.MeshStandardMaterial;
        proxy: THREE.Mesh;
        baseY: number;
        phase: number;
      }

      const nodeVisuals = new Map<string, NodeVisual>();
      const pickables: THREE.Object3D[] = [];

      nodes.forEach((node, idx) => {
        const isFounder = node.kind === 'founder';
        const color = new THREE.Color(node.accentHex);

        const group = new THREE.Group();
        group.position.set(node.pos3D[0], node.pos3D[1], node.pos3D[2]);

        const coreMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: isFounder ? color : 0x181820,
            metalness: isFounder ? 0.55 : 0.72,
            roughness: isFounder ? 0.24 : 0.28,
            clearcoat: 0.75,
            clearcoatRoughness: 0.2,
            emissive: color,
            emissiveIntensity: isFounder ? 0.35 : 0.22,
          })
        );
        const coreMesh = new THREE.Mesh(
          isFounder ? founderCoreGeo : bizCoreGeo,
          coreMat
        );
        group.add(coreMesh);

        const ringMatNode = trackMat(
          new THREE.MeshStandardMaterial({
            color,
            metalness: 0.85,
            roughness: 0.2,
            emissive: color,
            emissiveIntensity: isFounder ? 0.32 : 0.16,
          })
        );
        const ring = new THREE.Mesh(
          isFounder ? founderRingGeo : bizRingGeo,
          ringMatNode
        );
        ring.rotation.x = Math.PI * 0.42 + idx * 0.18;
        ring.rotation.y = idx * 0.3;
        group.add(ring);

        const proxy = new THREE.Mesh(
          isFounder ? founderProxyGeo : bizProxyGeo,
          proxyMat
        );
        proxy.userData = { nodeId: node.id, label: node.label };
        group.add(proxy);
        pickables.push(proxy);

        universeRoot.add(group);
        nodeVisuals.set(node.id, {
          node,
          group,
          ring,
          coreMat,
          ringMat: ringMatNode,
          proxy,
          baseY: node.pos3D[1],
          phase: idx * 0.9,
        });
      });

      // Curved relationship arcs: Core → Founders + Real Founders → Businesses
      interface EdgeVisual {
        fromId: string;
        toId: string;
        mat: THREE.MeshBasicMaterial;
      }
      const edgeVisuals: EdgeVisual[] = [];

      const createArc = (
        p0: THREE.Vector3,
        p2: THREE.Vector3,
        colorHex: string,
        radius: number,
        opacity: number,
        fromId: string,
        toId: string
      ) => {
        const mid = p0.clone().add(p2).multiplyScalar(0.5);
        mid.y += 1.05;
        const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
        const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 22, radius, 6, false));
        const mat = trackMat(
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(colorHex),
            transparent: true,
            opacity,
          })
        );
        const mesh = new THREE.Mesh(tubeGeo, mat);
        universeRoot.add(mesh);
        edgeVisuals.push({ fromId, toId, mat });
      };

      const origin = new THREE.Vector3(0, 0, 0);
      nodes
        .filter((n) => n.kind === 'founder')
        .forEach((f) => {
          createArc(
            origin,
            new THREE.Vector3(...f.pos3D),
            f.accentHex,
            0.032,
            0.42,
            '__core__',
            f.id
          );
        });

      edges.forEach((edge) => {
        const from = nodeVisuals.get(edge.fromId);
        const to = nodeVisuals.get(edge.toId);
        if (!from || !to) return;
        createArc(
          new THREE.Vector3(...from.node.pos3D),
          new THREE.Vector3(...to.node.pos3D),
          from.node.accentHex,
          0.028,
          0.34,
          edge.fromId,
          edge.toId
        );
      });

      const applyTheme = (dark: boolean) => {
        scene.background = dark ? darkBg : lightBg;
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.set(dark ? 0x09090d : 0xe8eef5);
          scene.fog.density = dark ? 0.022 : 0.018;
        }
        starMat.color.set(dark ? 0xe2e8f0 : 0x475569);
        starMat.opacity = dark ? 0.55 : 0.25;
        ringMat.color.set(dark ? 0xffffff : 0x334155);
        ringMat.opacity = dark ? 0.08 : 0.1;
        nodeVisuals.forEach((v) => {
          if (v.node.kind === 'business') {
            v.coreMat.color.set(dark ? 0x181820 : 0xf1f5f9);
          }
        });
      };

      const applySelection = (selId: string | null) => {
        const related = selId ? relatedMapRef.current.get(selId) : null;
        nodeVisuals.forEach((v) => {
          const isSel = selId === v.node.id;
          const isRelated = related ? related.has(v.node.id) : true;
          v.coreMat.emissiveIntensity = isSel
            ? 0.95
            : isRelated
            ? v.node.kind === 'founder'
              ? 0.45
              : 0.28
            : 0.06;
          v.ringMat.emissiveIntensity = isSel
            ? 0.85
            : isRelated
            ? 0.3
            : 0.05;
        });

        edgeVisuals.forEach((ev) => {
          if (!selId) {
            ev.mat.opacity = ev.fromId === '__core__' ? 0.42 : 0.34;
            return;
          }
          const isCoreToSel =
            ev.fromId === '__core__' && (related?.has(ev.toId) ?? false);
          const isEdgeActive =
            ev.fromId === selId || ev.toId === selId || isCoreToSel;
          ev.mat.opacity = isEdgeActive ? 0.88 : 0.09;
        });
      };

      applyTheme(isDarkRef.current);
      applySelection(selectedIdRef.current);

      controlsApiRef.current = {
        zoomIn: () => {
          if (!controls) return;
          const dir = camera.position.clone().sub(controls.target);
          const nextLen = Math.max(controls.minDistance, dir.length() * 0.82);
          camera.position.copy(controls.target).add(dir.setLength(nextLen));
          controls.update();
        },
        zoomOut: () => {
          if (!controls) return;
          const dir = camera.position.clone().sub(controls.target);
          const nextLen = Math.min(controls.maxDistance, dir.length() * 1.22);
          camera.position.copy(controls.target).add(dir.setLength(nextLen));
          controls.update();
        },
        reset: () => {
          if (!controls) return;
          camera.position.copy(DEFAULT_CAMERA_POS);
          controls.target.set(0, 0, 0);
          universeRoot.rotation.set(0, 0, 0);
          userInteracted = false;
          controls.update();
        },
        applyTheme,
        applySelection,
      };

      // Pre-warm shaders on real GPUs only
      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Raycasting (throttled on pointermove)
      const raycaster = new THREE.Raycaster();
      let hoveredId: string | null = null;
      let lastRayTime = 0;

      const updatePointer = (clientX: number, clientY: number) => {
        const rect = renderer!.domElement.getBoundingClientRect();
        _pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        _pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      };

      const onPointerMove = (e: PointerEvent) => {
        const now = performance.now();
        if (now - lastRayTime < 45) return;
        lastRayTime = now;
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(_pointer, camera);
        const hits = raycaster.intersectObjects(pickables, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.nodeId as string;
          const label = hits[0].object.userData.label as string;
          if (hitId !== hoveredId) {
            hoveredId = hitId;
            setHoveredLabel(label);
            renderer!.domElement.style.cursor = 'pointer';
          }
        } else if (hoveredId !== null) {
          hoveredId = null;
          setHoveredLabel(null);
          renderer!.domElement.style.cursor = 'grab';
        }
      };

      let pointerDownPos: { x: number; y: number } | null = null;
      const onPointerDown = (e: PointerEvent) => {
        pointerDownPos = { x: e.clientX, y: e.clientY };
      };
      const onPointerUp = (e: PointerEvent) => {
        if (!pointerDownPos) return;
        const dist = Math.hypot(
          e.clientX - pointerDownPos.x,
          e.clientY - pointerDownPos.y
        );
        pointerDownPos = null;
        if (dist > 6) return; // Ignore drag release
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(_pointer, camera);
        const hits = raycaster.intersectObjects(pickables, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.nodeId as string;
          onSelectRef.current(hitId);
        }
      };

      const onWheel = (e: WheelEvent) => {
        if (!e.shiftKey || !controls) return;
        e.preventDefault();
        if (e.deltaY < 0) controlsApiRef.current?.zoomIn();
        else controlsApiRef.current?.zoomOut();
      };

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const onContextRestored = () => {
        setContextLost(false);
      };

      renderer.domElement.style.cursor = 'grab';
      renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
      renderer.domElement.addEventListener('pointerdown', onPointerDown, { passive: true });
      renderer.domElement.addEventListener('pointerup', onPointerUp, { passive: true });
      renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

      const resizeObserver = new ResizeObserver((entries) => {
        if (!renderer || disposed) return;
        const rect = entries[0]?.contentRect;
        if (!rect || rect.width < 10 || rect.height < 10) return;
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height, false);
      });
      resizeObserver.observe(mount);

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          isInView = entries[0]?.isIntersecting ?? true;
          if (isInView && !rafId && !disposed) {
            rafId = window.requestAnimationFrame(tick);
          }
        },
        { threshold: 0.02 }
      );
      intersectionObserver.observe(mount);

      const gl = renderer.getContext();
      const afterDraw = (cb: FrameRequestCallback) => {
        if (!isSoftwareGl || typeof (gl as WebGL2RenderingContext).fenceSync !== 'function') {
          rafId = window.requestAnimationFrame(cb);
          return;
        }
        const gl2 = gl as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) {
          rafId = window.requestAnimationFrame(cb);
          return;
        }
        const poll = () => {
          if (disposed) {
            gl2.deleteSync(sync);
            return;
          }
          const status = gl2.clientWaitSync(sync, 0, 0);
          if (
            status === gl2.ALREADY_SIGNALED ||
            status === gl2.CONDITION_SATISFIED ||
            status === gl2.WAIT_FAILED
          ) {
            gl2.deleteSync(sync);
            paceTimeoutId = window.setTimeout(() => {
              rafId = window.requestAnimationFrame(cb);
            }, 24);
          } else {
            paceTimeoutId = window.setTimeout(poll, 10);
          }
        };
        paceTimeoutId = window.setTimeout(poll, 10);
      };

      const startTime = performance.now();
      const tick = (now: number) => {
        rafId = 0;
        if (disposed || !renderer || !controls) return;
        if (!isInView || !isTabVisibleRef.current) return;

        const t = (now - startTime) * 0.001;

        if (autoRotateRef.current) {
          universeRoot.rotation.y += userInteracted ? 0.0012 : 0.0028;
        }

        coreRingA.rotation.z = t * 0.45;
        coreRingB.rotation.z = -t * 0.32;
        coreOcta.rotation.y = t * 0.35;

        const sel = selectedIdRef.current;
        nodeVisuals.forEach((v) => {
          v.group.position.y = v.baseY + Math.sin(t * 1.1 + v.phase) * 0.14;
          v.ring.rotation.z = t * (v.node.kind === 'founder' ? 0.42 : 0.28);
          const isHighlighted = sel === v.node.id || hoveredId === v.node.id;
          const target = isHighlighted ? 1.24 : 1.0;
          _targetScale.set(target, target, target);
          v.group.scale.lerp(_targetScale, 0.12);
        });

        controls.update();
        renderer.render(scene, camera);
        afterDraw(tick);
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        disposed = true;
        controlsApiRef.current = null;
        if (rafId) window.cancelAnimationFrame(rafId);
        if (paceTimeoutId) window.clearTimeout(paceTimeoutId);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();

        renderer?.domElement.removeEventListener('pointermove', onPointerMove);
        renderer?.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer?.domElement.removeEventListener('pointerup', onPointerUp);
        renderer?.domElement.removeEventListener('wheel', onWheel);
        renderer?.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer?.domElement.removeEventListener('webglcontextrestored', onContextRestored);

        controls?.dispose();
        geometriesToDispose.forEach((g) => g.dispose());
        materialsToDispose.forEach((m) => m.dispose());
        envTarget?.dispose();
        pmrem?.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      };
    } catch {
      disposed = true;
      controlsApiRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (paceTimeoutId) window.clearTimeout(paceTimeoutId);
      controls?.dispose();
      envTarget?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
      onFatalErrorRef.current();
      return undefined;
    }
  }, [nodes, edges, isSoftwareGl, tokens.maxDpr]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Dedicated empty Three.js mount container */}
      <div
        ref={mountRef}
        data-testid="universe-3d-canvas-host"
        className="h-full w-full"
      />

      {/* Hover Tooltip (solid/translucent non-blurred surface over WebGL) */}
      {hoveredLabel && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 rounded-lg border border-white/15 bg-[#0C0C10]/90 px-3 py-1.5 text-xs font-bold text-white light:border-slate-900/15 light:bg-white/95 light:text-slate-900"
        >
          {hoveredLabel}
        </div>
      )}

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#09090D]/90 text-sm font-semibold text-white light:bg-slate-100/95 light:text-slate-900">
          Restoring 3D scene…
        </div>
      )}

      {/* Collapsible Bottom Control Dock (NO backdrop-blur over active WebGL canvas) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3">
        <div className="pointer-events-auto flex flex-col items-center gap-2 rounded-xl border border-white/15 bg-[#0C0C10]/92 px-3 py-2 text-white shadow-lg light:border-slate-900/15 light:bg-white/94 light:text-slate-900">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setControlsOpen((o) => !o)}
              aria-expanded={controlsOpen}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors hover:bg-white/10 light:hover:bg-slate-900/10"
            >
              Controls
              {controlsOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
            </button>
            <span className="h-3.5 w-px bg-white/15 light:bg-slate-900/15" />
            <span className="text-[11px] text-neutral-300 light:text-slate-600">
              Drag to orbit · Click node
            </span>
          </div>

          {controlsOpen && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-white/10 pt-2 light:border-slate-900/10">
              <button
                type="button"
                onClick={() => controlsApiRef.current?.zoomIn()}
                aria-label="Zoom in 3D universe"
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold hover:border-[#E50914] hover:text-[#E50914] light:border-slate-300"
              >
                <ZoomIn className="h-3.5 w-3.5" /> Zoom In
              </button>
              <button
                type="button"
                onClick={() => controlsApiRef.current?.zoomOut()}
                aria-label="Zoom out 3D universe"
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold hover:border-[#E50914] hover:text-[#E50914] light:border-slate-300"
              >
                <ZoomOut className="h-3.5 w-3.5" /> Zoom Out
              </button>
              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                aria-label={autoRotate ? 'Pause orbit rotation' : 'Resume orbit rotation'}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold hover:border-[#E50914] hover:text-[#E50914] light:border-slate-300"
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {autoRotate ? 'Pause' : 'Orbit'}
              </button>
              <button
                type="button"
                onClick={() => controlsApiRef.current?.reset()}
                aria-label="Reset 3D camera"
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold hover:border-[#E50914] hover:text-[#E50914] light:border-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
