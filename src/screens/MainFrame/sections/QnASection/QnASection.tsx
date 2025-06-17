import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import EmailSubmit from "../../../../components/EmailSubmit";
import { useState } from "react";


const integrations = [
  { name: "Zapier", description: "Share findings", iconSrc: "/assets/img/Frame 52.svg", iconAlt: "Zapier icon" },
  { name: "Google Analytics", description: "Share findings", iconSrc: "/assets/img/Frame 53.svg", iconAlt: "Google Analytics icon" },
  { name: "Amplitude", description: "Share findings", iconSrc: "/assets/img/Frame 54.svg", iconAlt: "Amplitude icon" },
  { name: "Hubspot", description: "Share findings", iconSrc: "/assets/img/Frame 55.svg", iconAlt: "Hubspot icon" },
  { name: "Mailchimp", description: "Share findings", iconSrc: "/assets/img/Frame 56.svg", iconAlt: "Mailchimp icon" },
  { name: "Slack", description: "Share findings", iconSrc: "/assets/img/Frame 57.svg", iconAlt: "Slack icon" },
  { name: "Dropbox", description: "Share findings", iconSrc: "/assets/img/Frame 58.svg", iconAlt: "Dropbox icon" },
  { name: "Trello", description: "Share findings", iconSrc: "/assets/img/Frame 59.svg", iconAlt: "Trello icon" },
  { name: "Google Drive", description: "Share findings", iconSrc: "/assets/img/Frame 60.svg", iconAlt: "Google Drive icon" },
];

export const QnASection = () => {

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);


  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-10 flex flex-col items-center gap-12">
      {/* Section Heading */}
      <div className="text-center max-w-4xl mx-auto flex flex-col gap-4">
        <h2 className="text-4xl md:text-5xl font-bold text-[#303133] leading-tight">
          Automate your workflow with our integrations
        </h2>
        <p className="text-base  leading-6">
          Power up your productivity with seamless integrations. From collecting reviews to syncing customer data,
          Feedal connects with your favorite apps so you can automate tasks and scale your business effortlessly.
        </p>
      </div>

      {/* Integration Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {integrations.map((integration, index) => (
          <Card key={index} className="flex h-full shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="flex gap-4 items-center p-6  grayscale hover:grayscale-0 transition-all duration-300">
              <img
                src={integration.iconSrc}
                alt={integration.iconAlt}
                className="w-20 h-20 object-contain"
              />
              <div className="flex flex-col">
                <h3 className="text-xl font-medium text-[#303133]">{integration.name}</h3>
                <p className="text-sm ">{integration.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA */}
      <div className="flex flex-col items-center">

        <Button className="h-12 px-6 bg-[#5046e3] text-white rounded-lg hover:bg-[#4038c7] transition-colors"
          onClick={() => setIsEmailModalOpen(true)}>
          Sign Up for Free
        </Button>

        <span className="text-xs  mt-2">*No credit card required</span>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
    </section>
  );
};
