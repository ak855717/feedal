import { useState } from "react";
import EmailSubmit from "../../../components/EmailSubmit";

export function PlanCompare() {
  const [billingFrequency, setBillingFrequency] = useState<"monthly" | "annually">("annually");

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const planData = [
    {
      name: "BASIC",
      moneySign: false,
      monthlyPrice: "free",
      annualPrice: "free",
      buttonText: "Get Started",
      featured: false,
      discount: null,
    },
    {
      name: "STARTER",
      moneySign: "$",
      monthlyPrice: 15,
      annualPrice: 150,
      period: "/month",
      buttonText: "Get Started",
      featured: false,
      discount: "Save 15%",
    },
    {
      name: "PREMIUM",
      moneySign: "$",
      monthlyPrice: 49,
      annualPrice: 490,
      period: "/month",
      buttonText: "Get Started",
      featured: true,
      discount: "Save 15%",
    },
    {
      name: "ENTERPRISE",
      buttonText: "Contact Sales",
      featured: false,
    },
  ];

  const plan1 = planData.map((plan) => ({
    ...plan,
    price: billingFrequency === "monthly" ? plan.monthlyPrice : plan.annualPrice,
    period: `/month${billingFrequency === "annually" ? ", billed annually" : ""}`,
  }));

  // const plans = [
  //   {
  //     seats: "Up to 3",
  //     objects: "Up to 3",
  //     credits: "200",
  //     emailSync: "1 account per user",
  //     emailSharing: "Individual metadata",
  //     sends: "500 sends per month",
  //     bulkSend: "10 sends at a time",
  //     watermark: false,
  //     report: "3 reports",
  //     insightReport: true,
  //     saleReport: false,
  //     activityReport: false,
  //     emailReport: false,
  //     AccessPermissions: "Fully visible",
  //     invoice: false,
  //     SAML: false,
  //     help: true,
  //     emailSupport: true,
  //     prioritySupport: false,
  //     assistance: false,
  //   },
  //   {
  //     seats: "Unlimited",
  //     objects: "Up to 8",
  //     credits: "2000",
  //     emailSync: "2 account per user",
  //     emailSharing: "Individual attachments",
  //     sends: "1000 sends per month",
  //     bulkSend: "20 sends at a time",
  //     watermark: true,
  //     report: "20 reports",
  //     insightReport: true,
  //     saleReport: true,
  //     activityReport: true,
  //     emailReport: false,
  //     AccessPermissions: "Private",
  //     invoice: true,
  //     SAML: false,
  //     help: true,
  //     emailSupport: true,
  //     prioritySupport: false,
  //     assistance: "chat with us",
  //   },
  //   {
  //     seats: "Unlimited",
  //     objects: "Up to 12",
  //     credits: "4000",
  //     emailSync: "4 account per user",
  //     emailSharing: "Specific contacts",
  //     sends: "Unlimited",
  //     bulkSend: "50 sends at a time",
  //     watermark: true,
  //     report: "100 reports",
  //     insightReport: true,
  //     saleReport: true,
  //     activityReport: true,
  //     emailReport: true,
  //     AccessPermissions: "Advanced",
  //     invoice: true,
  //     SAML: true,
  //     help: true,
  //     emailSupport: true,
  //     prioritySupport: true,
  //     assistance: "chat with us",
  //   },
  //   {
  //     seats: "Unlimited",
  //     objects: "Unlimited",
  //     credits: "5000+",
  //     emailSync: "10+ account per user",
  //     emailSharing: "Specific contacts",
  //     sends: "Unlimited",
  //     bulkSend: "100 sends at a time",
  //     watermark: true,
  //     report: "Unlimited",
  //     insightReport: true,
  //     saleReport: true,
  //     activityReport: true,
  //     emailReport: true,
  //     AccessPermissions: "Advanced",
  //     invoice: true,
  //     SAML: true,
  //     help: true,
  //     emailSupport: true,
  //     prioritySupport: true,
  //     assistance: "chat with us",
  //   },
  // ];

  // const featureTitles = [
  //   {
  //     section: "Workspace",
  //     features: ["Number of seats", "Number of objects"],
  //   },
  //   { section: "Automations", features: ["Number of credits"] },
  //   {
  //     section: "Email and Calendar",
  //     features: [
  //       "Email and calendar sync",
  //       "Email sharing",
  //       "Email sends amount",
  //       "Bulk email sending",
  //       "Remove email watermark",
  //     ],
  //   },
  //   {
  //     section: "Reports",
  //     features: [
  //       "Number of reports",
  //       "Insight Reports",
  //       "Sales Reports",
  //       "Activity Reports",
  //       "Email Reports",
  //     ],
  //   },
  //   {
  //     section: "Data Model",
  //     features: ["Access permissions"],
  //   },
  //   {
  //     section: "Admin",
  //     features: ["Payment invoice", "SAML(SSO)"],
  //   },
  //   {
  //     section: "Support",
  //     features: [
  //       "Help center",
  //       "Chat and email support",
  //       "Priority support",
  //       "Migration assistance",
  //     ],
  //   },
  // ];

  return (
    <>
      <div className="text-center my-12">
        <h1 className="text-6xl font-bold">Compare Plans</h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="mb-8">
            <p className="text-lg font-medium text-center mb-3">Billing Frequency</p>
            <div className="flex justify-center">
              <div className="inline-flex bg-gray-100 rounded-lg p-1">
                <button
                  class={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                    billingFrequency === "monthly"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setBillingFrequency("monthly")}
                >
                  Billed Monthly
                </button>
                <button
                  class={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                    billingFrequency === "annually"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setBillingFrequency("annually")}
                >
                  Billed Annually
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plan1.map((plan) => (
              <div
                key={plan.name}
                class={`rounded-xl p-6 flex flex-col ${
                  plan.featured
                    ? "bg-blue-600 text-white border-2 border-blue-600"
                    : "border-2 border-gray-300 hover:border-gray-400 transition-colors"
                }`}
              >
                <h2 className="text-xl font-bold mb-4">{plan.name}</h2>
                <div className="flex items-baseline mb-1">
                  {plan.moneySign && (
                    <span className="text-lg font-medium">{plan.moneySign}</span>
                  )}
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.discount && (
                    <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {plan.discount}
                    </span>
                  )}
                </div>
                <p class={`text-sm mb-6 ${plan.featured ? "text-white/80" : "text-gray-600"}`}>
                  {plan.name !== "BASIC" && plan.name !== "ENTERPRISE" ? plan.period : ""}
                </p>
                <button
                  class={`mt-auto py-2 px-4 rounded-lg font-medium transition-colors ${
                    plan.featured
                      ? "bg-white text-blue-600 hover:bg-gray-100"
                      : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  }`}
                  onClick={() => setIsEmailModalOpen(true)}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* <div className="overflow-x-auto px-5 py-0 mb-12 text-center">
        <table className="min-w-full text-left border border-gray-300">
          <thead>
            <tr>
              <th className="border px-4 py-2 bg-white"></th>
              {plans.map((_, i) => (
                <th
                  key={i}
                  className="border px-10 py-2 bg-gray-100 font-medium text-center"
                >
                  Plan {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {featureTitles.map((section, i) => (
              <React.Fragment key={i}>
                <tr>
                  <td
                    colSpan={plans.length + 1}
                    className="text-lg font-semibold px-5 py-3 text-left"
                  >
                    {section.section}
                  </td>
                </tr>
                {section.features.map((feature, fi) => (
                  <tr key={fi}>
                    <td className="border px-10 py-2.5 font-medium">
                      {feature}
                    </td>
                    {plans.map((plan, pi) => {
                      const value = (() => {
                        switch (feature) {
                          case "Number of seats":
                            return plan.seats;
                          case "Number of objects":
                            return plan.objects;
                          case "Number of credits":
                            return plan.credits;
                          case "Email and calendar sync":
                            return plan.emailSync;
                          case "Email sharing":
                            return plan.emailSharing;
                          case "Email sends amount":
                            return plan.sends;
                          case "Bulk email sending":
                            return plan.bulkSend;
                          case "Remove email watermark":
                            return plan.watermark ? "✓" : "✕";
                          case "Number of reports":
                            return plan.report;
                          case "Insight Reports":
                            return plan.insightReport ? "✓" : "✕";
                          case "Sales Reports":
                            return plan.saleReport ? "✓" : "✕";
                          case "Activity Reports":
                            return plan.activityReport ? "✓" : "✕";
                          case "Email Reports":
                            return plan.emailReport ? "✓" : "✕";
                          case "Access permissions":
                            return plan.AccessPermissions;
                          case "Payment invoice":
                            return plan.invoice ? "✓" : "✕";
                          case "SAML(SSO)":
                            return plan.SAML ? "✓" : "✕";
                          case "Help center":
                            return plan.help ? "✓" : "✕";
                          case "Chat and email support":
                            return plan.emailSupport ? "✓" : "✕";
                          case "Priority support":
                            return plan.prioritySupport ? "✓" : "✕";
                          case "Migration assistance":
                            return plan.assistance ? plan.assistance : "✕";
                          default:
                            return "";
                        }
                      })();

                      return (
                        <td
                          key={pi}
                          className="border px-4 py-5 text-center"
                        >
                          {value}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div> */}
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />

      {/* <FAQ /> */}
    </>
  );
}
