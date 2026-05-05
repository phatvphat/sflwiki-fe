import SearchBox from "@/components/SearchBox";
import {
  BackLink,
  EntityCard,
  EntityCardTitle,
  EntityImage,
  ListPageHeader,
  PageShell,
} from "@/components/ui";
import {
  formatNumber,
  getFlowers,
  getResources,
  getSeeds,
  mapById,
  resolveFlowerRecipeOptions,
  resolveFlowerSeed,
} from "@/lib/cockpit";
import { filterByNameSlug } from "@/lib/search";

export const metadata = {
  title: "Flowers | SFL Wiki",
  description: "Danh sách hoa và công thức trồng cơ bản.",
};

export default async function FlowersPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const [flowers, resources, seeds] = await Promise.all([
    getFlowers(),
    getResources(),
    getSeeds(),
  ]);

  const filteredFlowers = filterByNameSlug(flowers, q);
  const resourcesMap = mapById(resources);
  const flowersMap = mapById(flowers);
  const seedsMap = mapById(seeds);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader tagline="Danh sách flowers" title="Hoa trong farm">
        Hiển thị {formatNumber(filteredFlowers.length)} / {formatNumber(flowers.length)} hoa
      </ListPageHeader>

      <SearchBox placeholder="Tìm flowers theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredFlowers.map((flower) => {
          const seed = resolveFlowerSeed(flower, seedsMap);
          const options = resolveFlowerRecipeOptions(flower, resourcesMap, flowersMap);

          return (
            <EntityCard key={flower._id} href={`/flowers/${flower.slug}`}>
              <EntityImage image={flower.image} name={flower.name} />
              <EntityCardTitle>{flower.name}</EntityCardTitle>
              <div className="mt-2 text-xs">
                <span className="font-black">Hạt giống:</span>{" "}
                {seed?.name || "-"}
              </div>
              <div className="mt-1 text-xs">
                <span className="font-black">Nguyên liệu kết hợp:</span>{" "}
                {options.length > 0 ? `${formatNumber(options.length)} lựa chọn` : "-"}
              </div>
            </EntityCard>
          );
        })}
      </section>
    </PageShell>
  );
}
