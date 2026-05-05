import { notFound } from "next/navigation";
import {
  BackLink,
  DataTable,
  EntityHero,
  PageShell,
  ResourceLink,
  SectionPanel,
  Td,
} from "@/components/ui";
import {
  getFlowerBySlug,
  getFlowers,
  getResources,
  getSeeds,
  mapById,
  resolveFlowerRecipeOptions,
  resolveFlowerSeed,
} from "@/lib/cockpit";
import { createSlugMetadataLoader } from "@/lib/metadata";

export const generateMetadata = createSlugMetadataLoader({
  getBySlug: getFlowerBySlug,
  notFoundTitle: "Không tìm thấy flower | SFL Wiki",
  buildMetadata: (flower) => ({
    title: `${flower.name} | Flowers | SFL Wiki`,
    description: `Chi tiết hoa ${flower.name} và công thức trồng.`,
  }),
});

export default async function FlowerDetailPage({ params }) {
  const { slug } = await params;
  const [flower, flowers, resources, seeds] = await Promise.all([
    getFlowerBySlug(slug),
    getFlowers(),
    getResources(),
    getSeeds(),
  ]);

  if (!flower) {
    notFound();
  }

  const resourcesMap = mapById(resources);
  const flowersMap = mapById(flowers);
  const seedsMap = mapById(seeds);

  const seed = resolveFlowerSeed(flower, seedsMap);
  const options = resolveFlowerRecipeOptions(flower, resourcesMap, flowersMap);

  return (
    <PageShell maxWidth="max-w-5xl">
      <BackLink href="/" tone="blue">
        ← Về trang chủ
      </BackLink>
      <BackLink href="/flowers">← Quay về danh sách flowers</BackLink>

      <EntityHero name={flower.name} image={flower.image}>
        <p className="text-sm">{flower.description || "Chưa có mô tả."}</p>
      </EntityHero>

      <SectionPanel title="Thông tin trồng hoa">
        <DataTable headers={["Trường", "Giá trị"]} minWidth={520}>
          <tr>
            <Td bold>Hạt giống</Td>
            <Td>
              {seed ? (
                <ResourceLink name={seed.name} slug={seed.slug} basePath="/seeds" />
              ) : (
                "-"
              )}
            </Td>
          </tr>
          <tr>
            <Td bold>Nguyên liệu kết hợp</Td>
            <Td>Dùng 1 nguyên liệu bất kỳ trong danh sách bên dưới</Td>
          </tr>
        </DataTable>
      </SectionPanel>

      <SectionPanel title="Lựa chọn nguyên liệu kết hợp (recipe)">
        {options.length === 0 ? (
          <p className="mt-3 text-sm">
            Chưa có nguyên liệu trong `recipe_crops` hoặc `recipe_flowers`.
          </p>
        ) : (
          <DataTable headers={["Loại", "Nguyên liệu"]} minWidth={520}>
            {options.map((option) => (
              <tr key={option.key}>
                <Td>{option.type}</Td>
                <Td bold>
                  <ResourceLink
                    name={option.name}
                    slug={option.slug}
                    basePath={option.basePath}
                  />
                </Td>
              </tr>
            ))}
          </DataTable>
        )}
      </SectionPanel>
    </PageShell>
  );
}
