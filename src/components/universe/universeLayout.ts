import { founders } from '../../data/founders';
import { businesses } from '../../data/businesses';

export type UniverseNodeKind = 'founder' | 'business';

export interface UniverseNode {
  id: string;
  kind: UniverseNodeKind;
  label: string;
  shortLabel: string;
  subtitle: string;
  category?: string;
  href: string;
  hue: number;
  accentHex: string;
  founderIds: string[];
  businessIds: string[];
  pos3D: [number, number, number];
  pos2D: [number, number];
}

export interface UniverseEdge {
  id: string;
  fromId: string;
  toId: string;
  founderId: string;
}

export const UNIVERSE_SVG_WIDTH = 960;
export const UNIVERSE_SVG_HEIGHT = 540;
export const UNIVERSE_CENTER_2D: [number, number] = [480, 270];

function shortenLabel(name: string): string {
  if (name.includes('Paper Distribution')) return 'GE · Paper Dist.';
  if (name.includes('Paper Manufacturing')) return 'GE · Paper Mfg.';
  if (name.includes('Vighnaharta Automobile')) return 'Vighnaharta Auto';
  if (name.includes('Gunjal Poultry Fertilizer')) return 'Gunjal Fertilizer';
  if (name.includes('Gunjal Poultry Farm')) return 'Gunjal Poultry';
  if (name.includes('Family Chicken Shop')) return 'Family Chicken';
  if (name.includes('Axentra Technologies')) return 'Axentra Tech';
  return name;
}

function founderAccent(id: string): string {
  switch (id) {
    case 'shubham-dalvi':
      return '#E50914';
    case 'om-gunjal':
      return '#F59E0B';
    case 'nikhil-gunjal':
      return '#10B981';
    case 'jay-gunjal':
      return '#3B82F6';
    default:
      return '#E50914';
  }
}

export function buildUniverseGraph(): {
  nodes: UniverseNode[];
  edges: UniverseEdge[];
  foundersCount: number;
  businessesCount: number;
} {
  const nodes: UniverseNode[] = [];
  const edges: UniverseEdge[] = [];

  const founderAngles = [-Math.PI * 0.78, -Math.PI * 0.22, Math.PI * 0.24, Math.PI * 0.76];
  const founderRadius3D = 5.4;
  const founderRadius2DX = 215;
  const founderRadius2DY = 128;

  const founderPos3D = new Map<string, [number, number, number]>();
  const founderPos2D = new Map<string, [number, number]>();
  const founderAccentMap = new Map<string, string>();

  founders.forEach((founder, idx) => {
    const angle = founderAngles[idx % founderAngles.length];
    const x3 = Math.cos(angle) * founderRadius3D;
    const z3 = Math.sin(angle) * founderRadius3D * 0.85;
    const y3 = (idx % 2 === 0 ? 1 : -1) * 0.85;
    const pos3D: [number, number, number] = [x3, y3, z3];

    const x2 = UNIVERSE_CENTER_2D[0] + Math.cos(angle) * founderRadius2DX;
    const y2 = UNIVERSE_CENTER_2D[1] + Math.sin(angle) * founderRadius2DY;
    const pos2D: [number, number] = [Math.round(x2), Math.round(y2)];

    const accent = founderAccent(founder.id);
    founderPos3D.set(founder.id, pos3D);
    founderPos2D.set(founder.id, pos2D);
    founderAccentMap.set(founder.id, accent);

    const ownedBizIds = businesses
      .filter((b) => b.founderIds.includes(founder.id))
      .map((b) => b.id);

    nodes.push({
      id: founder.id,
      kind: 'founder',
      label: founder.name,
      shortLabel: founder.name,
      subtitle: founder.tagline,
      href: `/founders/${founder.id}`,
      hue: founder.hue,
      accentHex: accent,
      founderIds: [founder.id],
      businessIds: ownedBizIds,
      pos3D,
      pos2D,
    });
  });

  // Position businesses strictly orbiting their real founder(s)
  const founderBizCounter = new Map<string, number>();
  const founderBizTotal = new Map<string, number>();

  businesses.forEach((biz) => {
    const primaryFounder = biz.founderIds[0];
    founderBizTotal.set(primaryFounder, (founderBizTotal.get(primaryFounder) || 0) + 1);
  });

  businesses.forEach((biz) => {
    const primaryFounderId = biz.founderIds[0];
    const fIdx = founders.findIndex((f) => f.id === primaryFounderId);
    const baseAngle = founderAngles[(fIdx >= 0 ? fIdx : 0) % founderAngles.length];
    const f3 = founderPos3D.get(primaryFounderId) || [0, 0, 0];
    const f2 = founderPos2D.get(primaryFounderId) || UNIVERSE_CENTER_2D;
    const accent = founderAccentMap.get(primaryFounderId) || '#E50914';

    const localIndex = founderBizCounter.get(primaryFounderId) || 0;
    const localTotal = Math.max(1, founderBizTotal.get(primaryFounderId) || 1);
    founderBizCounter.set(primaryFounderId, localIndex + 1);

    const spread3D = Math.min(2.1, 0.72 * Math.max(1, localTotal - 1));
    const offsetAngle3D =
      localTotal === 1
        ? 0
        : -spread3D * 0.5 + (localIndex / (localTotal - 1)) * spread3D;
    const orbitAngle3D = baseAngle + offsetAngle3D;
    const orbitRadius3D = 3.25 + (localIndex % 2) * 0.45;

    const pos3D: [number, number, number] = [
      f3[0] + Math.cos(orbitAngle3D) * orbitRadius3D,
      f3[1] + (localIndex % 2 === 0 ? 1.15 : -1.05) + (localTotal === 4 ? (localIndex - 1.5) * 0.28 : 0),
      f3[2] + Math.sin(orbitAngle3D) * orbitRadius3D * 0.9,
    ];

    const spread2D = localTotal === 4 ? 1.72 : localTotal === 3 ? 1.4 : 0.95;
    const offsetAngle2D =
      localTotal === 1
        ? 0
        : -spread2D * 0.5 + (localIndex / (localTotal - 1)) * spread2D;
    const orbitAngle2D = baseAngle + offsetAngle2D;
    const rx2 = localTotal === 4 ? 156 : 142;
    const ry2 = localTotal === 4 ? 104 : 96;

    const rawX2 = f2[0] + Math.cos(orbitAngle2D) * rx2;
    const rawY2 = f2[1] + Math.sin(orbitAngle2D) * ry2;
    const pos2D: [number, number] = [
      Math.round(Math.max(88, Math.min(UNIVERSE_SVG_WIDTH - 88, rawX2))),
      Math.round(Math.max(52, Math.min(UNIVERSE_SVG_HEIGHT - 52, rawY2))),
    ];

    nodes.push({
      id: biz.id,
      kind: 'business',
      label: biz.name,
      shortLabel: shortenLabel(biz.name),
      subtitle: biz.tagline,
      category: biz.category,
      href: `/businesses/${biz.id}`,
      hue: biz.hue,
      accentHex: accent,
      founderIds: [...biz.founderIds],
      businessIds: [biz.id],
      pos3D,
      pos2D,
    });

    biz.founderIds.forEach((fid) => {
      edges.push({
        id: `${fid}->${biz.id}`,
        fromId: fid,
        toId: biz.id,
        founderId: fid,
      });
    });
  });

  return {
    nodes,
    edges,
    foundersCount: founders.length,
    businessesCount: businesses.length,
  };
}
