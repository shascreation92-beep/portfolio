import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";
import { ui } from "@/content/en/ui";
import { site } from "@/config/site";
import { font } from "@/lib/font";
import "./globals.css";

export const metadata: Metadata = { title: `Page not found - ${site.name}`, description: "This page does not exist." };

export default function NotFound() {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Header ui={ui} path="" />
        <main id="content">
          <div className="hero">
            <div className="wrap">
              <div className="hero-text">
                <h1>This page does not exist</h1>
                <p className="answer">The address may be old or mistyped.</p>
                <div className="actions">
                  <a className="button" href="/">
                    Go to the home page
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer ui={ui} />
      </body>
    </html>
  );
}
