import type { Metadata } from "next";
import { PolicyBuilder } from "@/components/PolicyBuilder";
import { PageHeader } from "@/components/editorial/PageHeader";

export const metadata: Metadata = {
  title: "Paste rules",
  description: "Draft written rules for what staff may paste into a model.",
};

export default function PolicyPage() {
  return (
    <main className="section-stack page-main">
      <PageHeader
        wash={false}
        title="What staff may paste" titleAccent="paste"
        description="Write down what staff may not paste into a model, and whether a draft can go out under the organization's name. Edit the result with a lawyer before anyone adopts it."
      />
      <div className="mt-10">
        <PolicyBuilder />
      </div>
    </main>
  );
}
