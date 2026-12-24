function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function matchesCatalog(query: string, fields: string[]) {
  const text = normalize(fields.join(' '));
  return normalize(query).split(' ').every(word => text.includes(word));
}
