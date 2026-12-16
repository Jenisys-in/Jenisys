import SolutionPage from "@/components/solutions/SolutionPage";
import { agency, agencyConfig, solutionSeo } from "@/lib/solutions";
import { solutionLd } from "@/lib/solution-ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(solutionSeo["agency-partners"]);

export default function Page() {
  const ld = solutionLd({
    name: agency.name,
    description: solutionSeo["agency-partners"].description,
    path: "/agency-partners",
    audience: "Owners of marketing, branding and web agencies in the US and UK",
    price: agencyConfig.retainerFrom,
    per: "month",
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SolutionPage kind="agency" c={agency} />
    </>
  );
}
