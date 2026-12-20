// The portable build populates this map with data URLs before mounting React.
export function asset(path:string) {
  const images=(globalThis as {neurobeeImages?:Record<string,string>}).neurobeeImages
  return images?.[path] ?? path
}
