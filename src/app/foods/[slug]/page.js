import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BackLink,
  DataTable,
  EntityHero,
  PageShell,
  SectionPanel,
  Td,
} from "@/components/ui";
import {
  formatDurationFromSeconds,
  formatNumber,
  getBuildings,
  getFoodBySlug,
  getFoods,
  getResources,
  mapById,
  resolveFoodBuilding,
  resolveFoodIngredients,
} from "@/lib/cockpit";
import { createSlugMetadataLoader } from "@/lib/metadata";

export const generateMetadata = createSlugMetadataLoader({
  getBySlug: getFoodBySlug,
  notFoundTitle: "Không tìm thấy món ăn | SFL Wiki",
  buildMetadata: (food) => ({
    title: `${food.name} | Foods | SFL Wiki`,
    description: `Chi tiết công thức món ${food.name}.`,
  }),
});

function IngredientLink({ ingredient }) {
  if (!ingredient.slug) {
    return <span>{ingredient.name}</span>;
  }

  const href =
    ingredient.type === "food"
      ? `/foods/${ingredient.slug}`
      : `/resources/${ingredient.slug}`;

  return (
    <Link href={href} className="underline decoration-dotted">
      {ingredient.name}
    </Link>
  );
}

export default async function FoodDetailPage({ params }) {
  const { slug } = await params;
  const [food, foods, resources, buildings] = await Promise.all([
    getFoodBySlug(slug),
    getFoods(),
    getResources(),
    getBuildings(),
  ]);

  if (!food) {
    notFound();
  }

  const foodsMap = mapById(foods);
  const resourcesMap = mapById(resources);
  const buildingsMap = mapById(buildings);
  const ingredients = resolveFoodIngredients(food, resourcesMap, foodsMap);
  const craftBuilding = resolveFoodBuilding(food, buildingsMap);

  return (
    <PageShell maxWidth="max-w-5xl">
      <BackLink href="/" tone="blue">
        ← Về trang chủ
      </BackLink>
      <BackLink href="/foods">← Quay về danh sách foods</BackLink>

      <EntityHero
        name={food.name}
        image={food.image}
        meta={
          <>
            <p className="text-sm">
              XP: {food.xp != null ? formatNumber(food.xp) : "-"}
            </p>
            <p className="text-sm">
              Thời gian chế biến: {formatDurationFromSeconds(food.time)}
            </p>
            {craftBuilding ? (
              <p className="mt-2 text-sm">
                <span className="font-black">Chế biến tại:</span>{" "}
                <Link
                  href={`/buildings/${craftBuilding.slug}`}
                  className="font-bold underline decoration-dotted"
                >
                  {craftBuilding.name}
                </Link>
              </p>
            ) : null}
          </>
        }
      >
        <p className="text-sm">
          Món ăn này được tạo từ resources hoặc foods khác (món trung gian).
        </p>
      </EntityHero>

      <SectionPanel title="Công thức nguyên liệu">
        {ingredients.length === 0 ? (
          <p className="mt-3 text-sm">Món này hiện chưa có nguyên liệu.</p>
        ) : (
          <DataTable
            headers={["STT", "Nguyên liệu", "Loại", "Số lượng"]}
            minWidth={420}
          >
            {ingredients.map((ingredient, index) => (
              <tr key={ingredient.key}>
                <Td>{formatNumber(index + 1)}</Td>
                <Td>
                  <IngredientLink ingredient={ingredient} />
                </Td>
                <Td className="uppercase">{ingredient.type}</Td>
                <Td className="font-black">
                  {formatNumber(ingredient.quantity)}
                </Td>
              </tr>
            ))}
          </DataTable>
        )}
      </SectionPanel>
    </PageShell>
  );
}
