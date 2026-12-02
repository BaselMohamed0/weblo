import { Plus_Jakarta_Sans, Cairo } from "next/font/google";
import "./globals.css";
import { Providers } from "../components/ui/Providers";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Weblo | Digital Craft & 3D Web Experiences",
  description:
    "We build high-converting, luxury websites and web apps for ambitious brands.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${cairo.variable} bg-zinc-50 text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100 transition-colors duration-300 antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
