import { Bar } from "@/components/Blog";
import { Footer } from "@/components/Footer";
import Body from "./Body";
import { meta, Ld, crumbs } from "@/components/seo";
export const metadata = meta({ title: "Flexlore integrations: apps, AI assistants, Slack, Teams and data", description: "Flexlore runs on iOS, Android, the web and Mac. Connect Claude, ChatGPT or Cursor, Slack and Microsoft Teams, Google or Microsoft sign-in, the REST API, webhooks, Zapier and Power BI.", path: "/integrations/" });
export default function Page() { return (<><Ld data={[crumbs([["Home", "/"], ["Integrations", "/integrations/"]])]} /><Bar />
  <Body /><Footer /></>); }
