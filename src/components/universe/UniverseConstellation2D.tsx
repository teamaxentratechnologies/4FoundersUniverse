import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import {
  UNIVERSE_CENTER_2D,
  UNIVERSE_SVG_HEIGHT,
  UNIVERSE_SVG_WIDTH,
  type UniverseEdge,
  type UniverseNode,
} from './universeLayout';

interface UniverseConstellation2DProps {
  nodes: UniverseNode[];
  edges: UniverseEdge[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

/**
 * Accessible 2D SVG Constellation view (#23 fallback & toggle).
 * Uses exact founder-business ownership edges and non-color selection cues
 * (stroke width, double halo ring, and font weight) so every relationship is
 * readable on lite, reduced-motion, or non-WebGL browsers.
 */
export default function UniverseConstellation2D({
  nodes,
  edges,
  selectedId,
  onSelect,
}: UniverseConstellation2DProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const related = new Set<string>();
  if (selectedId) {
    related.add(selectedId);
    const selNode = nodeMap.get(selectedId);
    if (selNode) {
      selNode.founderIds.forEach((fid) => related.add(fid));
      selNode.businessIds.forEach((bid) => related.add(bid));
    }
  }

  return (
    <div
      data-testid="universe-2d-constellation"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#09090D] p-2 light:bg-[#E8EEF5]"
    >
      <svg
        viewBox={`0 0 ${UNIVERSE_SVG_WIDTH} ${UNIVERSE_SVG_HEIGHT}`}
        className="block h-full w-full max-w-full"
        role="img"
        aria-label="Interactive constellation mapping all 4 founders and their 12 businesses"
      >
        {/* Subtle orbital reference rings */}
        <ellipse
          cx={UNIVERSE_CENTER_2D[0]}
          cy={UNIVERSE_CENTER_2D[1]}
          rx={215}
          ry={128}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.1)'}
          strokeDasharray="4 6"
        />
        <ellipse
          cx={UNIVERSE_CENTER_2D[0]}
          cy={UNIVERSE_CENTER_2D[1]}
          rx={395}
          ry={215}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.08)'}
          strokeDasharray="2 8"
        />

        {/* Core → Founder connections */}
        {nodes
          .filter((n) => n.kind === 'founder')
          .map((founder) => {
            const active = !selectedId || related.has(founder.id);
            return (
              <line
                key={`core-${founder.id}`}
                x1={UNIVERSE_CENTER_2D[0]}
                y1={UNIVERSE_CENTER_2D[1]}
                x2={founder.pos2D[0]}
                y2={founder.pos2D[1]}
                stroke={founder.accentHex}
                strokeWidth={active ? 2 : 1}
                strokeOpacity={active ? 0.55 : 0.14}
              />
            );
          })}

        {/* Founder → Business real ownership edges */}
        {edges.map((edge) => {
          const from = nodeMap.get(edge.fromId);
          const to = nodeMap.get(edge.toId);
          if (!from || !to) return null;
          const active =
            !selectedId || edge.fromId === selectedId || edge.toId === selectedId;
          const mx = (from.pos2D[0] + to.pos2D[0]) / 2;
          const my = (from.pos2D[1] + to.pos2D[1]) / 2 - 14;
          return (
            <path
              key={edge.id}
              d={`M ${from.pos2D[0]} ${from.pos2D[1]} Q ${mx} ${my} ${to.pos2D[0]} ${to.pos2D[1]}`}
              fill="none"
              stroke={from.accentHex}
              strokeWidth={active && selectedId ? 2.6 : active ? 1.6 : 1}
              strokeOpacity={active ? 0.78 : 0.14}
            />
          );
        })}

        {/* Universe center hub */}
        <g>
          <circle
            cx={UNIVERSE_CENTER_2D[0]}
            cy={UNIVERSE_CENTER_2D[1]}
            r={34}
            fill={isDark ? '#14141A' : '#FFFFFF'}
            stroke="#E50914"
            strokeWidth={2}
          />
          <text
            x={UNIVERSE_CENTER_2D[0]}
            y={UNIVERSE_CENTER_2D[1] + 4}
            textAnchor="middle"
            className="fill-white text-[13px] font-black tracking-tight light:fill-slate-900"
            fill={isDark ? '#FFFFFF' : '#0F172A'}
          >
            4FU
          </text>
        </g>

        {/* Nodes */}
        {nodes.map((node) => {
          const isFounder = node.kind === 'founder';
          const isSel = selectedId === node.id;
          const isDimmed = selectedId !== null && !related.has(node.id);
          const r = isFounder ? 21 : 12;

          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`Select ${node.kind} ${node.label}`}
              aria-pressed={isSel}
              onClick={() => onSelect(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(node.id);
                }
              }}
              style={{
                cursor: 'pointer',
                opacity: isDimmed ? 0.35 : 1,
                transition: 'opacity 180ms ease',
              }}
            >
              {isSel && (
                <circle
                  cx={node.pos2D[0]}
                  cy={node.pos2D[1]}
                  r={r + 8}
                  fill="none"
                  stroke={node.accentHex}
                  strokeWidth={2.2}
                  strokeDasharray="4 3"
                />
              )}
              <circle
                cx={node.pos2D[0]}
                cy={node.pos2D[1]}
                r={r}
                fill={isFounder ? node.accentHex : isDark ? '#181820' : '#FFFFFF'}
                stroke={node.accentHex}
                strokeWidth={isSel ? 3 : isFounder ? 2.5 : 1.8}
              />
              {isFounder && (
                <text
                  x={node.pos2D[0]}
                  y={node.pos2D[1] + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#FFFFFF"
                >
                  {node.label
                    .split(' ')
                    .map((p) => p[0])
                    .join('')}
                </text>
              )}
              <text
                x={node.pos2D[0]}
                y={node.pos2D[1] + r + 15}
                textAnchor="middle"
                fontSize={isFounder ? '12.5' : '10.5'}
                fontWeight={isSel || isFounder ? '700' : '600'}
                fill={isDark ? (isFounder ? '#FFFFFF' : '#E2E8F0') : isFounder ? '#0F172A' : '#334155'}
              >
                {node.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
