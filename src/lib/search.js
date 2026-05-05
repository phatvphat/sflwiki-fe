export function normalize(value) {
  return String(value ?? "").toLowerCase().trim();
}

export function hasSearchMatch(item, query, fields) {
  const keyword = normalize(query);
  if (!keyword) return true;

  return fields.some((field) => normalize(item?.[field]).includes(keyword));
}

export function matchesNameSlug(item, query) {
  const keyword = normalize(query);
  if (!keyword) return false;
  return (
    normalize(item?.name).includes(keyword) ||
    normalize(item?.slug).includes(keyword)
  );
}

export function filterByNameSlug(items, query) {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => hasSearchMatch(item, query, ["name", "slug"]));
}
