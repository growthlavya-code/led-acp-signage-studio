import type { Metadata } from "next";
import CmsAppWithAuth from "@/components/CmsAppWithAuth";

export const metadata: Metadata = {
  title: "Admin CMS Login — Namho Galaxy Signage",
  robots: { index: false, follow: false },
};

export default function AdminCmsPage() {
  return <CmsAppWithAuth />;
}
