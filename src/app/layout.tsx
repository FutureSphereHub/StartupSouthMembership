import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://community.startupsouth.org"),
  title: "#StartupSouth Membership | Startup & Professional Network",
  description:
    "Join #StartupSouth's global startup and professional community. Access curated opportunities, investor connections, expert guidance and exclusive member benefits.",
  keywords: [
    "#StartupSouth Membership",
    "Startup community in Nigeria",
    "African startup community",
    "Startup founder network",
    "Professional networking community",
    "Startup funding opportunities",
    "Entrepreneurship community in Africa",
    "Frontier City innovation ecosystems",
  ],
  alternates: { canonical: "/membership" },
  openGraph: {
    type: "website",
    url: "https://community.startupsouth.org/membership",
    title: "Unlock More with #StartupSouth Premium Membership",
    description:
      "Discover relevant opportunities, build valuable connections and access practical support with #StartupSouth Premium Membership.",
    siteName: "#StartupSouth",
    images: [{ url: "/logo.png", width: 1200, height: 630, alt: "#StartupSouth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unlock More with #StartupSouth Premium Membership",
    description:
      "Discover relevant opportunities, build valuable connections and access practical support with #StartupSouth Premium Membership.",
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
