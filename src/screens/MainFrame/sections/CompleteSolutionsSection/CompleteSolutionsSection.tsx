import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import EmailSubmit from "../../../../components/EmailSubmit";
import { useState } from "react";



export const CompleteSolutionsSection = (): JSX.Element => {

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  // Data for integration cards
  const integrationCards = [
    {
      description:
        "Popular review platforms like Google Reviews, Trustpilot, Yelp, and Capterra to collect and display authentic customer feedback",
    },
    {
      description:
        "Leading CMS platforms such as WordPress, Webflow, Shopify, and Squarespace to embed reviews effortlessly on your website.",
    },
    {
      description:
        "Powerful CRM systems like HubSpot, Salesforce, Zoho CRM, and Pipedrive to manage reviews alongside your customer data.",
    },
    {
      description:
        "Other essential tools like Zapier and Slack to automate workflows and keep your team in sync.",
    },
  ];

  return (
    <section className="flex flex-col lg:flex-row items-center gap-10 py-8 lg:py-16 w-full">
      {/* Left side - Illustration */}
      <div className="hidden lg:block relative w-full max-w-[400px] h-[300px] sm:max-w-[630px] sm:h-[548px] lg:w-[630px] lg:h-[548px] mb-8 lg:mb-0">
        {/* Main illustration image */}
        <div className="relative h-full w-full">
          <img
            className="absolute w-full h-full object-contain sm:object-cover"
            alt="Complete solutions illustration"
            src="/assets/img/Add%20Your.svg"
          />
        </div>
      </div>

      {/* Right side - Content */}
      <div className="flex flex-col w-full max-w-[575px] lg:items-start sm:items-center gap-8 sm:gap-10 px-4 sm:px-0">
        {/* Header section */}
        <div className="flex flex-col items-start gap-3 sm:gap-4 w-full">
          <div className="inline-flex items-center gap-1.5">
            <img className="w-6 h-6 object-cover" alt="Heart in heart" src="/assets/img/Heart%20In%20Heart.K01.2k%201.png" />
            <div className="font-semibold text-[#303133] text-lg sm:text-xl text-center whitespace-nowrap">
              RAISE TRUST
            </div>
          </div>

          <div className="flex flex-col items-start gap-6 sm:gap-10 w-full">
            <div className="inline-flex flex-col items-start gap-4 sm:gap-6 relative">
              <div className="w-[250px] h-[30px] sm:w-[435px] sm:h-[65px] rounded-[72px] [background:linear-gradient(90deg,rgba(242,242,242,0)_0%,rgba(242,242,242,1)_100%)] absolute top-[28px] left-0 sm:top-[58px]" />
              <h2 className="relative w-full sm:w-[484px] mt-[-1px] font-bold text-[#303133] text-3xl sm:text-6xl tracking-[-0.5px] sm:tracking-[-1.80px] leading-9 sm:leading-[66px] font-['Euclid_Circular_B-Bold',Helvetica]">
                Add Your Favourite Apps
              </h2>
              <p className="relative w-full sm:w-[575px] font-normal  text-sm sm:text-base leading-5 sm:leading-6 font-['DM_Sans',Helvetica]">
                Feedal can be used with a number of review platforms, CMS, and
                CRM systems.
              </p>
            </div>
          </div>
        </div>

        {/* Integration cards */}
        <div className="flex flex-col items-start gap-4 sm:gap-6 w-full">
          {integrationCards.map((card, index) => (
            <Card
              key={index}
              className="w-full border border-solid border-[#f2f2f2] rounded-lg"
            >
              <CardContent className="p-4 sm:p-6">
                <p className="font-normal  text-sm sm:text-base leading-5 sm:leading-6 font-['DM_Sans',Helvetica]">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex flex-col items-center">

          <Button className="w-full sm:w-auto h-12 px-5 py-4 bg-[#5046e3] text-white rounded-lg hover:bg-[#4038c7]"
            onClick={() => setIsEmailModalOpen(true)}>
            Sign Up for Free
          </Button>

          <span className="text-xs  mt-2">*No credit card required</span>
        </div>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
    </section>
  );
};
