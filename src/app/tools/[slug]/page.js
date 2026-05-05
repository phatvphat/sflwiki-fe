import Link from "next/link";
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
  formatNumber,
  getResources,
  getToolBySlug,
  mapById,
  resolveToolMaterials,
  resolveToolProducts,
} from "@/lib/cockpit";
import { createSlugMetadataLoader } from "@/lib/metadata";

export const generateMetadata = createSlugMetadataLoader({
  getBySlug: getToolBySlug,
  notFoundTitle: "Không tìm thấy tool | SFL Wiki",
  buildMetadata: (tool) => ({
    title: `${tool.name} | Tools | SFL Wiki`,
    description: `Chi tiết tool ${tool.name}.`,
  }),
});

export default async function ToolDetailPage({ params }) {
  const { slug } = await params;
  const [tool, resources] = await Promise.all([
    getToolBySlug(slug),
    getResources(),
  ]);

  if (!tool) {
    notFound();
  }

  const resourcesMap = mapById(resources);
  const materials = resolveToolMaterials(tool, resourcesMap);
  const products = resolveToolProducts(tool, resourcesMap);

  return (
    <PageShell maxWidth="max-w-5xl">
      <BackLink href="/" tone="blue">
        ← Về trang chủ
      </BackLink>
      <BackLink href="/tools">← Quay về danh sách tools</BackLink>

      <EntityHero
        name={tool.name}
        image={tool.image}
        meta={
          <>
            <p className="text-sm">Slug: {tool.slug || "-"}</p>
            <p className="text-sm">
              Chế tạo tại:{" "}
              <Link
                href="/buildings/workbench"
                className="font-bold underline decoration-dotted"
              >
                Workbench
              </Link>
            </p>
          </>
        }
      >
        <p className="text-sm">{tool.description || "Chưa có mô tả."}</p>
      </EntityHero>

      <SectionPanel title="Nguyên liệu chế tạo">
        <p className="mt-2 text-sm">
          Coin cần để chế tạo:{" "}
          <span className="font-black">
            {tool.coin != null ? formatNumber(tool.coin) : "-"}
          </span>
        </p>
        {materials.length === 0 ? (
          <p className="mt-3 text-sm">Tool này chưa có nguyên liệu.</p>
        ) : (
          <DataTable headers={["Nguyên liệu", "Số lượng"]} minWidth={420}>
            {materials.map((material) => (
              <tr key={material.key}>
                <Td bold>
                  <ResourceLink name={material.name} slug={material.slug} />
                </Td>
                <Td>{formatNumber(material.quantity)}</Td>
              </tr>
            ))}
          </DataTable>
        )}
      </SectionPanel>

      <SectionPanel title="Sản xuất">
        {products.length === 0 ? (
          <p className="mt-3 text-sm">
            Tool này chưa có sản phẩm đầu ra trong dữ liệu.
          </p>
        ) : (
          <DataTable headers={["Sản phẩm"]} minWidth={420}>
            {products.map((product) => (
              <tr key={product.key}>
                <Td bold>
                  <ResourceLink name={product.name} slug={product.slug} />
                </Td>
              </tr>
            ))}
          </DataTable>
        )}
      </SectionPanel>
    </PageShell>
  );
}
