const API_BASE = process.env.COCKPIT_API_BASE ?? "https://sflwiki-api.phatnef.me/api";
const API_KEY = process.env.COCKPIT_API_KEY ?? "";
const ASSET_BASE = process.env.COCKPIT_ASSET_BASE ?? "https://sflwiki-api.phatnef.me/storage/uploads";

async function cockpitFetch(pathname) {
  const response = await fetch(`${API_BASE}${pathname}`, {
    headers: { "api-key": API_KEY },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Cockpit API error ${response.status}: ${pathname}`);
  }

  return response.json();
}

export async function getResources() {
  const data = await cockpitFetch("/content/items/resources");
  return Array.isArray(data) ? data : [];
}

export async function getResourceBySlug(slug) {
  const resources = await getResources();
  return resources.find((item) => item.slug === slug) ?? null;
}

export async function getFoods() {
  const data = await cockpitFetch("/content/items/foods");
  return Array.isArray(data) ? data : [];
}

export async function getSeeds() {
  const data = await cockpitFetch("/content/items/seeds");
  return Array.isArray(data) ? data : [];
}

export async function getBuildings() {
  const data = await cockpitFetch("/content/items/buildings");
  return Array.isArray(data) ? data : [];
}

export async function getAnimals() {
  const data = await cockpitFetch("/content/items/animals");
  return Array.isArray(data) ? data : [];
}

export async function getAnimalFoods() {
  const data = await cockpitFetch("/content/items/animalfoods");
  return Array.isArray(data) ? data : [];
}

export async function getTools() {
  const data = await cockpitFetch("/content/items/tools");
  return Array.isArray(data) ? data : [];
}

export async function getCraftables() {
  const data = await cockpitFetch("/content/items/craftables");
  return Array.isArray(data) ? data : [];
}

export async function getFlowers() {
  const data = await cockpitFetch("/content/items/flowers");
  return Array.isArray(data) ? data : [];
}

export async function getFoodBySlug(slug) {
  const foods = await getFoods();
  return foods.find((item) => item.slug === slug) ?? null;
}

export async function getSeedBySlug(slug) {
  const seeds = await getSeeds();
  return seeds.find((item) => item.slug === slug) ?? null;
}

export async function getBuildingBySlug(slug) {
  const buildings = await getBuildings();
  return buildings.find((item) => item.slug === slug) ?? null;
}

export async function getAnimalBySlug(slug) {
  const animals = await getAnimals();
  return animals.find((item) => item.slug === slug) ?? null;
}

export async function getToolBySlug(slug) {
  const tools = await getTools();
  return tools.find((item) => item.slug === slug) ?? null;
}

export async function getCraftableBySlug(slug) {
  const craftables = await getCraftables();
  return craftables.find((item) => item.slug === slug) ?? null;
}

export async function getFlowerBySlug(slug) {
  const flowers = await getFlowers();
  return flowers.find((item) => item.slug === slug) ?? null;
}

export function getToolsForWorkbench(tools) {
  return (Array.isArray(tools) ? tools : []).filter(Boolean);
}

export function getCraftablesForCraftingBox(craftables) {
  return (Array.isArray(craftables) ? craftables : []).filter(Boolean);
}

export function getFoodsUsingResource(resourceId, foods) {
  if (!resourceId) return [];

  return foods
    .map((food) => {
      const ingredients = Array.isArray(food.ingredients) ? food.ingredients : [];
      const matched = ingredients.filter(
        (ingredient) => ingredient.resource?._id === resourceId,
      );

      if (matched.length === 0) return null;

      const totalQuantity = matched.reduce(
        (sum, ingredient) => sum + Number(ingredient.quantity ?? 1),
        0,
      );

      return {
        food,
        totalQuantity,
        occurrences: matched.length,
      };
    })
    .filter(Boolean);
}

export function resolveSeedResources(seed, resourcesMap) {
  const links = Array.isArray(seed.resources) ? seed.resources : [];
  return links
    .map((entry, index) => {
      const ref = entry?.resource;
      if (!ref?._id) return null;
      const resource = resourcesMap.get(ref._id);
      return {
        key: `${seed._id}-resource-${index}`,
        name: resource?.name ?? "Resource không xác định",
        slug: resource?.slug ?? null,
        id: ref._id,
      };
    })
    .filter(Boolean);
}

export function getSeedsUsingResource(resourceId, seeds) {
  if (!resourceId) return [];
  return seeds.filter((seed) =>
    (Array.isArray(seed.resources) ? seed.resources : []).some(
      (entry) => entry?.resource?._id === resourceId,
    ),
  );
}

export function resolveBuildingMaterials(building, resourcesMap) {
  const levels = Array.isArray(building.materials) ? building.materials : [];

  return levels.flatMap((levelConfig, levelIndex) => {
    const level = levelIndex + 1;
    const levelResources = Array.isArray(levelConfig.resources)
      ? levelConfig.resources
      : [];

    return levelResources
      .map((material, resourceIndex) => {
        const ref = material?.resource;
        if (!ref?._id) return null;

        const resource = resourcesMap.get(ref._id);
        return {
          key: `${building._id}-level-${level}-resource-${resourceIndex}`,
          level,
          id: ref._id,
          quantity: Number(material.quantity ?? 1),
          coin: levelConfig.coin ?? null,
          oil: levelConfig.oil ?? null,
          name: resource?.name ?? "Resource không xác định",
          slug: resource?.slug ?? null,
        };
      })
      .filter(Boolean);
  });
}

export function resolveBuildingLevels(building, resourcesMap) {
  const levels = Array.isArray(building.materials) ? building.materials : [];

  return levels.map((levelConfig, levelIndex) => {
    const level = levelIndex + 1;
    const resolvedResources = (
      Array.isArray(levelConfig.resources) ? levelConfig.resources : []
    )
      .map((item, resourceIndex) => {
        const ref = item?.resource;
        if (!ref?._id) return null;

        const resource = resourcesMap.get(ref._id);
        return {
          key: `${building._id}-level-${level}-resource-${resourceIndex}`,
          name: resource?.name ?? "Resource không xác định",
          slug: resource?.slug ?? null,
          quantity: Number(item.quantity ?? 1),
        };
      })
      .filter(Boolean);

    return {
      key: `${building._id}-level-${level}`,
      level,
      coin: levelConfig.coin ?? null,
      oil: levelConfig.oil ?? null,
      resources: resolvedResources,
    };
  });
}

export function resolveToolMaterials(tool, resourcesMap) {
  const materials = Array.isArray(tool.materials) ? tool.materials : [];

  return materials
    .map((item, index) => {
      const ref = item?.resource;
      if (!ref?._id) return null;

      const resource = resourcesMap.get(ref._id);
      return {
        key: `${tool._id}-material-${index}`,
        name: resource?.name ?? "Resource không xác định",
        slug: resource?.slug ?? null,
        quantity: Number(item.quantity ?? 1),
      };
    })
    .filter(Boolean);
}

export function resolveToolProducts(tool, resourcesMap) {
  const products = Array.isArray(tool.products) ? tool.products : [];

  return products
    .map((item, index) => {
      const id = item?._id;
      if (!id) return null;

      const resource = resourcesMap.get(id);
      return {
        key: `${tool._id}-product-${index}`,
        name: resource?.name ?? "Resource không xác định",
        slug: resource?.slug ?? null,
      };
    })
    .filter(Boolean);
}

export function resolveCraftableGrid(craftable, resourcesMap, flowersMap) {
  const cells = Array.isArray(craftable.materials) ? craftable.materials : [];
  const totalCells = 9;

  return Array.from({ length: totalCells }, (_, index) => {
    const cell = cells[index] ?? null;
    const resourceRef = cell?.resource;
    const flowerRef = cell?.flower;
    const materialRef = cell?.material;

    if (resourceRef?._id) {
      const resource = resourcesMap.get(resourceRef._id);
      return {
        key: `${craftable._id}-grid-${index}`,
        type: "resource",
        name: resource?.name ?? `Resource #${resourceRef._id}`,
        slug: resource?.slug ?? null,
        image: resource?.image ?? null,
        basePath: "/resources",
        isEmpty: false,
      };
    }

    if (flowerRef?._id) {
      const flower = flowersMap?.get(flowerRef._id);
      return {
        key: `${craftable._id}-grid-${index}`,
        type: "flower",
        name: flower?.name ?? `Flower #${flowerRef._id}`,
        slug: flower?.slug ?? null,
        image: flower?.image ?? null,
        basePath: "/flowers",
        refId: flowerRef._id,
        isEmpty: false,
      };
    }

    if (materialRef?._id) {
      return {
        key: `${craftable._id}-grid-${index}`,
        type: "material",
        name: `Material #${materialRef._id}`,
        slug: null,
        image: null,
        basePath: null,
        refId: materialRef._id,
        isEmpty: false,
      };
    }

    return {
      key: `${craftable._id}-grid-${index}`,
      type: "empty",
      name: "Ô trống",
      slug: null,
      image: null,
      basePath: null,
      isEmpty: true,
    };
  });
}

