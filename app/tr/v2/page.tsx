import type { Metadata } from "next";
import SiteV2 from "@/components/SiteV2";
// Turkish v2 demo home: never indexed, not in the sitemap.
export const metadata: Metadata = { title: { absolute: "Flexlore (v2 demo, TR)" }, robots: { index: false, follow: false }, alternates: { canonical: "/tr/" } };
export default function Page() { return <SiteV2 />; }
