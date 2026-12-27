import type { Metadata, Viewport } from "next";
import { FloatingButtons } from "@/components/layout/floating-buttons";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { site } from "@/config/site";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body>
        <div className="mx-auto min-[550px]:max-w-[430px]">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
        <FloatingButtons />
      </body>
    </html>
  );
}
