import Link from "next/link";
import HomeGlobalSearch from "@/components/HomeGlobalSearch";
import { getGlobalSearchCatalog } from "@/lib/global-search-catalog";

export default async function Home() {
  const searchCatalog = await getGlobalSearchCatalog();

  return (
    <div className="min-h-full text-[#f6f2d4]">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-8 md:py-12">
        <header className="rounded-none border-4 border-[#5e3a1f] bg-[#e8d59a] p-6 text-[#2f2210] shadow-[8px_8px_0_#5e3a1f]">
          <p className="mb-3 inline-block border-2 border-[#2f2210] bg-[#ffd768] px-2 py-1 text-xs font-bold uppercase tracking-widest">
            Sunflower Land Resource Wiki
          </p>
          <h1 className="text-3xl font-black leading-tight md:text-4xl">
            Tra cứu tài nguyên nhanh trong một trang wiki
          </h1>
          <p className="mt-4 text-sm leading-7 md:text-base">
            Dự án này được tạo để giúp người chơi Sunflower Land tìm thông tin
            tài nguyên một cách nhanh chóng, đơn giản và thân thiện.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <article className="border-4 border-[#2d2340] bg-[#f4e6ff] p-5 text-[#271739] shadow-[6px_6px_0_#2d2340]">
            <h2 className="text-xl font-black uppercase">Mục tiêu dự án</h2>
            <ul className="mt-4 space-y-2 text-sm leading-7 md:text-base">
              <li>- Tổng hợp kiến thức tài nguyên trong game về một nơi.</li>
              <li>- Tối ưu tìm kiếm để tìm thông tin trong vài giây.</li>
              <li>- Trình bày gọn gàng để người mới cũng dễ bắt đầu.</li>
              <li><i>Hiện tại chỉ demo nên một số thông tin còn thiếu, sẽ được cập nhật dần.</i></li>
            </ul>
          </article>

          <aside className="border-4 border-[#1d3557] bg-[#d7ecff] p-5 text-[#0f223d] shadow-[6px_6px_0_#1d3557]">
            <h3 className="text-lg font-black uppercase">Tra cứu nhanh</h3>
            <p className="mt-2 text-sm leading-6">
              Tìm trên toàn bộ dữ liệu wiki (resources, foods, seeds, buildings,
              animals, tools, craftables, flowers) theo tên hoặc slug.
            </p>
            <HomeGlobalSearch items={searchCatalog} />
          </aside>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="border-4 border-[#5a2f2f] bg-[#ffd7d7] p-4 text-[#3b1414] shadow-[5px_5px_0_#5a2f2f]">
            <h3 className="font-black uppercase">Nhanh</h3>
            <p className="mt-2 text-sm leading-6">
              Tập trung vào thông tin cốt lõi để bạn không mất thời gian tìm.
            </p>
          </article>
          <article className="border-4 border-[#3a4f23] bg-[#e5ffbf] p-4 text-[#223212] shadow-[5px_5px_0_#3a4f23]">
            <h3 className="font-black uppercase">Đơn giản</h3>
            <p className="mt-2 text-sm leading-6">
              Giao diện rõ ràng, bố cục wiki quen thuộc, dễ đọc trên mọi thiết
              bị.
            </p>
          </article>
          <article className="border-4 border-[#3a2a61] bg-[#e4d7ff] p-4 text-[#24163f] shadow-[5px_5px_0_#3a2a61]">
            <h3 className="font-black uppercase">Dễ dùng</h3>
            <p className="mt-2 text-sm leading-6">
              Người mới chơi game cũng có thể bắt đầu tra cứu ngay lập tức.
            </p>
          </article>
        </section>

        <section className="border-4 border-[#5e3a1f] bg-[#e8d59a] p-5 text-[#2f2210] shadow-[6px_6px_0_#5e3a1f]">
          <h2 className="text-xl font-black">Danh sách dữ liệu</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/resources"
              className="border-2 border-[#2f2210] bg-[#ffd768] px-4 py-2 text-sm font-bold transition hover:bg-[#ffcc3d]"
            >
              Resources
            </Link>
            <Link
              href="/foods"
              className="border-2 border-[#2f2210] bg-[#e9f7ff] px-4 py-2 text-sm font-bold transition hover:bg-[#d4f0ff]"
            >
              Foods
            </Link>
            <Link
              href="/seeds"
              className="border-2 border-[#2f2210] bg-[#f2ffe9] px-4 py-2 text-sm font-bold transition hover:bg-[#e3ffd1]"
            >
              Seeds
            </Link>
            <Link
              href="/buildings"
              className="border-2 border-[#2f2210] bg-[#ffe9f8] px-4 py-2 text-sm font-bold transition hover:bg-[#ffd8f0]"
            >
              Buildings
            </Link>
            <Link
              href="/animals"
              className="border-2 border-[#2f2210] bg-[#e9fff6] px-4 py-2 text-sm font-bold transition hover:bg-[#d6ffef]"
            >
              Animals
            </Link>
            <Link
              href="/tools"
              className="border-2 border-[#2f2210] bg-[#ffe9d3] px-4 py-2 text-sm font-bold transition hover:bg-[#ffdcb0]"
            >
              Tools
            </Link>
            <Link
              href="/craftables"
              className="border-2 border-[#2f2210] bg-[#fff0c2] px-4 py-2 text-sm font-bold transition hover:bg-[#ffe69c]"
            >
              Craftables
            </Link>
            <Link
              href="/flowers"
              className="border-2 border-[#2f2210] bg-[#fbe9ff] px-4 py-2 text-sm font-bold transition hover:bg-[#f4d5ff]"
            >
              Flowers
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
