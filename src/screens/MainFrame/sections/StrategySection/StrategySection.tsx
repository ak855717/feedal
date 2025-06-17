import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
// import { Link } from "react-router-dom";
import EmailSubmit from "../../../../components/EmailSubmit";
import {type JSX, useState} from "react";


export const StrategySection = (): JSX.Element => {

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  type ImageSource = {
    src: string;
    alt: string;
    class?: string;
  };

  const strategyCards: {
    id: number;
    title: string;
    description: string;
    imageSources: ImageSource[];
    link?: string;
  }[] = [
    {
      id: 1,
      title: "Gather Feedbacks",
      description: "Collect feedback from multiple channels automatically",
      link: "/Features",
      imageSources: [{ src: "/assets/img/1.svg", alt: "Icons design" }],
    },
    {
      id: 2,
      title: "AI Processing",
      description:
        "Our advanced AI model categorizes and analyzes feedback in real time",
      link: "/Features",
      imageSources: [{ src: "/assets/img/2.svg", alt: "Group" }],
    },
    {
      id: 3,
      title: "Generate Insights",
      description: "Get actionable insights and detailed analytics reports",
      link: "/Features",
      imageSources: [{ src: "/assets/img/3.svg", alt: "Group" }],
    },
  ];

  return (
    <section className="flex flex-col w-full max-w-[1234px] items-center gap-10 mx-auto lg:py-10 px-4 sm:px-6">
      <div className="flex flex-col items-center gap-10 w-full">
        {/* Heading */}
        <div className="flex flex-col max-w-[800px] items-center gap-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#303133] text-center tracking-tight leading-snug sm:leading-[66px]">
            Craft a Growth Strategy Focused on Your Customers
          </h2>

          <p className="max-w-[575px] text-sm sm:text-base  text-center leading-6">
            Unlock the power of customer insights to drive meaningful growth.
            Understand their needs, optimize their experience, and watch your
            business thrive with data-driven decisions.
          </p>
        </div>

        {/* Strategy Cards */}
        <div className="flex flex-col sm:flex-row lg:flex-nowrap justify-center items-center gap-6 w-full">
          {strategyCards.map((card) => (
            <a href={card.link ?? "#"} key={card.id} className="w-full sm:w-[394px]">
              <Card className="bg-white border-none hover:shadow-lg hover:scale-105 transition duration-200">
                <CardContent className="flex flex-col items-center p-0">
                  <div className="relative w-full h-[200px] sm:h-[218px] bg-white flex items-center justify-center">
                    <img
                      className="w-full h-full object-contain"
                      alt={card.imageSources[0].alt}
                      src={card.imageSources[0].src}
                    />
                  </div>

                  <div className="flex flex-col items-center gap-4 py-4 px-4 sm:px-6 w-full">
                    <h3 className="text-lg sm:text-2xl font-medium text-[#303133] text-center tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base  text-center leading-6">
                      {card.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>

      {/* Button */}
      <a href="/">
      <Button className="h-12 px-5 py-4 bg-[#5046e3] text-white rounded-lg hover:bg-[#4038b3] w-full sm:w-auto text-center" 
      onClick={() => setIsEmailModalOpen(true)}>
        Start up for free
      </Button>
      </a>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
    </section>
  );
};
