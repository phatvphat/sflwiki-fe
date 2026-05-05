import { notFound } from "next/navigation";
import {
  BackLink,
  ChipLinkList,
  DataTable,
  EntityHero,
  PageShell,
  ResourceLink,
  SectionPanel,
  Td,
} from "@/components/ui";
import {
  formatNumber,
  getAnimalBySlug,
  getAnimalFoods,
  getAnimals,
  getBuildings,
  getResources,
  mapById,
} from "@/lib/cockpit";
import { createSlugMetadataLoader } from "@/lib/metadata";

export const generateMetadata = createSlugMetadataLoader({
  getBySlug: getAnimalBySlug,
  notFoundTitle: "Không tìm thấy vật nuôi | SFL Wiki",
  buildMetadata: (animal) => ({
    title: `${animal.name} | Animals | SFL Wiki`,
    description: `Chi tiết cấp độ và tài nguyên của ${animal.name}.`,
  }),
});

export default async function AnimalDetailPage({ params }) {
  const { slug } = await params;
  const [animal, resources, buildings, animalFoods, allAnimals] =
    await Promise.all([
      getAnimalBySlug(slug),
      getResources(),
      getBuildings(),
      getAnimalFoods(),
      getAnimals(),
    ]);

  if (!animal) {
    notFound();
  }

  const resourcesMap = mapById(resources);
  const buildingsMap = mapById(buildings);
  const animalFoodsMap = mapById(animalFoods);
  const building = animal.building?._id
    ? buildingsMap.get(animal.building._id)
    : null;
  const primaryResource = animal.primary_resource?._id
    ? resourcesMap.get(animal.primary_resource._id)
    : null;
  const secondaryResource = animal.secondary_resource?._id
    ? resourcesMap.get(animal.secondary_resource._id)
    : null;
  const levels = Array.isArray(animal.levels) ? animal.levels : [];

  const dependencyAnimals = allAnimals.filter(
    (item) =>
      item._id !== animal._id &&
      item.building?._id &&
      item.building._id === animal.building?._id,
  );

  return (
    <PageShell maxWidth="max-w-6xl">
      <BackLink href="/" tone="blue">
        ← Về trang chủ
      </BackLink>
      <BackLink href="/animals">← Quay về danh sách animals</BackLink>

      <EntityHero
        name={animal.name}
        image={animal.image}
        meta={
          <>
            <p className="text-sm">Building nuôi: {building?.name || "-"}</p>
            <p className="text-sm">
              Level yêu cầu:{" "}
              {animal.level_required != null
                ? formatNumber(animal.level_required)
                : "-"}
            </p>
            <p className="text-sm">
              Food mỗi pack:{" "}
              {animal.food_per_pack != null
                ? formatNumber(animal.food_per_pack)
                : "-"}
            </p>
            <p className="text-sm">
              Sleep time:{" "}
              {animal.sleep_time != null ? formatNumber(animal.sleep_time) : "-"}
            </p>
          </>
        }
      >
        <p className="text-sm">Mô tả: {animal.description || "Chưa có mô tả."}</p>
      </EntityHero>

      <SectionPanel title="Tài nguyên thu hoạch">
        <DataTable headers={["Loại", "Resource"]} minWidth={500}>
          <tr>
            <Td className="font-black">Primary</Td>
            <Td>
              <ResourceLink
                name={primaryResource?.name}
                slug={primaryResource?.slug}
              />
            </Td>
          </tr>
          <tr>
            <Td className="font-black">Secondary</Td>
            <Td>
              <ResourceLink
                name={secondaryResource?.name}
                slug={secondaryResource?.slug}
              />
            </Td>
          </tr>
        </DataTable>
      </SectionPanel>

      <SectionPanel title="Cấp độ vật nuôi">
        {levels.length === 0 ? (
          <p className="mt-3 text-sm">Animal này chưa có dữ liệu levels.</p>
        ) : (
          <DataTable
            headers={[
              "Cấp",
              "XP",
              "Loại thức ăn",
              "Số pack ăn",
              "Thu hoạch primary",
              "Thu hoạch secondary",
            ]}
            minWidth={760}
          >
            {levels.map((levelData, index) => {
              const food = levelData.food?._id
                ? animalFoodsMap.get(levelData.food._id)
                : null;
              return (
                <tr key={`${animal._id}-level-${index}`}>
                  <Td className="font-black">
                    {formatNumber(levelData.level ?? index + 1)}
                  </Td>
                  <Td>
                    {levelData.xp != null ? formatNumber(levelData.xp) : "-"}
                  </Td>
                  <Td>{food?.name || "Không rõ"}</Td>
                  <Td>
                    {levelData.food_packs != null
                      ? formatNumber(levelData.food_packs)
                      : "-"}
                  </Td>
                  <Td>{formatNumber(levelData.primary_qty ?? 0)}</Td>
                  <Td>{formatNumber(levelData.secondary_qty ?? 0)}</Td>
                </tr>
              );
            })}
          </DataTable>
        )}
      </SectionPanel>

      <SectionPanel title="Building mà animal này ở">
        {building ? (
          <DataTable
            headers={["Tên building", "Level yêu cầu", "Animal khác cùng building"]}
            minWidth={520}
          >
            <tr>
              <Td bold>
                <ResourceLink
                  name={building.name || "Chưa đặt tên"}
                  slug={building.slug}
                  basePath="/buildings"
                />
              </Td>
              <Td>
                {building.level_required != null
                  ? formatNumber(building.level_required)
                  : "-"}
              </Td>
              <Td>{formatNumber(dependencyAnimals.length)}</Td>
            </tr>
          </DataTable>
        ) : (
          <p className="mt-3 text-sm">Animal này chưa liên kết building.</p>
        )}

        <ChipLinkList
          items={dependencyAnimals}
          getHref={(item) => `/animals/${item.slug}`}
          className="mt-3 flex flex-wrap gap-2 text-sm"
        />
      </SectionPanel>
    </PageShell>
  );
}
