import Link from "next/link";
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
  getAnimals,
  getBuildingBySlug,
  getCraftables,
  getCraftablesForCraftingBox,
  getResources,
  getTools,
  getToolsForWorkbench,
  mapById,
  resolveBuildingLevels,
} from "@/lib/cockpit";
import { createSlugMetadataLoader } from "@/lib/metadata";

const BUILDING_ANIMAL_SLUGS = {
  "hen-house": ["chicken"],
  barn: ["cow", "sheep"],
};

export const generateMetadata = createSlugMetadataLoader({
  getBySlug: getBuildingBySlug,
  notFoundTitle: "Không tìm thấy công trình | SFL Wiki",
  buildMetadata: (building) => ({
    title: `${building.name} | Buildings | SFL Wiki`,
    description: `Chi tiết công trình ${building.name} và vật liệu xây dựng.`,
  }),
});

export default async function BuildingDetailPage({ params }) {
  const { slug } = await params;
  const [building, resources, animals, tools, craftables] = await Promise.all([
    getBuildingBySlug(slug),
    getResources(),
    getAnimals(),
    getTools(),
    getCraftables(),
  ]);

  if (!building) {
    notFound();
  }

  const resourcesMap = mapById(resources);
  const hasAnimalMapping = Object.prototype.hasOwnProperty.call(
    BUILDING_ANIMAL_SLUGS,
    building.slug,
  );
  const linkedAnimalSlugs = hasAnimalMapping
    ? BUILDING_ANIMAL_SLUGS[building.slug]
    : [];
  const linkedAnimals = animals.filter((animal) =>
    linkedAnimalSlugs.includes(animal.slug),
  );
  const levels = resolveBuildingLevels(building, resourcesMap);
  const levelCount = levels.length;
  const linkedTools =
    building.slug === "workbench" ? getToolsForWorkbench(tools) : [];
  const linkedCraftables =
    building.slug === "crafting-box"
      ? getCraftablesForCraftingBox(craftables)
      : [];

  return (
    <PageShell maxWidth="max-w-5xl">
      <BackLink href="/" tone="blue">
        ← Về trang chủ
      </BackLink>
      <BackLink href="/buildings">← Quay về danh sách buildings</BackLink>

      <EntityHero
        name={building.name}
        image={building.image}
        meta={
          <>
            <p className="text-sm">Số cấp độ: {formatNumber(levelCount)}</p>
            <p className="text-sm">
              Level yêu cầu:{" "}
              {building.level_required != null
                ? formatNumber(building.level_required)
                : "-"}
            </p>
            <p className="text-sm">
              Mô tả: {building.description || "Chưa có mô tả."}
            </p>
          </>
        }
      />

      <SectionPanel title="Vật liệu xây dựng">
        {levels.length === 0 ? (
          <p className="mt-3 text-sm">
            Công trình này chưa có vật liệu liên kết.
          </p>
        ) : (
          <div className="mt-3 space-y-4">
            {levels.map((levelData) => (
              <div
                key={levelData.key}
                className="overflow-x-auto border-2 border-[#0f223d] bg-white"
              >
                <div className="border-b-2 border-[#0f223d] bg-[#c9e3ff] px-3 py-2 text-sm font-black">
                  Cấp {formatNumber(levelData.level)} - Coin:{" "}
                  {levelData.coin != null ? formatNumber(levelData.coin) : "-"} -
                  Oil:{" "}
                  {levelData.oil != null ? formatNumber(levelData.oil) : "-"}
                </div>
                {levelData.resources.length === 0 ? (
                  <p className="px-3 py-2 text-sm">
                    Không có resource ở cấp này.
                  </p>
                ) : (
                  <table className="w-full min-w-[520px] text-sm">
                    <thead className="bg-[#edf6ff]">
                      <tr>
                        <th className="border border-[#0f223d] px-3 py-2 text-left">
                          Resource
                        </th>
                        <th className="border border-[#0f223d] px-3 py-2 text-left">
                          Số lượng
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {levelData.resources.map((material) => (
                        <tr key={material.key}>
                          <Td bold>
                            <ResourceLink
                              name={material.name}
                              slug={material.slug}
                            />
                          </Td>
                          <Td>{formatNumber(material.quantity)}</Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ))}
          </div>
        )}
      </SectionPanel>

      {hasAnimalMapping ? (
        <SectionPanel title="Vật nuôi trong công trình này">
          {linkedAnimals.length === 0 ? (
            <p className="mt-3 text-sm">
              Chưa có vật nuôi nào trong cấu hình hiện tại.
            </p>
          ) : (
            <ChipLinkList
              items={linkedAnimals}
              getHref={(animal) => `/animals/${animal.slug}`}
              className="mt-3 flex flex-wrap gap-2 text-sm"
            />
          )}
        </SectionPanel>
      ) : null}

      {building.slug === "workbench" ? (
        <SectionPanel title="Xem thêm tools tại...">
          <p className="mt-2 text-sm">
            Tất cả tools đều được chế tạo ở Workbench. Mở danh sách đầy đủ tại{" "}
            <Link
              href="/tools"
              className="font-bold underline decoration-dotted"
            >
              trang Tools
            </Link>
            .
          </p>
          {linkedTools.length > 0 ? (
            <ChipLinkList
              items={linkedTools.slice(0, 8)}
              getHref={(tool) => `/tools/${tool.slug}`}
              className="mt-3 flex flex-wrap gap-2 text-sm"
            />
          ) : null}
        </SectionPanel>
      ) : null}

      {building.slug === "crafting-box" ? (
        <SectionPanel title="Xem thêm craftables tại...">
          <p className="mt-2 text-sm">
            Tất cả craftables đều được chế tạo ở Crafting Box. Mở danh sách đầy đủ
            tại{" "}
            <Link
              href="/craftables"
              className="font-bold underline decoration-dotted"
            >
              trang Craftables
            </Link>
            .
          </p>
          {linkedCraftables.length > 0 ? (
            <ChipLinkList
              items={linkedCraftables.slice(0, 8)}
              getHref={(item) =>
                `/craftables?q=${encodeURIComponent(item.slug || item.name || "")}`
              }
              className="mt-3 flex flex-wrap gap-2 text-sm"
            />
          ) : null}
        </SectionPanel>
      ) : null}
    </PageShell>
  );
}
