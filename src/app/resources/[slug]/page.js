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
  getBuildings,
  getBuildingsUsingResource,
  getFoods,
  getFoodsUsingResource,
  getResourceBySlug,
  getSeeds,
  getSeedsUsingResource,
} from "@/lib/cockpit";
import { createSlugMetadataLoader } from "@/lib/metadata";

const IGNORED_LINKED_KEYS = new Set([
  "name",
  "slug",
  "description",
  "price",
  "coin_sell",
  "flower_price",
  "image",
  "_id",
  "_state",
  "_created",
  "_modified",
  "_cby",
  "_mby",
]);

function getLinkedFields(resource) {
  return Object.entries(resource).filter(([key, value]) => {
    if (IGNORED_LINKED_KEYS.has(key) || value == null) return false;
    if (Array.isArray(value)) {
      return value.length > 0 && value.some((item) => typeof item === "object");
    }
    return typeof value === "object";
  });
}

function renderLinkedValue(value) {
  if (Array.isArray(value)) {
    return value
      .map((item) => item?.name || item?.slug || item?._id || String(item))
      .join(", ");
  }
  return value?.name || value?.slug || value?._id || JSON.stringify(value);
}

export const generateMetadata = createSlugMetadataLoader({
  getBySlug: getResourceBySlug,
  notFoundTitle: "Không tìm thấy tài nguyên | SFL Wiki",
  buildMetadata: (resource) => ({
    title: `${resource.name} | SFL Wiki`,
    description: resource.description || `Chi tiết tài nguyên ${resource.name}.`,
  }),
});

export default async function ResourceDetailPage({ params }) {
  const { slug } = await params;
  const [resource, foods, seeds, buildings] = await Promise.all([
    getResourceBySlug(slug),
    getFoods(),
    getSeeds(),
    getBuildings(),
  ]);

  if (!resource) {
    notFound();
  }

  const linkedFields = getLinkedFields(resource);
  const dependentFoods = getFoodsUsingResource(resource._id, foods);
  const dependentSeeds = getSeedsUsingResource(resource._id, seeds);
  const dependentBuildings = getBuildingsUsingResource(resource._id, buildings);

  return (
    <PageShell maxWidth="max-w-5xl">
      <BackLink href="/" tone="blue">
        ← Về trang chủ
      </BackLink>
      <BackLink href="/resources">← Quay về danh sách tài nguyên</BackLink>

      <EntityHero
        name={resource.name}
        image={resource.image}
        imageSize={80}
        meta={
          <>
            <p className="text-sm">
              Giá: {resource.price != null ? formatNumber(resource.price) : "-"}{" "}
              {resource.price != null ? "ETH" : ""}
            </p>
            <p className="text-sm">
              Marketplace:{" "}
              {resource.tradeable ? "Có thể giao dịch" : "Không thể giao dịch"}
            </p>
          </>
        }
      >
        <div className="space-y-2 text-sm leading-7">
          <p>
            <span className="font-black">Mô tả:</span>{" "}
            {resource.description || "Chưa có mô tả."}
          </p>
        </div>
      </EntityHero>

      {dependentBuildings.length > 0 ? (
        <SectionPanel title="Công trình phụ thuộc tài nguyên này">
          <DataTable
            headers={["Tên công trình", "Theo cấp", "Tổng số lượng", "Coin theo cấp"]}
            minWidth={620}
          >
            {dependentBuildings.map(({ building, totalQuantity, matchedByLevel }) => (
              <tr key={building._id}>
                <Td bold>
                  <ResourceLink
                    name={building.name || "Chưa đặt tên"}
                    slug={building.slug}
                    basePath="/buildings"
                    className="underline"
                  />
                </Td>
                <Td>
                  {matchedByLevel
                    .map(
                      (levelData) =>
                        `C${levelData.level}: ${formatNumber(levelData.quantity)}`,
                    )
                    .join(", ")}
                </Td>
                <Td>{formatNumber(totalQuantity)}</Td>
                <Td>
                  {matchedByLevel
                    .map(
                      (levelData) =>
                        `C${levelData.level}: ${
                          levelData.coin != null
                            ? formatNumber(levelData.coin)
                            : "-"
                        } coin`,
                    )
                    .join(", ")}
                </Td>
              </tr>
            ))}
          </DataTable>
        </SectionPanel>
      ) : null}

      {dependentSeeds.length > 0 ? (
        <SectionPanel title="Seed liên kết với tài nguyên này">
          <DataTable headers={["Tên seed", "Loại", "Thời gian"]} minWidth={600}>
            {dependentSeeds.map((seed) => (
              <tr key={seed._id}>
                <Td bold>
                  <ResourceLink
                    name={seed.name || "Chưa đặt tên"}
                    slug={seed.slug}
                    basePath="/seeds"
                    className="underline"
                  />
                </Td>
                <Td>{seed.type || "-"}</Td>
                <Td>{formatDurationFromSeconds(seed.time)}</Td>
              </tr>
            ))}
          </DataTable>
        </SectionPanel>
      ) : null}

      {dependentFoods.length > 0 ? (
        <SectionPanel title="Món ăn phụ thuộc tài nguyên này">
          <DataTable
            headers={["Tên món", "Số lượng cần", "XP", "Thời gian"]}
            minWidth={620}
          >
            {dependentFoods.map(({ food, totalQuantity, occurrences }) => (
              <tr key={food._id}>
                <Td bold>
                  <ResourceLink
                    name={food.name || "Chưa đặt tên"}
                    slug={food.slug}
                    basePath="/foods"
                    className="underline"
                  />
                </Td>
                <Td>
                  {formatNumber(totalQuantity)}
                  {occurrences > 1 ? ` (${formatNumber(occurrences)} dòng)` : ""}
                </Td>
                <Td>{food.xp != null ? formatNumber(food.xp) : "-"}</Td>
                <Td>{formatDurationFromSeconds(food.time)}</Td>
              </tr>
            ))}
          </DataTable>
        </SectionPanel>
      ) : null}

      <SectionPanel title="Dữ liệu liên kết (nếu có)">
        {linkedFields.length === 0 ? (
          <p className="mt-3 text-sm">Chưa có trường liên kết dạng object/array.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {linkedFields.map(([key, value]) => (
              <li key={key}>
                <span className="font-black">{key}:</span>{" "}
                {renderLinkedValue(value)}
              </li>
            ))}
          </ul>
        )}
      </SectionPanel>
    </PageShell>
  );
}
