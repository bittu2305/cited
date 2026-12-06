import raw from "./clusters.json";

export type Cluster = {
  id: string;
  name: string;
  short: string;
  description: string;
  pillar: string;
};

export const clusters: Cluster[] = raw;

export function getCluster(id: string): Cluster | undefined {
  return clusters.find(cluster => cluster.id === id);
}

export function getClusterName(id: string): string {
  return getCluster(id)?.name ?? "Articles";
}
