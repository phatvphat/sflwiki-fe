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
  formatNumber,
  getBuildings,
  getResources,
  mapById,
  resolveBuildingMaterials,
} from "@/lib/cockpit";
import { filterByNameSlug } from "@/lib/search";

export const metadata = {
  title: "Buildings | SFL Wiki",
  description: "Danh sách công trình và vật liệu xây dựng trong farm.",
};

export default async function BuildingsPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const [buildings, resources] = await Promise.all([
    getBuildings(),
    getResources(),
  ]);
  const filteredBuildings = filterByNameSlug(buildings, q);
  const resourcesMap = mapById(resources);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader
        tagline="Danh sách buildings"
        title="Công trình và tài nguyên xây dựng"
      >
        Tổng số công trình:{" "}
        <span className="font-black">
          {formatNumber(filteredBuildings.length)} /{" "}
          {formatNumber(buildings.length)}
        </span>
      </ListPageHeader>

      <SearchBox placeholder="Tìm công trình theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredBuildings.map((building) => {
          const materials = resolveBuildingMaterials(building, resourcesMap);
          const levelCount = Array.isArray(building.materials)
            ? building.materials.length
            : 0;
          const level1 = Array.isArray(building.materials)
            ? building.materials[0]
            : null;
          return (
            <EntityCard key={building._id} href={`/buildings/${building.slug}`}>
              <EntityImage image={building.image} name={building.name} />
              <EntityCardTitle>{building.name}</EntityCardTitle>
              <StatTable
                className="mt-2"
                rows={[
                  { label: "Cấp độ", value: formatNumber(levelCount) },
                  {
                    label: "Coin C1",
                    value:
                      level1?.coin != null ? formatNumber(level1.coin) : "-",
                  },
                  {
                    label: "Lv yêu cầu",
                    value:
                      building.level_required != null
                        ? formatNumber(building.level_required)
                        : "-",
                  },
                  {
                    label: "Materials",
                    value: formatNumber(materials.length),
                    bold: true,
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
