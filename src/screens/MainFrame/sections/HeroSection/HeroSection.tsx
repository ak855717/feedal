import { PlayIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { CardContent } from "../../../../components/ui/card";
import {type JSX, useState} from "react";
import EmailSubmit from "../../../../components/EmailSubmit";

// Data for statistic cards
const statsCards = [
  {
    value: "2X",
    description: "Leverage Customer Feedback",
    icon: "/assets/img/hr-group 1.png", // Assuming this is the correct path for the icon
  },
  {
    value: "90%",
    description: "More Accurate Product Decisions",
    icon: "/assets/img/bullseye-arrow 1.png", // Assuming this is the correct path for the icon
  },
];

export const HeroSection = (): JSX.Element => {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
    <>
      <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-[52px] lg:py-10 pt-10 px-10 sm:px-6 lg:px-16 w-full">
        {/* Left Content */}
        <div className="flex flex-col w-full lg:max-w-[575px] items-start gap-12 sm:gap-[76px]">
          <div className="flex flex-col items-start gap-4 w-full">
            <div className="inline-flex items-center gap-2">
              <img className="w-6 h-6" src="/assets/img/Symbol%20Rocket.J01.2k%201.png" alt="Rocket" />
              <span className="font-semibold text-[#303133] text-lg sm:text-xl whitespace-nowrap">
                BOOST BUSINESS
              </span>
            </div>

            <div className="flex flex-col items-start gap-8 sm:gap-10 w-full">
              <div className="flex flex-col items-start gap-4 sm:gap-6 relative">
                <div className="absolute w-full sm:w-[363px] h-[40px] sm:h-[65px] top-[40px] sm:top-[58px] left-0 rounded-[72px] bg-gradient-to-r from-[rgba(242,242,242,0)] to-[#f2f2f2]" />
                <h1 className="relative w-full font-bold text-[#303133] text-4xl sm:text-5xl lg:text-6xl leading-tight sm:leading-[66px] tracking-tight [font-family:'Euclid_Circular_B-Bold',Helvetica]">
                  Unlock Growth with AI Feedback
                </h1>
                <p className="relative  text-sm sm:text-base leading-6 font-normal [font-family:'DM_Sans',Helvetica]">
                  Leverage customer feedback to identify key trends, optimize strategies, and accelerate business growth with ease.
                </p>
              </div>

              <div className="flex flex-col md:w-full sm:flex-row items-start sm:items-start gap-4 sm:gap-6">
                <div className="flex flex-col items-start">
                  <Button
                    className="w-full sm:w-32 h-12 bg-[#5046e3] text-white font-medium"
                    onClick={() => setIsEmailModalOpen(true)}
                  >
                    Start for Free
                  </Button>
                  <div className="text-xs mt-1">*No credit card required</div>
                </div>
                  <Button
                    variant="outline"
                    className="h-12 border-[#282828] text-[#282828] font-medium w-full sm:w-auto"
                  asChild>
                    <a href="/connect">
                    <PlayIcon className="w-4 h-4 mr-2" />
                    Book a Demo
                    </a>
                  </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="flex flex-col w-full sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            {statsCards.map((card, index) => (
              <div
                key={index}
                className="w-full sm:w-48 h-auto bg-[#fcfcfc] border border-[#f2f2f2] relative"
              >
                <CardContent className="flex flex-col items-start gap-2 p-4">
                  <span className="font-semibold text-[#303133] text-xl sm:text-2xl">
                    {card.value}
                  </span>
                  <p className="text-sm sm:text-base leading-5">
                    {card.description}
                  </p>
                </CardContent>
                <img
                  className="absolute w-6 h-6 top-4 right-4"
                  alt="icon"
                  src={card.icon}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full max-w-[576px] h-[400px] sm:h-[500px] lg:h-[533px] overflow-hidden">
          <img
            className="absolute w-full h-full object-contain"
            alt="Dashboard visualization"
            src="/assets/img/Main%20Frame.svg"
          />
        </div>
      </section>

      <EmailSubmit
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
      />
    </>
  );
};
