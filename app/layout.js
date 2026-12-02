import { LanguageProvider } from "../context/LanguageContext";
import { Providers } from "../components/ui/Providers";
import "./globals.css";

const SITE_URL = "https://weblo-solutions.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Weblo | تصميم وتطوير مواقع ويب، متاجر، وصفحات QR Code",
    template: "%s | Weblo",
  },
  description:
    "وكالة Weblo لتصميم وتطوير مواقع الويب الحديثة، صفحات الهبوط، المتاجر الإلكترونية، وصفحات QR Code التفاعلية بأداء عالٍ ودعم كامل للعربية والإنجليزية.",
  keywords: [
    "Weblo",
    "تصميم مواقع",
    "تطوير ويب",
    "Next.js",
    "QR Code منيو",
    "صفحة QR Code",
    "متاجر إلكترونية",
    "صفحات هبوط",
    "Web Design",
    "Web Development",
    "QR Code Menu",
  ],
  authors: [{ name: "Weblo", url: SITE_URL }],
  creator: "Weblo",
  publisher: "Weblo",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "Weblo",
    title: "Weblo | QR Code تصميم وتطوير مواقع ويب وصفحات ",
    description:
      "مخصصة للبراندات والمطاعم QR Code نبني مواقع ويب سريعة ومتجاوبة، باقات أعمال متكاملة، وصفحات ",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Weblo — Digital Web & QR Code Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Weblo | QR Code تصميم وتطوير مواقع ويب وصفحات ",
    description:
      "مخصصة للبراندات والمطاعم QR Code نبني مواقع ويب سريعة ومتجاوبة، باقات أعمال متكاملة، وصفحات ",
    images: ["/og-banner.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/og-banner.png",
    shortcut: "/og-banner.png",
    apple: "/og-banner.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Providers>
          <LanguageProvider>{children}</LanguageProvider>
        </Providers>
      </body>
    </html>
  );
}
