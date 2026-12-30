import React, { Component, Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Network, User, Building2 } from 'lucide-react';
import { useMotionProfile } from '../../context/MotionProfileContext';
import SectionHeader from '../SectionHeader';
import UniverseConstellation2D from './UniverseConstellation2D';
import { buildUniverseGraph, type UniverseNode } from './universeLayout';

const UniverseScene3D = lazy(() => import('./UniverseScene3D'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class UniverseErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Interactive Founder-Business Universe Explorer (#04, #17, #23).
 * Lazy-loads the Three.js 3D scene only when scrolled near viewport and when
 * supported by the active motion profile. Always provides a 2D SVG constellation
 * view and a full accessible HTML directory of all 4 founders and 12 businesses.
 */
export default function UniverseExplorer() {
  const { tokens, supportsWebGl, reportGraphicsFailure } = useMotionProfile();
  const graph = useMemo(() => buildUniverseGraph(), []);

  const [selectedId, setSelectedId] = useState<string | null>(
    graph.nodes[0]?.id ?? null
  );
  const [prefer3D, setPrefer3D] = useState<boolean>(true);
  const [sceneFailed, setSceneFailed] = useState<boolean>(false);
  const [nearViewport, setNearViewport] = useState<boolean>(false);
  const hostRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNearViewport(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: '220px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const canRender3D = tokens.enable3D && supportsWebGl && !sceneFailed;
  const showing3D = canRender3D && prefer3D && nearViewport;

  const selectedNode: UniverseNode | null = useMemo(
    () => graph.nodes.find((n) => n.id === selectedId) ?? null,
    [graph.nodes, selectedId]
  );

  const connectedNodes = useMemo(() => {
    if (!selectedNode) return [];
    if (selectedNode.kind === 'founder') {
      return graph.nodes.filter((n) => selectedNode.businessIds.includes(n.id));
    }
    return graph.nodes.filter((n) => selectedNode.founderIds.includes(n.id));
  }, [graph.nodes, selectedNode]);

  const handleFatal3DError = () => {
    setSceneFailed(true);
    setPrefer3D(false);
    reportGraphicsFailure();
  };

  return (
    <section
      id="universe"
      ref={hostRef}
      data-testid="universe-explorer"
      className="wrap scroll-mt-24 py-20 md:py-28"
    >
      <SectionHeader
        eyebrow="Interactive Network"
        title="The Founder–Business Universe"
        sub={`Explore how our ${graph.foundersCount} founders connect directly to all ${graph.businessesCount} active ventures in an interactive map.`}
        action={
          <div
            role="group"
            aria-label="Universe display mode"
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 p-1 light:border-slate-300 light:bg-white/80"
          >
            <button
              type="button"
              onClick={() => setPrefer3D(true)}
              disabled={!canRender3D}
              aria-pressed={prefer3D && canRender3D}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                prefer3D && canRender3D
                  ? 'bg-[#E50914] text-white'
                  : 'text-neutral-300 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 light:text-slate-700 light:hover:text-slate-900'
              }`}
            >
              <Box className="h-3.5 w-3.5" /> 3D View
            </button>
            <button
              type="button"
              onClick={() => setPrefer3D(false)}
              aria-pressed={!prefer3D || !canRender3D}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                !prefer3D || !canRender3D
                  ? 'bg-[#E50914] text-white'
                  : 'text-neutral-300 hover:text-white light:text-slate-700 light:hover:text-slate-900'
              }`}
            >
              <Network className="h-3.5 w-3.5" /> 2D Map
            </button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Interactive Canvas / SVG Stage */}
        <div className="relative h-[420px] min-w-0 overflow-hidden rounded-2xl border border-white/12 bg-[#09090D] sm:h-[480px] lg:col-span-8 lg:h-[520px] light:border-slate-300/80 light:bg-[#E8EEF5]">
          {showing3D ? (
            <UniverseErrorBoundary onError={handleFatal3DError}>
              <Suspense
                fallback={
                  <UniverseConstellation2D
                    nodes={graph.nodes}
                    edges={graph.edges}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                  />
                }
              >
                <UniverseScene3D
                  nodes={graph.nodes}
                  edges={graph.edges}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  onFatalError={handleFatal3DError}
                />
              </Suspense>
            </UniverseErrorBoundary>
          ) : (
            <UniverseConstellation2D
              nodes={graph.nodes}
              edges={graph.edges}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}
        </div>

        {/* Selected Node Details Panel (stable min-height prevents CLS above #journey) */}
        <div className="flex min-h-[480px] min-w-0 flex-col justify-between rounded-2xl border border-white/12 bg-[#141414]/80 p-6 lg:col-span-4 lg:min-h-0 light:border-slate-300/80 light:bg-white/85">
          {selectedNode ? (
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E50914] light:text-[#C20812]">
                {selectedNode.kind === 'founder' ? (
                  <User className="h-3.5 w-3.5" />
                ) : (
                  <Building2 className="h-3.5 w-3.5" />
                )}
                <span>
                  {selectedNode.kind === 'founder'
                    ? 'Founder Profile'
                    : selectedNode.category || 'Business Venture'}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight text-white light:text-slate-900">
                {selectedNode.label}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] light:text-slate-700">
                {selectedNode.subtitle}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5 light:border-slate-200">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 light:text-slate-600">
                  {selectedNode.kind === 'founder'
                    ? `Connected Ventures (${connectedNodes.length})`
                    : 'Led By Founder'}
                </p>
                <ul className="space-y-2">
                  {connectedNodes.map((cn) => (
                    <li key={cn.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(cn.id)}
                        className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-xs font-semibold text-white transition-colors hover:border-[#E50914]/60 hover:bg-[#E50914]/10 light:border-slate-200 light:bg-slate-50 light:text-slate-900 light:hover:border-[#DC2626]"
                      >
                        <span className="truncate">{cn.label}</span>
                        <span
                          aria-hidden="true"
                          className="ml-2 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: cn.accentHex }}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {selectedNode && (
            <div className="mt-6 pt-4">
              <Link
                to={selectedNode.href}
                className="btn btn-red w-full justify-center text-sm"
              >
                Open {selectedNode.kind === 'founder' ? 'Founder' : 'Business'} Profile
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Always-available accessible HTML index for keyboard & screen reader users */}
      <div className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-[#141414]/40 p-5 md:grid-cols-2 light:border-slate-200 light:bg-white/70">
        <div className="min-w-0">
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 light:text-slate-600">
            Founders ({graph.foundersCount})
          </p>
          <div className="flex flex-wrap gap-2">
            {graph.nodes
              .filter((n) => n.kind === 'founder')
              .map((n) => (
                <Link
                  key={n.id}
                  to={n.href}
                  onFocus={() => setSelectedId(n.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    selectedId === n.id
                      ? 'border-[#E50914] bg-[#E50914]/15 text-white light:text-slate-900'
                      : 'border-white/12 bg-white/5 text-neutral-200 hover:border-[#E50914]/60 light:border-slate-300 light:bg-white light:text-slate-800'
                  }`}
                >
                  {n.label}
                </Link>
              ))}
          </div>
        </div>
        <div className="min-w-0">
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 light:text-slate-600">
            Businesses ({graph.businessesCount})
          </p>
          <div className="flex flex-wrap gap-2">
            {graph.nodes
              .filter((n) => n.kind === 'business')
              .map((n) => (
                <Link
                  key={n.id}
                  to={n.href}
                  onFocus={() => setSelectedId(n.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    selectedId === n.id
                      ? 'border-[#E50914] bg-[#E50914]/15 text-white light:text-slate-900'
                      : 'border-white/12 bg-white/5 text-neutral-200 hover:border-[#E50914]/60 light:border-slate-300 light:bg-white light:text-slate-800'
                  }`}
                >
                  {n.shortLabel}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