export function resolveFlowerRecipeOptions(flower, resourcesMap, flowersMap) {
  const cropOptions = (Array.isArray(flower.recipe_crops) ? flower.recipe_crops : [])
    .map((entry, index) => {
      const id = entry?._id;
      if (!id) return null;
      const resource = resourcesMap.get(id);
      return {
        key: `${flower._id}-crop-${index}`,
        type: "resource",
        name: resource?.name ?? `Resource #${id}`,
        slug: resource?.slug ?? null,
        basePath: "/resources",
      };
    })
    .filter(Boolean);

  const flowerOptions = (Array.isArray(flower.recipe_flowers) ? flower.recipe_flowers : [])
    .map((entry, index) => {
      const id = entry?._id;
      if (!id) return null;
      const recipeFlower = flowersMap.get(id);
      return {
        key: `${flower._id}-flower-${index}`,
        type: "flower",
        name: recipeFlower?.name ?? `Flower #${id}`,
        slug: recipeFlower?.slug ?? null,
        basePath: "/flowers",
      };
    })
    .filter(Boolean);

  return [...cropOptions, ...flowerOptions];
}

export function resolveFlowerSeed(flower, seedsMap) {
  const id = flower?.seed?._id;
  if (!id) return null;
  const seed = seedsMap.get(id);
  if (!seed) return null;
  return {
    id: seed._id,
    name: seed.name ?? "Seed không xác định",
    slug: seed.slug ?? null,
  };
}

