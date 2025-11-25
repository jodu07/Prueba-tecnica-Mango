export type FixedRangeResponse = { rangeValues: number[] };

export async function fetchFixedRange(): Promise<FixedRangeResponse> {
  await new Promise(resolve => setTimeout(resolve, 150));
  return { rangeValues: [1.99, 5.99, 10.99, 30.99, 50.99, 70.99] };
}