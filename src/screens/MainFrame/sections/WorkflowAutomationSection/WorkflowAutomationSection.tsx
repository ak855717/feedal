import { Card, CardContent } from "../../../../components/ui/card";

// Feature data for mapping
const features = [
  {
    title: "AI Performance Metrics",
    description:
      "Leverage cutting-edge AI to analyze over 30 critical data points for deeper insights into customer feedback",
    image: "/assets/img/8.svg",
    imageAlt: "Pencil",
  },
  {
    title: "Data Processing Workflows",
    description:
      "Advanced AI algorithms process feedback through more than 30 checkpoints, including sentiment analysis, topic categorization, and trend detection.",
    image: "/assets/img/9.svg",
    imageAlt: "Group",
  },
  {
    title: "Real-time Monitoring",
    description:
      "Monitor key performance metrics with real-time alerts for significant changes in customer",
    image: "/assets/img/10.svg",
    imageAlt: "Group",
  },
];

export const WorkflowAutomationSection = () => {
  return (
    <section className="flex flex-col w-full items-center gap-6 sm:gap-10 py-8 sm:py-16 px-4">
      <div className="flex flex-col items-center gap-6 sm:gap-10 w-full max-w-7xl">
        <header className="flex flex-col items-center gap-4 sm:gap-6 w-full">
          <h2 className="max-w-[906px] font-bold text-[#303133] text-3xl sm:text-6xl text-center tracking-[-0.5px] sm:tracking-[-1.80px] leading-9 sm:leading-[66px] [font-family:'Euclid_Circular_B-Bold',Helvetica]">
            The Complete Solutions
          </h2>
          <p className=" text-sm sm:text-base text-center leading-5 sm:leading-6 [font-family:'DM_Sans',Helvetica]">
            Stay ahead with real-time alerts on key customer experience shifts
          </p>
        </header>

        <div className="flex flex-col lg:flex-row w-full gap-6 sm:gap-8">
          <div className="flex flex-col gap-4 sm:gap-6 w-full lg:w-1/2">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-none">
                <CardContent className="p-0">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start">
                    <div className="relative w-[140px] h-[140px] sm:w-[205px] sm:h-[218px] flex-shrink-0 mb-4 sm:mb-0">
                      <div className="relative w-full h-full flex items-center justify-center">
                        {feature.image && (
                          <img alt={feature.imageAlt} src={feature.image} className="w-full h-full object-contain" />
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 sm:gap-4 py-4 sm:py-8 pr-0 sm:pr-8 items-center sm:items-start text-center sm:text-left">
                      <h3 className="text-lg sm:text-2xl font-medium text-[#303133] tracking-[-0.3px] sm:tracking-[-0.72px] leading-6 sm:leading-[26.4px] [font-family:'Euclid_Circular_B-Medium',Helvetica]">
                        {feature.title}
                      </h3>
                      <p className=" text-sm sm:text-base leading-5 sm:leading-6 [font-family:'DM_Sans',Helvetica]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="w-full lg:w-1/2 flex items-center justify-center mt-6 sm:mt-0">
            <img
              className="w-full max-w-[320px] sm:max-w-[552px] h-auto"
              alt="Workflow Automation Illustration"
              src="/assets/img/Frame 38.svg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
