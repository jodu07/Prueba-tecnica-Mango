export type NormalRangeResponse = { min: number; max: number };

export async function fetchNormalRange(): Promise<NormalRangeResponse> {
  await new Promise(resolve => setTimeout(resolve, 150));
  return { min: 1, max: 10000 };
}