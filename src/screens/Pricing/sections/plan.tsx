import { pricingData } from "./data";
import { type ChangeEvent, useCallback, useEffect, useState } from "react";
import EmailSubmit from "../../../components/EmailSubmit";

export function Plan() {
  const _planData = pricingData;
  const [period, setPeriod] = useState<"monthly" | "annual">("annual");
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  const currencySymbol = {
    usd: "$",
  };

  const getDefaultCurrency = useCallback(() => {
    return "usd";
  }, []);

  useEffect(() => {
    // Default currency is always USD now
  }, [getDefaultCurrency]);

  function check(e: ChangeEvent<HTMLInputElement>) {
    setIsAnnual(e.target.checked);
    setPeriod(e.target.checked ? "annual" : "monthly");
  }

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const pricingPlans = [
    {
      id: "basic",
      title: "BASIC",
      price: "Free",
      description: "For professionals getting started with smaller projects.",
      buttonText: "Get started - it's free",
      buttonClass: "bg-[#5046e3] text-white hover:bg-blue-700",
      footnote: "*No Credit Card Required",
      features: [
        { text: "2 Survey Forms", disabled: false },
        { text: "Survey Questions storage", disabled: false },
        { text: "Limited Responses", disabled: false },
        { text: "Basic Analytics (7 days) - backup", disabled: false },
        { text: "On scroll or Exit Intent trackers", disabled: false },
        { text: "24/5 Chat & Email Support", disabled: false },
        { text: "Predefined Templates", disabled: false },
        { text: "No Ads", disabled: false },
      ],
      showPrice: false,
      premium: false,
      periodPremium: false,
      footnotePremium: false,
    },
    {
      id: "starter",
      title: "STARTER",
      price: _planData.starter[period]["usd"],
      description: "For StartUp and Small Enterprises growing rapidly",
      buttonText: "Start now",
      buttonClass: "bg-[#5046e3] text-white hover:bg-blue-700",
      features: [
        { text: "All Basic Features and:", disabled: true },
        { text: "5 Survey Forms", disabled: false },
        { text: "Unlimited Questions", disabled: false },
        { text: "Increased Response Limit", disabled: false },
        { text: "Basic Analytics", disabled: false },
        { text: "Pop-up Survey", disabled: false },
        { text: "Multiple Download Formats", disabled: false },
        { text: "Webhooks Integration", disabled: false },
        { text: "Custom Design Templates", disabled: false },
      ],
      showPrice: true,
      discounts: { monthly: "$30", annual: "$15" },
      premium: false,
      periodPremium: false,
      descriptionPremium: false,
      footnotePremium: false,
    },
    {
      id: "premium",
      title: "PREMIUM",
      price: _planData.premium[period]["usd"],
      description: "For expanding companies that prioritize performance.",
      buttonText: "Start 14-day trial",
      buttonClass: "bg-white text-[#5046e3] hover:bg-blue-800 hover:text-white",
      features: [
        { text: "All Starter Features and:", disabled: true },
        { text: "20 Survey Forms", disabled: false },
        { text: "Unlimited Response", disabled: false },
        { text: "Advance Analytics", disabled: false },
        { text: "AI-Generated Reports", disabled: false },
        { text: "Event-based Embedded Code", disabled: false },
        { text: "White-labeled Forms", disabled: false },
        { text: "Form Design Customization", disabled: false },
      ],
      showPrice: true,
      discounts: { monthly: "$99", annual: "$49" },
      premium: true,
      periodPremium: true,
      descriptionPremium: true,
      footnotePremium: true,
    },
    {
      id: "enterprise",
      title: "ENTERPRISE",
      price: "",
      description: "For growing teams that need more services and flexibility.",
      buttonText: "Upgrade your plan",
      buttonClass: "bg-[#5046e3] text-white hover:bg-blue-700",
      features: [
        { text: "Unlimited Form Creation", disabled: false },
        { text: "Dynamic APIs", disabled: false },
        { text: "Feature on Request", disabled: false },
        { text: "Dedicated Relationship Manager", disabled: false },
        { text: "Data Security Compliance", disabled: false },
      ],
      showPrice: false,
      premium: false,
      periodPremium: false,
      descriptionPremium: false,
      footnotePremium: false,
      customPriceText: "Let's connect for Pricing",
    },
  ];

  return (
    <section className="py-16 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-5">Simple, Flexible Pricing</h2>
          <div className="flex justify-center items-center gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <span className="text-xl text-gray-700">Billed months</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={isAnnual}
                  onChange={check}
                  className="sr-only"
                />
                <div className={`w-14 h-7 rounded-full transition-colors duration-300 ${isAnnual ? 'bg-[#5046e3]' : 'bg-gray-300'
                  }`}>
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-1 left-1 transition-transform duration-300 ${isAnnual ? 'transform translate-x-7' : ''
                    }`}></div>
                </div>
              </div>
              <span className="text-xl text-gray-700">Billed yearly</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-xl shadow-lg flex flex-col justify-between min-h-[600px] p-6 border-2 ${plan.premium ? 'bg-[#5046e3] text-white border-[#5046e3]' : 'bg-white border-gray-200'
                }`}
            >
              <div>
                <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
                <p className={`mb-5 ${plan.descriptionPremium ? 'text-white' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                {plan.showPrice ? (
                  <div className="relative">
                    <p className="text-4xl font-bold mb-5">
                      {currencySymbol["usd"]}
                      {plan.price}
                      <span className={`text-sm font-normal ml-1 ${plan.periodPremium ? 'text-white' : 'text-gray-500'
                        }`}>
                        / {period === "monthly" ? "monthly" : "monthly (billed annually)"}
                      </span>
                    </p>
                    {plan.discounts && plan.discounts[period] && (
                      <span className="absolute -top-2 left-18 text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full line-through">
                        {plan.discounts[period]}
                      </span>
                    )}
                  </div>
                ) : plan.customPriceText ? (
                  <a href="/connect" className="w-full bg-[#5046e3] hover:bg-gray-800 text-white font-bold mt-4 py-3 px-6 rounded-lg transition-colors">
                    Contact Us
                  </a>
                ) : (
                  <p className="text-4xl font-bold mb-2">{plan.price}</p>
                )}
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f, i) => (
                    <li
                      key={i}
                      className={`${f.disabled ? ' font-bold' : ''
                        }`}
                    >
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 text-center">
                <button
                  className={`block w-full py-3 px-6 rounded-lg font-bold transition-colors ${plan.buttonClass}`}
                  onClick={() => setIsEmailModalOpen(true)}
                >
                  {plan.buttonText}
                </button>
                {plan.footnote && (
                  <p className={`mt-2 text-sm ${plan.footnotePremium ? 'text-white' : 'text-gray-600'
                    }`}>
                    {plan.footnote}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
    </section>
  );
}
