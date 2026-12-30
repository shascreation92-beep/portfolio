import type { ReactNode } from "react";
import { Footer, Header } from "@/components/Chrome";
import { localeOf, pageAt } from "@/content/registry";
import { fontClasses } from "@/lib/font";
import { slugToPath } from "@/lib/paths";
import "../globals.css";

interface Props {
  children: ReactNode;
  params: Promise<{ slug?: string[] }>;
}

export default async function RootLayout({ children, params }: Props) {
  const path = slugToPath((await params).slug);
  const page = pageAt(path) ?? pageAt("/")!;
  const { ui } = localeOf(page);
  return (
    <html lang={page.lang} className={fontClasses}>
      <body>
        <a className="skip" href="#content">
          {ui.skip}
        </a>
        <Header ui={ui} path={path} />
        {children}
        <Footer ui={ui} />
      </body>
    </html>
  );
}
