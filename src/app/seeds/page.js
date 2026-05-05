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
  getResources,
  getSeeds,
  mapById,
  resolveSeedResources,
} from "@/lib/cockpit";
import { filterByNameSlug } from "@/lib/search";

export const metadata = {
  title: "Seeds | SFL Wiki",
  description: "Danh sách hạt giống để trồng cây và hoa trong farm.",
};

export default async function SeedsPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const [seeds, resources] = await Promise.all([getSeeds(), getResources()]);
  const filteredSeeds = filterByNameSlug(seeds, q);
  const resourcesMap = mapById(resources);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader
        tagline="Danh sách seeds"
        title="Hạt giống trồng cây/hoa cho farm"
      >
        Hiển thị {formatNumber(filteredSeeds.length)} /{" "}
        {formatNumber(seeds.length)} hạt
      </ListPageHeader>

      <SearchBox placeholder="Tìm hạt giống theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredSeeds.map((seed) => {
          const linkedResources = resolveSeedResources(seed, resourcesMap);
          return (
            <EntityCard key={seed._id} href={`/seeds/${seed.slug}`}>
              <EntityImage image={seed.image} name={seed.name} />
              <EntityCardTitle>{seed.name}</EntityCardTitle>
              <StatTable
                className="mt-2"
                rows={[
                  { label: "Loại", value: seed.type || "-" },
                  {
                    label: "Thời gian",
                    value: formatDurationFromSeconds(seed.time),
                  },
                  {
                    label: "Resource",
                    value: formatNumber(linkedResources.length),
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
