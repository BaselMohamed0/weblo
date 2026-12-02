import { LanguageProvider } from "../context/LanguageContext";
import { Providers } from "../components/ui/Providers";
import "./globals.css";

const SITE_URL = "https://weblo.solutions"; // غيّر الدومين للدومين الفعلي الخاص بك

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
    title: "Weblo | تصميم وتطوير مواقع ويب وصفحات QR Code",
    description:
      "نبني مواقع ويب سريعة ومتجاوبة، باقات أعمال متكاملة، وصفحات QR Code مخصصة للبراندات والمطاعم.",
    images: [
      {
        url: "/logo3.png",
        width: 1200,
        height: 630,
        alt: "Weblo — Digital Web & QR Code Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Weblo | تصميم وتطوير مواقع ويب وصفحات QR Code",
    description:
      "مواقع ويب حديثة، متاجر ذكية، وصفحات QR Code مخصصة لعلامتك التجارية مع Weblo.",
    images: ["/logo3.png"],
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
    icon: "/logo3.png",
    shortcut: "/logo3.png",
    apple: "/logo3.png",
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
