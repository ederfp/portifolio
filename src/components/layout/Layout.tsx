import { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import BackgroundGlow from "../BackgroundGlow";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen pointer-field">
      <BackgroundGlow />
      <SiteHeader />
      <main id="main" className="relative surface-ambient">{children}</main>
      <SiteFooter />
    </div>
  );
}
