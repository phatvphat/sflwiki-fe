import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import {
  BackLink,
  EntityCard,
  EntityCardTitle,
  EntityImage,
  ListPageHeader,
  PageShell,
  StatTable,
} from "@/components/ui";
import {
  formatDurationFromSeconds,
  formatNumber,
  getBuildings,
  getFoods,
  getResources,
  mapById,
  resolveFoodBuilding,
  resolveFoodIngredients,
} from "@/lib/cockpit";
import { hasSearchMatch } from "@/lib/search";

export const metadata = {
  title: "Foods | SFL Wiki",
  description: "Danh sách món ăn và công thức từ Cockpit CMS.",
};

export default async function FoodsPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const [foods, resources, buildings] = await Promise.all([
    getFoods(),
    getResources(),
    getBuildings(),
  ]);
  const buildingsMap = mapById(buildings);
  const filteredFoods = foods.filter((item) => {
    if (hasSearchMatch(item, q, ["name", "slug"])) return true;
    const craft = resolveFoodBuilding(item, buildingsMap);
    return craft && hasSearchMatch(craft, q, ["name", "slug"]);
  });
  const foodsMap = mapById(foods);
  const resourcesMap = mapById(resources);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader
        tagline="Danh sách foods"
        title="Công thức món ăn từ resources và foods"
      >
        Hiển thị {formatNumber(filteredFoods.length)} /{" "}
        {formatNumber(foods.length)} món
      </ListPageHeader>

      <SearchBox placeholder="Tìm món ăn theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredFoods.map((food) => {
          const ingredients = resolveFoodIngredients(food, resourcesMap, foodsMap);
          const craftBuilding = resolveFoodBuilding(food, buildingsMap);
          return (
            <EntityCard key={food._id}>
              <Link
                href={`/foods/${food.slug}`}
                className="block outline-none focus-visible:ring-2 focus-visible:ring-[#2d2340]/40"
              >
                <EntityImage image={food.image} name={food.name} />
                <EntityCardTitle>{food.name}</EntityCardTitle>
                <StatTable
                  className="mt-2"
                  noBottomBorder
                  rows={[
                    {
                      label: "XP",
                      value: food.xp != null ? formatNumber(food.xp) : "-",
                    },
                    {
                      label: "Thời gian",
                      value: formatDurationFromSeconds(food.time),
                    },
                    {
                      label: "Nguyên liệu",
                      value: formatNumber(ingredients.length),
                      bold: true,
                    },
                  ]}
                />
              </Link>
              <StatTable
                rows={[
                  {
                    label: "Công trình",
                    cellClassName: "text-xs leading-snug",
                    bold: true,
                    value: craftBuilding ? (
                      <Link
                        href={`/buildings/${craftBuilding.slug}`}
                        className="underline decoration-dotted"
                      >
                        {craftBuilding.name}
                      </Link>
                    ) : (
                      <span className="font-normal text-[#271739]/70">—</span>
                    ),
                  },
                ]}
              />
            </EntityCard>
          );
        })}
      </section>
    </PageShell>
  );
}
