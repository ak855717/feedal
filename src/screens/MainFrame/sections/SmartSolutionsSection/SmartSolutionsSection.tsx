import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import EmailSubmit from "../../../../components/EmailSubmit";
import { useState } from "react";

const features = [
  {
    id: 1,
    title: "Custom Templates",
    description:
      "Use pre-built templates or create custom analysis scripts tailored to your specific business needs",
    imageSrc: "/assets/img/4.svg",
  },
  {
    id: 2,
    title: "Real-Time Monitoring",
    description:
      "Track customer sentiment and feedback trends continuously with automated alerts and notifications",
    imageSrc: "/assets/img/5.svg",
  },
  {
    id: 3,
    title: "Smart Prioritization",
    description:
      "AI-driven prioritization helps you focus on what matters most, based on customer sentiment and business impact",
    imageSrc: "/assets/img/6.svg",
  },
  {
    id: 4,
    title: "Multi-Channel Integration",
    description:
      "Integrate seamlessly with your existing communication channels like Jira, Slack, Teams etc",
    imageSrc: "/assets/img/7.svg",
  },
];

export const SmartSolutionsSection = () => {

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
    <section className="flex flex-col items-center gap-10 w-full max-w-7xl mx-auto px-4 lg:py-16 pt-10">
      {/* Section Header */}
      <div className="flex flex-col items-center gap-6 text-center max-w-3xl mx-auto">
        <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#303133] tracking-tight leading-tight">
          Smart solutions, real-time results
        </h2>
        <p className=" text-sm sm:text-base leading-6">
          Unlock a suite of AI-powered tools designed to help you understand and act on customer feedback.
          <br className="hidden sm:block" />
          Leverage cutting-edge AI to analyze over 30 critical data points for deeper insights.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {features.map((feature) => (
          <Card key={feature.id} className="border-none shadow-none">
            <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-28 h-28 flex-shrink-0 flex items-center justify-center">
                <img
                  src={feature.imageSrc}
                  alt={feature.title}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col text-left gap-2">
                <h3 className="text-xl sm:text-2xl font-medium text-[#303133] tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base  leading-6">
                  {feature.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA */}
      <div className="flex flex-col items-center mt-4">
        <Button className="h-12 px-5 py-4 bg-[#5046e3] text-white rounded-lg hover:bg-[#4038c7] transition-colors"
        onClick={() => setIsEmailModalOpen(true)}>
          Sign Up for Free
        </Button>
        <span className="text-xs  mt-2">
          *No credit card required
        </span>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
    </section>
  );
};
