import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export const metadata = {
  icons: { icon: "/logo.png" },
};

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${font.className} h-full antialiased`}
      data-scroll-behavior="smooth" suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
