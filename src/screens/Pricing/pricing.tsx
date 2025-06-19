import { Plan } from "./sections/plan";
// import { PlanCompare } from "./sections/plan-compare";
import { Cta } from "../../components/ui/cta";
import FAQ from "../../components/FAQ";
import { MetaTags } from "../../components/MetaTags";


export default function Page() {
  return (
    <>
      <MetaTags
        data={{
          title: " Feedal Pricing – Flexible Plans for Every Team Size",
          description: "Discover transparent pricing for Feedal. Choose a plan that fits your needs—whether you're a startup or enterprise. All plans include AI insights and integrations."
        }}
      />
      <Plan />
      {/* <PlanCompare /> */}
      <FAQ />
      <Cta />
    </>
  );
}
