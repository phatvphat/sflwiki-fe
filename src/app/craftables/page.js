import Image from "next/image";
import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import {
  BackLink,
  EntityCard,
  EntityCardTitle,
  ListPageHeader,
  PageShell,
} from "@/components/ui";
import {
  formatNumber,
  getAssetUrl,
  getCraftables,
  getFlowers,
  getResources,
  mapById,
  resolveCraftableGrid,
} from "@/lib/cockpit";
import { filterByNameSlug } from "@/lib/search";

export const metadata = {
  title: "Craftables | SFL Wiki",
  description: "Danh sách item chế tạo tại Crafting Box.",
};

export default async function CraftablesPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const [craftables, resources, flowers] = await Promise.all([
    getCraftables(),
    getResources(),
    getFlowers(),
  ]);
  const filteredCraftables = filterByNameSlug(craftables, q);
  const resourcesMap = mapById(resources);
  const flowersMap = mapById(flowers);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader
        tagline="Danh sách craftables"
        title="Item chế tạo tại Crafting Box"
      >
        Hiển thị {formatNumber(filteredCraftables.length)} /{" "}
        {formatNumber(craftables.length)} item
      </ListPageHeader>

      <SearchBox placeholder="Tìm craftables theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredCraftables.map((item) => {
          const gridCells = resolveCraftableGrid(item, resourcesMap, flowersMap);

          return (
            <EntityCard key={item._id}>
              <div className="mb-3 flex h-28 items-center justify-center border-2 border-[#2d2340] bg-white/80">
                {item.image?.path ? (
                  <Image
                    src={getAssetUrl(item.image.path)}
                    alt={item.image?.title || item.name}
                    width={72}
                    height={72}
                    className="h-[72px] w-[72px] object-contain"
                  />
                ) : (
                  <span className="text-xs">Không có ảnh</span>
                )}
              </div>
              <EntityCardTitle>{item.name}</EntityCardTitle>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {gridCells.map((cell) => (
                  <div
                    key={cell.key}
                    className="group flex aspect-square items-center justify-center overflow-hidden border-2 border-[#2d2340] bg-white p-1"
                    title={cell.name}
                  >
                    {(cell.type === "resource" || cell.type === "flower") &&
                      cell.slug ? (
                      <Link
                        href={
                          cell.type === "flower"
                            ? `/flowers/${cell.slug}`
                            : `/resources/${cell.slug}`
                        }
                        className="flex h-full w-full items-center justify-center"
                      >
                        {cell.image?.path ? (
                          <Image
                            src={getAssetUrl(cell.image.path)}
                            alt={cell.name}
                            width={48}
                            height={48}
                            className="h-full w-full object-contain transition group-hover:scale-105"
                          />
                        ) : (
                          <span className="line-clamp-2 text-center text-[10px] leading-tight underline decoration-dotted">
                            {cell.name}
                          </span>
                        )}
                      </Link>
                    ) : cell.image?.path ? (
                      <Image
                        src={getAssetUrl(cell.image.path)}
                        alt={cell.name}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="line-clamp-2 text-center text-[10px] leading-tight text-[#271739]/70">
                        {cell.isEmpty ? "Trống" : cell.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </EntityCard>
          );
        })}
      </section>
    </PageShell>
  );
}