export function getBuildingsUsingResource(resourceId, buildings) {
  if (!resourceId) return [];

  return buildings
    .map((building) => {
      const levels = Array.isArray(building.materials) ? building.materials : [];
      const matchedByLevel = [];

      levels.forEach((levelConfig, levelIndex) => {
        const level = levelIndex + 1;
        const levelResources = Array.isArray(levelConfig.resources)
          ? levelConfig.resources
          : [];
        const matched = levelResources.filter(
          (material) => material.resource?._id === resourceId,
        );

        if (matched.length === 0) return;

        matchedByLevel.push({
          level,
          quantity: matched.reduce(
            (sum, material) => sum + Number(material.quantity ?? 1),
            0,
          ),
          coin: levelConfig.coin ?? null,
          oil: levelConfig.oil ?? null,
        });
      });

      if (matchedByLevel.length === 0) return null;

      return {
        building,
        totalQuantity: matchedByLevel.reduce(
          (sum, item) => sum + item.quantity,
          0,
        ),
        matchedByLevel,
      };
    })
    .filter(Boolean);
}

export function mapById(items) {
  return new Map(items.map((item) => [item._id, item]));
}

export function resolveFoodIngredients(food, resourcesMap, foodsMap) {
  const ingredients = Array.isArray(food.ingredients) ? food.ingredients : [];

  return ingredients.map((ingredient, index) => {
    const quantity = ingredient.quantity ?? 1;
    const resourceRef = ingredient.resource;
    const foodRef = ingredient.food;

    if (resourceRef?._id) {
      const resource = resourcesMap.get(resourceRef._id);
      return {
        key: `${food._id}-resource-${index}`,
        type: "resource",
        quantity,
        name: resource?.name ?? "Resource không xác định",
        slug: resource?.slug ?? null,
      };
    }

    if (foodRef?._id) {
      const linkedFood = foodsMap.get(foodRef._id);
      return {
        key: `${food._id}-food-${index}`,
        type: "food",
        quantity,
        name: linkedFood?.name ?? "Food không xác định",
        slug: linkedFood?.slug ?? null,
      };
    }

    return {
      key: `${food._id}-unknown-${index}`,
      type: "unknown",
      quantity,
      name: "Nguyên liệu không xác định",
      slug: null,
    };
  });
}

export function resolveFoodBuilding(food, buildingsMap) {
  const ref = food?.building;
  if (ref == null) return null;

  if (typeof ref === "string") {
    const building = buildingsMap.get(ref);
    if (!building?.slug) return null;
    return {
      name: building.name || building.slug,
      slug: building.slug,
      id: building._id,
    };
  }

  if (typeof ref === "object" && ref.slug) {
    return {
      name: ref.name || ref.slug,
      slug: ref.slug,
      id: ref._id,
    };
  }

  const id = ref?._id;
  if (!id) return null;

  const building = buildingsMap.get(id);
  if (!building?.slug) return null;

  return {
    name: building.name || building.slug,
    slug: building.slug,
    id: building._id,
  };
}

export function formatDurationFromSeconds(value) {
  const totalSeconds = Number(value);
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "-";

  const normalized = Math.floor(totalSeconds);
  const days = Math.floor(normalized / 86400);
  const hours = Math.floor((normalized % 86400) / 3600);
  const minutes = Math.floor((normalized % 3600) / 60);
  const seconds = normalized % 60;

  const pad = (num) => String(num).padStart(2, "0");
  return `${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export function formatNumber(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "-";
  return new Intl.NumberFormat("vi-VN").format(numeric);
}

export function getAssetUrl(path) {
  if (!path) return null;
  return `${ASSET_BASE}${path}`;
}
