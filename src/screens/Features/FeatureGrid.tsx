import { Cta } from "../../components/ui/cta";
import EmailSubmit from "../../components/EmailSubmit";
import { useState } from "react";
import { MetaTags } from "../../components/MetaTags";

import {
  CheckCircle2,
  Trophy,
  Check,
  CircleCheck,
  BookA,
  Megaphone,
  History,
  Sticker,
  TrendingUpDown,
  Globe,
} from "lucide-react";

const featuresSec8 = [
  {
    icon: <BookA />,
    title: "Multi-Language Support",
    description:
      "Connect globally with multilingual feedback tools. Boost participation by 50% and satisfaction by 10%, reaching a wider audience and addressing regional needs effectively.",
  },
  {
    icon: <Megaphone />,
    title: "Real-Time Feedback Alerts",
    description:
      "Get real-time feedback alerts and respond instantly. Resolve issues 20% faster, boost loyalty 12%. Stay proactive with immediate notifications on critical feedback and trends.",
  },
  {
    icon: <History />,
    title: "Track Historical Feedback Trends",
    description:
      "Track historical feedback trends with stored data to spot long-term patterns, compare past and present, and boost retention (+15%) and decision-making efficiency (+12%).",
  },
  {
    icon: <Sticker />,
    title: "Make Feedback Fun and Engaging",
    description:
      "Boost feedback with fun, visual tools like stars, thumbs, and emojis. Engage users, gain 25% more submissions, and lift satisfaction 15% with quick, appealing options.",
  },
  {
    icon: <TrendingUpDown />,
    title: "Dynamic Surveys with Custom Flow",
    description:
      "Create dynamic surveys with advanced logic and skip patterns. Personalize experiences, boost completion rates by 30%, and improve data quality by 20% with relevant, concise questions.",
  },
  {
    icon: <Globe />,
    title: "Smart Surveys, Better Data",
    description:
      "Use logic to show relevant questions only. Reduce survey fatigue with shorter, smarter forms. Improve data quality with targeted responses.",
  },
];

