import type { Metadata } from "next";
import SiteV2 from "@/components/SiteV2";
// v2 demo home: never indexed, not in the sitemap.
export const metadata: Metadata = { title: { absolute: "Flexlore (v2 demo)" }, robots: { index: false, follow: false }, alternates: { canonical: "/" } };
export default function Page() { return <SiteV2 />; }
