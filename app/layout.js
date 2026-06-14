import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: {
    default: "Beef Cuts — Know Your Cut",
    template: "%s — Beef Cuts"
  },
  description: "An interactive field guide to beef cuts, nutrition, and cooking methods."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="grain" />
        <header className="site-header">
          <Link className="brand" href="/" aria-label="Beef Cuts home">
            <span className="brand-mark">BC</span>
            <span>Beef Cuts</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/#map">The map</Link>
            <Link href="/#all-cuts">All cuts</Link>
            <Link href="/#guide">Cooking guide</Link>
          </nav>
          <span className="menu-label">Field guide</span>
        </header>
        <main>{children}</main>
        <footer>
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark">BC</span><span>Beef Cuts</span>
          </Link>
          <p>A considered guide to choosing, cooking, and enjoying beef.</p>
          <p className="footer-note">Nutrition values are approximate per 3 oz cooked serving. Always use a food thermometer.</p>
        </footer>
      </body>
    </html>
  );
}
