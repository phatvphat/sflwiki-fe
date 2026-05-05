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
  formatDurationFromSeconds,
  formatNumber,
  getResources,
  getSeedBySlug,
  mapById,
  resolveSeedResources,
} from "@/lib/cockpit";
import { createSlugMetadataLoader } from "@/lib/metadata";

export const generateMetadata = createSlugMetadataLoader({
  getBySlug: getSeedBySlug,
  notFoundTitle: "Không tìm thấy hạt giống | SFL Wiki",
  buildMetadata: (seed) => ({
    title: `${seed.name} | Seeds | SFL Wiki`,
    description: `Chi tiết hạt giống ${seed.name} và liên kết tài nguyên.`,
  }),
});

export default async function SeedDetailPage({ params }) {
  const { slug } = await params;
  const [seed, resources] = await Promise.all([
    getSeedBySlug(slug),
    getResources(),
  ]);

  if (!seed) {
    notFound();
  }

  const resourcesMap = mapById(resources);
  const linkedResources = resolveSeedResources(seed, resourcesMap);

  return (
    <PageShell maxWidth="max-w-5xl">
      <BackLink href="/" tone="blue">
        ← Về trang chủ
      </BackLink>
      <BackLink href="/seeds">← Quay về danh sách seeds</BackLink>

      <EntityHero
        name={seed.name}
        image={seed.image}
        meta={
          <>
            <p className="text-sm">Loại: {seed.type || "-"}</p>
            <p className="text-sm">Tier: {seed.tier || "-"}</p>
            <p className="text-sm">
              Thời gian trồng: {formatDurationFromSeconds(seed.time)}
            </p>
            <p className="text-sm">
              Giá mua: {seed.coin != null ? formatNumber(seed.coin) : "-"} coins
            </p>
          </>
        }
      >
        <p className="text-sm">
          Mùa phù hợp:{" "}
          {Array.isArray(seed.season) && seed.season.length > 0
            ? seed.season.join(", ")
            : "-"}
        </p>
      </EntityHero>

      <SectionPanel title="Resource liên kết với seed này">
        {linkedResources.length === 0 ? (
          <p className="mt-3 text-sm">Seed này chưa liên kết resource nào.</p>
        ) : (
          <DataTable headers={["Resource", "ID"]} minWidth={500}>
            {linkedResources.map((resource) => (
              <tr key={resource.key}>
                <Td bold>
                  <ResourceLink name={resource.name} slug={resource.slug} />
                </Td>
                <Td>{resource.id}</Td>
              </tr>
            ))}
          </DataTable>
        )}
      </SectionPanel>
    </PageShell>
  );
}
