import {
  getAnimals,
  getBuildings,
  getCraftables,
  getFlowers,
  getFoods,
  getResources,
  getSeeds,
  getTools,
} from "./cockpit";

function pushEntry(list, { slug, name, typeKey, typeLabel, _id }) {
  if (!slug) return;
  list.push({
    id: `${typeKey}-${_id}`,
    href: `/${typeKey}/${slug}`,
    name: name || slug,
    slug,
    typeLabel,
  });
}

export async function getGlobalSearchCatalog() {
  const [resources, foods, seeds, buildings, animals, tools, craftables, flowers] =
    await Promise.all([
    getResources(),
    getFoods(),
    getSeeds(),
    getBuildings(),
    getAnimals(),
    getTools(),
    getCraftables(),
    getFlowers(),
  ]);

  const items = [];

  for (const r of resources) {
    pushEntry(items, {
      _id: r._id,
      slug: r.slug,
      name: r.name,
      typeKey: "resources",
      typeLabel: "Tài nguyên",
    });
  }
  for (const f of foods) {
    pushEntry(items, {
      _id: f._id,
      slug: f.slug,
      name: f.name,
      typeKey: "foods",
      typeLabel: "Món ăn",
    });
  }
  for (const s of seeds) {
    pushEntry(items, {
      _id: s._id,
      slug: s.slug,
      name: s.name,
      typeKey: "seeds",
      typeLabel: "Hạt giống",
    });
  }
  for (const b of buildings) {
    pushEntry(items, {
      _id: b._id,
      slug: b.slug,
      name: b.name,
      typeKey: "buildings",
      typeLabel: "Công trình",
    });
  }
  for (const a of animals) {
    pushEntry(items, {
      _id: a._id,
      slug: a.slug,
      name: a.name,
      typeKey: "animals",
      typeLabel: "Vật nuôi",
    });
  }
  for (const t of tools) {
    pushEntry(items, {
      _id: t._id,
      slug: t.slug,
      name: t.name,
      typeKey: "tools",
      typeLabel: "Công cụ",
    });
  }
  for (const c of craftables) {
    if (!c.slug) continue;
    items.push({
      id: `craftables-${c._id}`,
      href: `/craftables?q=${encodeURIComponent(c.slug)}`,
      name: c.name || c.slug,
      slug: c.slug,
      typeLabel: "Craftable",
    });
  }
  for (const fl of flowers) {
    pushEntry(items, {
      _id: fl._id,
      slug: fl.slug,
      name: fl.name,
      typeKey: "flowers",
      typeLabel: "Hoa",
    });
  }

  return items;
}
