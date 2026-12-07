export function debug(...values: unknown[]) {
  if (process.env.NODE_ENV === "development")
    console.debug(...values)
  else
    return
}