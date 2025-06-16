import React, { useState } from "react";
import { ArrowDown } from "lucide-react";

interface FaqItem {
  question: string;
  answare: string;
}

const faqData: FaqItem[] = [
  {
    question: " Is there a free trial available?",
    answare:
      "Yes! Every new user gets a 14-day free trial of the Premium plan with full access to all premium features—no credit card required. After the trial, your account will automatically switch to the Free plan unless you choose to upgrade",
  },
  {
    question: "Can I upgrade or cancel my plan anytime?",
    answare:
      " Absolutely. You can upgrade or cancel your subscription at any time directly from your account settings. There are no long-term commitments or hidden fees",
  },
  {
    question:
      "Do you offer discounts on your plans?",
    answare:
      " Yes, we offer up to 50% discounts for startups, students, non-profits, and annual subscriptions. Get in touch with our team to see if you're eligible for a discount",
  },
  {
    question: "What happens if I go over my plan's monthly response limit?",
    answare:
      " If you exceed your plan's response limit, we'll notify you and pause new submissions until the next billing cycle or upgrade. You'll still retain access to all previously collected data",
  },
  {
    question: "What's the difference between the paid plans?",
    answare:
      " Our paid plans unlock more responses per month, advanced analytics, team collaboration, and premium integrations. The premium plan is great for growing teams, while the Enterprise plan includes everything larger organizations need, like custom AI reports, priority support, and API access",
  },
  {
    question: "What payment options does Feedal offer?",
    answare:
      "To subscribe to any of Feedal's plans, you can make a secure payment using debit or credit cards, or, for larger transactions, request a wire transfer. All payments are processed securely through our trusted payment partners, and your billing details are encrypted to ensure your safety. If you have specific invoicing or procurement requirements, our support team is happy to help.",
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleVisibility = (index: number) => {
    console.log(`Toggling visibility for index: ${index}`);
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col w-full items-center mt-10 select-none">
      <div className="max-w-3xl p-10 text-black rounded">
        <p className="font-bold text-5xl text-center mb-8">Frequently asked questions</p>
        {faqData.map((item, index) => (
          <div className="flex flex-col gap-2 py-2 px-4" key={index}>
            <div
              className="flex justify-between items-center cursor-pointer text-lg"
              onClick={() => toggleVisibility(index)}
            >
              <p className="font-semibold cursor-default">{item.question}</p>
              <span
                className={`transition-transform duration-250 ease-in-out ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              >
                <ArrowDown />
              </span>
            </div>
            <div
              className={`overflow-hidden transition-all duration-250 ease-in-out border-b border-gray-300 ${
                openIndex === index ? "max-h-[300px]" : "max-h-0"
              }`}
            >
              <p className="font-light text-base py-3 pr-10">{item.answare}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ; 