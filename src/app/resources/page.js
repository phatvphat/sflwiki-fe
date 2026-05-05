import SearchBox from "@/components/SearchBox";
import {
  BackLink,
  EntityCard,
  EntityCardTitle,
  EntityImage,
  ListPageHeader,
  PageShell,
} from "@/components/ui";
import { formatNumber, getResources } from "@/lib/cockpit";
import { filterByNameSlug } from "@/lib/search";

export const metadata = {
  title: "Tài nguyên | SFL Wiki",
  description: "Danh sách tài nguyên trong Sunflower Land từ Cockpit CMS.",
};

export default async function ResourcesPage({ searchParams }) {
  const { q = "" } = (await searchParams) ?? {};
  const resources = await getResources();
  const filteredResources = filterByNameSlug(resources, q);

  return (
    <PageShell>
      <BackLink href="/">← Về trang chủ</BackLink>

      <ListPageHeader
        tagline="Danh sách tài nguyên"
        title="Tài nguyên thường dùng"
      >
        Hiển thị {formatNumber(filteredResources.length)} /{" "}
        {formatNumber(resources.length)} tài nguyên
      </ListPageHeader>

      <SearchBox placeholder="Tìm tài nguyên theo tên hoặc slug..." />

      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {filteredResources.map((item) => (
          <EntityCard key={item._id} href={`/resources/${item.slug}`}>
            <EntityImage image={item.image} name={item.name} size={64} />
            <EntityCardTitle>{item.name}</EntityCardTitle>
            <p className="mt-1 text-sm">
              {item.tradeable ? "Có thể giao dịch" : "Không giao dịch"}
            </p>
          </EntityCard>
        ))}
      </section>
    </PageShell>
  );
}
