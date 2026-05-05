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
  getAnimals,
  getBuildings,
  mapById,
} from "@/lib/cockpit";
import { filterByNameSlug } from "@/lib/search";

export const metadata = {
  title: "Animals | SFL Wiki",
  description: "Danh sách vật nuôi trong farm và thông tin cấp độ cơ bản.",
};

export default async function AnimalsPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const [animals, buildings] = await Promise.all([getAnimals(), getBuildings()]);
  const filteredAnimals = filterByNameSlug(animals, q);
  const buildingsMap = mapById(buildings);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader
        tagline="Danh sách animals"
        title="Vật nuôi và thông tin theo cấp độ"
      >
        Hiển thị {formatNumber(filteredAnimals.length)} /{" "}
        {formatNumber(animals.length)} vật nuôi
      </ListPageHeader>

      <SearchBox placeholder="Tìm vật nuôi theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredAnimals.map((animal) => {
          const building = animal.building?._id
            ? buildingsMap.get(animal.building._id)
            : null;
          const levels = Array.isArray(animal.levels) ? animal.levels : [];

          return (
            <EntityCard key={animal._id} href={`/animals/${animal.slug}`}>
              <EntityImage image={animal.image} name={animal.name} />
              <EntityCardTitle>{animal.name}</EntityCardTitle>
              <StatTable
                className="mt-2"
                labelWidth="w-28"
                rows={[
                  { label: "Building", value: building?.name || "-" },
                  {
                    label: "Lv yêu cầu",
                    value:
                      animal.level_required != null
                        ? formatNumber(animal.level_required)
                        : "-",
                  },
                  {
                    label: "Số cấp",
                    value: formatNumber(levels.length),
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
