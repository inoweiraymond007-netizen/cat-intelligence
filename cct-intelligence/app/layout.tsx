import type { Metadata, Viewport } from "next";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: "CCT Macroeconomic Intelligence",
  description: "Macroeconomic and currency market intelligence built around Candle Close Theory.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "CCT MI", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0E1512",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-bg text-ink">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
