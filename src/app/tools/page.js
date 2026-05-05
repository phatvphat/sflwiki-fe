import SearchBox from "@/components/SearchBox";
import {
  BackLink,
  EntityCard,
  EntityCardTitle,
  EntityImage,
  ListPageHeader,
  PageShell,
} from "@/components/ui";
import { formatNumber, getTools } from "@/lib/cockpit";
import { filterByNameSlug } from "@/lib/search";

export const metadata = {
  title: "Tools | SFL Wiki",
  description: "Danh sách tools và thông tin cơ bản trong farm.",
};

export default async function ToolsPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const tools = await getTools();
  const filteredTools = filterByNameSlug(tools, q);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader
        tagline="Danh sách tools"
        title="Công cụ chế tạo tại Workbench"
      >
        Hiển thị {formatNumber(filteredTools.length)} /{" "}
        {formatNumber(tools.length)} tools
      </ListPageHeader>

      <SearchBox placeholder="Tìm tools theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredTools.map((tool) => (
          <EntityCard key={tool._id} href={`/tools/${tool.slug}`}>
            <EntityImage image={tool.image} name={tool.name} />
            <EntityCardTitle>{tool.name}</EntityCardTitle>
            <p className="mt-2 text-xs leading-5 text-[#271739]/85">
              {tool.description || "Chưa có mô tả chi tiết cho tool này."}
            </p>
          </EntityCard>
        ))}
      </section>
    </PageShell>
  );
}
