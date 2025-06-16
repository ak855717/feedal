import {
  BrainIcon,
  FormInputIcon,
  LayoutDashboardIcon,
  SearchIcon,
} from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { Card, CardContent } from "../../../../components/ui/card";

// Data for the integration steps
const integrationSteps = [
  {
    icon: <LayoutDashboardIcon className="w-6 h-6 text-[#5046e3]" />,
    title: "Choose From 10+ Pre-built Templates",
    description:
      "Select from a variety of pre-designed templates to collect feedback from your customers. Some of our popular templates include:Net Promoter Score (NPS), Customer Satisfaction Surveys, Product/Service Feedback and more",
    active: true,
  },
  {
    icon: <FormInputIcon className="w-6 h-6 text-[#5046e3]" />,
    title: "Embed the Feedback Form in Your Website, WebApp, or Blog",
    description:
      "With a simple integration process, you can embed the selected feedback form directly into your platform. Whether you are using a website, web app, or blog, embedding the survey is quick and easy",
    active: false,
  },
  {
    icon: <SearchIcon className="w-6 h-6 text-[#5046e3]" />,
    title: "Monitor Real-Time Analytics via Your Dashboard",
    description:
      "Once the feedback form is live, all collected data is processed and visualized in an intuitive dashboard",
    active: false,
  },
  {
    icon: <BrainIcon className="w-6 h-6 text-[#5046e3]" />,
    title: "Refine Your Approach with Actionable Insights",
    description:
      "After gathering feedback, leverage our platform's AI-powered insights to make data-driven decisions.",
    active: false,
  },
];

export const AppIntegrationSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      let newProgress = 0;
      if (rect.top < windowHeight && rect.bottom > 0) {
        newProgress = Math.min(1, Math.max(0, (windowHeight - rect.top) / (rect.height)));
      }
      setProgress(newProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Timeline constants
  const stepCount = integrationSteps.length;
  const timelineHeight = 770; // px, adjust as needed
  const stepSpacing = timelineHeight / (stepCount - 1);

  // Calculate blue line height based on progress
  const blueLineHeight = progress * timelineHeight;

  return (
    <section ref={sectionRef} className="flex flex-col lg:flex-row flex-wrap items-start gap-6 md:gap-10 py-8 md:py-16 px-3 md:px-6 lg:px-12 xl:px-24">
      <div className="flex flex-col lg:flex-row w-full lg:w-[576px] items-start">
        {/* Timeline component - hidden on mobile */}
        <div className="hidden lg:block relative w-[34px] h-[770px] mr-4">
          <div className="absolute w-1 h-full bg-[#f3f3f3] left-1/2 transform -translate-x-1/2" />
          {/* Animated blue line */}
          <div
            className="absolute w-1 bg-[#5046e3] left-1/2 transform -translate-x-1/2 transition-all duration-300"
            style={{
              top: "17px",
              height: `${blueLineHeight}px`,
            }}
          />
          {/* Step indicators */}
          {integrationSteps.map((_, idx) => {
            const stepPassed = blueLineHeight >= idx * stepSpacing;
            return (
              <div
                key={idx}
                className="absolute w-[34px] h-[34px] rounded-[17px]"
                style={{ top: `${idx * stepSpacing}px` }}
              >
                <div class={`absolute w-4 h-4 top-[9px] left-[9px] rounded-lg ${stepPassed ? "bg-[#5046e3]" : "bg-[#e0e0e0]"}`} />
                <div className="absolute w-6 h-6 top-[5px] left-[5px] rounded-xl border border-solid border-[#5046e3] opacity-50" />
                <div className="absolute w-[34px] h-[34px] top-0 left-0 rounded-[17px] border border-solid border-[#5046e3] opacity-10" />
              </div>
            );
          })}
        </div>

        {/* Cards container */}
        <div className="flex flex-col gap-4 md:gap-6 w-full">
          {integrationSteps.map((step, index) => (
            <Card
              key={index}
              class={`w-full border border-solid border-[#f2f2f2] ${step.active ? "bg-white" : "bg-[#fcfcfc]"}`}
            >
              <CardContent className="flex flex-col items-start justify-center gap-3 md:gap-4 p-4 md:p-6">
                {step.icon}
                <h3 className="font-medium text-[#303133] text-lg md:text-2xl tracking-[-0.72px] leading-[22px] md:leading-[26.4px] font-['Euclid_Circular_B-Medium',Helvetica]">
                  {step.title}
                </h3>
                <p className=" text-sm md:text-base leading-5 md:leading-6 font-['DM_Sans',Helvetica]">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Illustration section */}
      <div className="hidden lg:flex relative w-full lg:w-[629px] h-[220px] sm:h-[320px] md:h-[400px] lg:h-[539px] items-center justify-center">
        <div className="relative w-full max-w-[612px] h-full top-0 left-0">
          <div className="absolute w-full h-full top-0 left-0">
            <div className="h-full">
              <div className="relative w-full h-full">
                <img
                  className=" absolute w-full h-full object-contain lg:top-48"
                  alt="App Integration Illustration"
                  src="/assets/img/Select%20Template.svg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};