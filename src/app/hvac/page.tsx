import SolutionPage from "@/components/solutions/SolutionPage";
import { hvac, hvacConfig, solutionSeo } from "@/lib/solutions";
import { solutionLd } from "@/lib/solution-ld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(solutionSeo.hvac);

export default function Page() {
  const ld = solutionLd({
    name: hvac.name,
    description: solutionSeo.hvac.description,
    path: "/hvac",
    audience: "Owners of small HVAC companies in the United States",
    price: hvacConfig.price,
    per: "month",
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SolutionPage kind="hvac" c={hvac} />
    </>
  );
}