const FeatureGrid = () => {


  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
      <>
      <div className="w-full">
        <MetaTags
          title="Feedal Features – AI Forms, Feedback Analysis & Integrations"
          description="Explore Feedal's powerful features: create forms with AI, analyze feedback instantly, and connect your favorite tools like Slack, Teams, HubSpot, and more."
        />


        <div className="pt-8 md:pt-16">
          {/* Hero Content */}
          <div className="relative flex flex-col lg:flex-row items-center justify-between px-4 lg:px-20 py-8 md:py-12">
            <div className="w-full lg:w-1/2 mb-8 lg:mb-0">
              <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-[#303133] mb-4 md:mb-6 leading-tight">
                Build Surveys,
                <br />
                That Deliver Actions
              </h1>
              <p className=" text-base md:text-lg lg:text-xl mb-6 md:mb-8 max-w-3xl leading-7">
                Collect, analyze, and act on customer feedback at scale with
                AI-powered insights and seamless integrations
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="px-6 py-3 rounded-lg font-medium bg-[#5046e3] text-white hover:bg-blue-900 transition-colors text-center"
                  onClick={() => setIsEmailModalOpen(true)}>
                  Try for Free
                </button>
                <a
                  href="/connect"
                  className="px-6 py-3 rounded-lg font-medium border border-[#282828] hover:bg-gray-200 text-[#282828] hover:bg-gray-50 transition-colors text-center"
                >
                  Book a Demo
                </a>
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-center mt-8 lg:mt-0">
              <img
                src="/assets/img/features-1.png"
                alt="Survey Dashboard"
                className="w-full max-w-lg rounded-lg"
              />
            </div>
          </div>

          {/* Features Section*/}
          <div className="my-4 md:my-8 py-4 md:py-8 flex justify-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-[52rem] px-4">
              {[
                "Pre Built Templates",
                "One Step Integration",
                "Real Time Analytics",
                "AI Based Reports",
                "Customer Sentiments",
                "Seamlessly Integration",
                "Exportable Reports",
                "Customer Satisfaction"
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2 md:gap-3  text-xs md:text-sm">
                  <CircleCheck className="text-[#5046e3] w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Section 2 */}
          <div className="max-w-[77.5rem] mx-auto p-4 md:p-5 bg-gray-50 rounded-lg">
            <div className="text-center mb-6 md:mb-10">
              <h1 className="text-2xl md:text-3xl font-bold text-[#303133] mb-3 md:mb-4">
                Instantly Turn Feedback Into Actionable Insights
              </h1>
              <p className=" text-base md:text-lg">
                Let AI turn feedback into trends and actions—fast
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-5 relative min-h-[auto] md:min-h-[580px]">
              <div className="bg-white rounded-lg p-4 md:p-5 shadow-sm border border-dashed border-gray-300">
                <img src="/assets/img/horn-icon.svg" alt="Professional looking at analytics" />
                <h2 className="text-lg md:text-xl font-semibold text-[#303133] mb-2 md:mb-3">Your Edge</h2>
                <p className=" text-xs md:text-sm leading-relaxed">
                  Our AI enables instant sentiment analysis, trend detection,
                  and automated feedback categorization for quick action.
                </p>
              </div>

              <div className="rounded-lg min-h-[120px] flex justify-center">
                <img src="/assets/img/features-2.png" alt="Your edge" className="w-full h-auto" />
              </div>

              <div className="hidden md:flex rounded-lg min-h-[120px] justify-center">
                <img src="/assets/img/features-3.png" alt="Game Changer Stats" className="w-full h-auto" />
              </div>

              <div className="bg-white rounded-lg p-4 md:p-5 shadow-sm border border-dashed border-gray-300">
                <img src="/assets/img/win-icon.svg" alt="Professional looking at analytics" />
                <h2 className="text-lg md:text-xl font-semibold text-[#303133] mb-2 md:mb-3">Game Changer Stats</h2>
                <ul className="space-y-2">
                  <li className="flex items-start  text-xs md:text-sm">
                    <Check className="text-[#5046e3] font-bold mr-2" />
                    20% faster decision with real-time insights
                  </li>
                  <li className="flex items-start  text-xs md:text-sm">
                    <Check className="text-[#5046e3] font-bold mr-2" />
                    15% boost in customer satisfaction
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="mt-8 flex flex-col md:flex-row items-center gap-8 md:gap-16 p-4 md:p-8">
            <div className="flex justify-center w-full md:w-auto">
              <img
                src="/assets/img/features-4.png"
                alt="Tailor Your Feedback Experience"
                className="w-full md:w-[80%] h-auto rounded-lg"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl md:text-4xl font-bold text-[#303133] mb-6 md:mb-8 leading-tight">
                Tailor Your Feedback Experience
              </h2>

              <ul className="space-y-3 md:space-y-4">
                <li className="flex gap-3  text-sm md:text-base">
                  <CheckCircle2 className="text-[#5046e3] flex-shrink-0" />
                  Design forms that match your brand's look and feel
                </li>
                <li className="flex gap-3  text-sm md:text-base">
                  <CheckCircle2 className="text-[#5046e3] flex-shrink-0" />
                  Choose from ready-made templates or build from scratch
                </li>
                <li className="flex gap-3  text-sm md:text-base">
                  <CheckCircle2 className="text-[#5046e3] flex-shrink-0" />
                  Adjust questions and layouts with a few clicks
                </li>
              </ul>

              <div className="mt-6 md:mt-8">
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-[#303133]">Game Changer?</h3>
                <ul className="space-y-3 md:space-y-4">
                  <li className="flex gap-3  text-sm md:text-base">
                    <Trophy className="text-[#5046e3] flex-shrink-0" />
                    +40% response rates with personalized, relevant surveys
                  </li>
                  <li className="flex gap-3  text-sm md:text-base">
                    <Trophy className="text-[#5046e3] flex-shrink-0" />
                    Collect targeted insights for actionable improvements
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 4 */}
      <div className="w-full">
        <section className="py-8 md:py-16 px-4 md:px-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-[#303133] mb-4 md:mb-6">Turn Data into Action</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 md:mt-16 rounded-lg p-4 md:p-8">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-[#303133] mb-6 md:mb-8">Visualize, Analyze, and Grow with Ease</h2>

              <div className="flex flex-row justify-center items-center gap-8 mt-8 md:mt-16">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 pl-4">Your Edge</h3>
                  <ul className="space-y-3 md:space-y-4">
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      +50% Faster Insights
                    </li>
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      Spot Trends Early
                    </li>
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      Smarter Decisions
                    </li>
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      Share with Ease
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 pl-4">Your Win</h3>
                  <ul className="space-y-3 md:space-y-4">
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      Build Custom Reports
                    </li>
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      Track Growth Over Time
                    </li>
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      Seamlessly Integration
                    </li>
                    <li className="flex items-center gap-2 text-sm md:text-base">
                      <Check className="text-[#5046e3]" />
                      Reduce Churn Rate
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-center md:justify-start items-center">
              <img
                src="/assets/img/features-5.png"
                alt=""
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </section>
      </div>

      {/* AI Section 5 */}
      <section className="flex flex-col md:flex-row gap-8 bg-[#f9f9fc] p-8 md:p-16">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#2c2c38] mb-4 text-center md:text-left">
            AI-Powered Next Steps
          </h2>
          <p className="max-w-[700px] mb-8 md:mb-12 text-base md:text-lg  leading-relaxed text-center md:text-left">
            Our system analyzes feedback, detects trends, and provides
            actionable recommendations—helping you optimize processes, address
            concerns, and improve satisfaction automatically
          </p>

          <div className="flex flex-row md:flex-row flex-wrap justify-start gap-4 md:gap-8">
            <div className="bg-white p-4 md:p-6 rounded-xl w-full md:max-w-[400px] text-center md:text-left shadow-sm">
              <div className="flex items-center justify-center md:justify-start">
                <CircleCheck className="text-[#5046e3] text-lg mb-3 mr-1" />
                <h3 className="text-base md:text-lg font-semibold mb-2">Smart Enhancements</h3>
              </div>
              <p className="text-xs md:text-sm  leading-relaxed">
                Leverage AI-driven insights to identify key improvement areas,
                prioritize actions based on emerging feedback trends, and focus
                on high-impact changes that enhance customer experience and
                drive meaningful business growth
              </p>
            </div>

            <div className="bg-white p-4 md:p-6 rounded-xl w-full md:max-w-[400px] text-center md:text-left shadow-sm">
              <div className="flex items-center justify-center md:justify-start">
                <CircleCheck className="text-[#5046e3] text-lg mb-3 mr-1" />
                <h3 className="text-base md:text-lg font-semibold mb-2">Enhanced Performance</h3>
              </div>
              <p className="text-xs md:text-sm  leading-relaxed">
                Boost team productivity by 20% through AI-driven automation,
                reducing manual efforts and enabling smarter, data-backed
                decision-making.
              </p>
            </div>
          </div>
        </div>
        <img
          src="/assets/img/frame.png"
          alt="AI-Powered Insights"
          className="hidden md:flex  w-full md:w-auto rounded-xl"
        />
      </section>

      {/* Insights Section 6*/}
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 p-4 md:p-8">
        <div className="flex flex-col items-center gap-4 md:gap-8 relative w-full">
          <img
            src="/assets/img/frame-1.png"
            alt="Customer feedback insights"
            className="w-[75%] rounded-lg"
          />
        </div>

        <div className="w-full text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-[#303133] mb-4 md:mb-5">
            Know if feedback is positive,
            <br /> neutral, or negative
          </h2>
          <p className="text-sm md:text-base  mb-6 md:mb-8 leading-relaxed">
            To enhance customer retention, prioritize negative feedback to
            identify and address issues before they lead to churn. Track
            sentiment trends over time to monitor shifts in perception, while
            highlighting strengths through positive feedback to reinforce what's
            working well.
          </p>

          <h3 className="text-lg md:text-xl font-semibold text-[#303133] mb-3 md:mb-4">
            Unlock Better Outcomes with Proactive Insights
          </h3>
          <ul className="list-disc pl-5 text-gray-700 text-sm md:text-base leading-relaxed">
            <li>
              Proactively identifying and resolving customer pain points early
              reduces churn by 25%, fostering retention and long-term
              satisfaction
            </li>
            <li>
              Boost brand perception by 20% with proactive insights, fostering
              trust, enhancing reputation, and strengthening customer loyalty
              through timely, relevant engagement
            </li>
          </ul>
        </div>
      </div>

      {/* section 8 */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-16 text-center">
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#303133] leading-tight">
            Cast, control, troubleshoot. <br /> All in real-time
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuresSec8.map((feature, index) => (
            <div key={index} className="text-left p-4">
              <div className="text-xl md:text-2xl mb-3 md:mb-4 text-[#5046e3]">{feature.icon}</div>
              <h3 className="text-base md:text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-xs md:text-sm  leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
      <Cta />
      </>
  );
};

export default FeatureGrid; 