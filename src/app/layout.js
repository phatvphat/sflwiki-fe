import { Geist_Mono, Open_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SFL Wiki - Sunflower Land Resource Guide",
  description:
    "Wiki Sunflower Land giúp tìm kiếm thông tin tài nguyên nhanh chóng, đơn giản và dễ dùng.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="vi"
      className={`${openSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex-1">{children}</div>
        <footer className="border-t-4 border-[#2f2210] bg-[#e8d59a] px-4 py-4 text-[#2f2210] md:px-8">
          <div className="mx-auto w-full max-w-6xl text-xs leading-6 md:text-sm">
            <p className="font-black">By @phatvphat - 2026</p>
            <p>
              Chính sách bảo mật/riêng tư: Website không thu thập, lưu trữ hoặc
              theo dõi bất kỳ dữ liệu cá nhân nào của người dùng. Mọi nguồn dữ liệu được thu thập từ game và <b><Link href="https://sfl.world" target="_blank">sfl.world</Link></b>.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
