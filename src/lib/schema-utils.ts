export function jsonLd<T>(schema: T): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    ...schema,
  });
}
