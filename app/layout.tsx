import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import { THEME_COLORS, themeInitScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: `${site.name}: ${site.role}. ${site.bio}`,
  openGraph: {
    title: site.name,
    description: site.role,
    url: "/",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.light,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
