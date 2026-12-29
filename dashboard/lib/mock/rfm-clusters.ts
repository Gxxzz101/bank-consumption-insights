import type { RfmClusterSummary, RfmKMeansData, RfmPoint } from "@/lib/types";

const CLUSTER_DEFS: RfmClusterSummary[] = [
  {
    id: "champions",
    name: "Champions",
    tag: "High Value",
    color: "#facc15",
    count: 35,
    avgRecency: 83.8,
    avgFrequency: 84.4,
    avgMonetary: 83.7,
  },
  {
    id: "loyal",
    name: "Loyal",
    tag: "Stable",
    color: "#2d60ff",
    count: 45,
    avgRecency: 63.8,
    avgFrequency: 68.3,
    avgMonetary: 61.8,
  },
  {
    id: "at-risk",
    name: "At-Risk",
    tag: "Needs Attention",
    color: "#ff4b4b",
    count: 28,
    avgRecency: 25.0,
    avgFrequency: 27.2,
    avgMonetary: 25.8,
  },
];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateClusterPoints(
  cluster: RfmClusterSummary,
  seed: number,
): RfmPoint[] {
  const rand = seededRandom(seed);
  const spread = 9;

  return Array.from({ length: cluster.count }, (_, i) => {
    const jitter = () => (rand() - 0.5) * spread * 2;
    return {
      id: `${cluster.id}-${i}`,
      recency: Math.min(100, Math.max(0, cluster.avgRecency + jitter())),
      frequency: Math.min(100, Math.max(0, cluster.avgFrequency + jitter())),
      monetary: Math.min(100, Math.max(0, cluster.avgMonetary + jitter())),
      cluster: cluster.id,
    };
  });
}

export const rfmKMeansMock: RfmKMeansData = {
  k: 3,
  clusters: CLUSTER_DEFS,
  points: CLUSTER_DEFS.flatMap((cluster, i) =>
    generateClusterPoints(cluster, 42 + i * 1000),
  ),
};
