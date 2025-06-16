
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

export const FeedbackSection = (): JSX.Element => {
  const faqItems = [
    {
      question: "What is Feedal and how does it work?",
      answer:
        "Feedal is a user feedback and survey tool that helps you collect, analyze, and act on customer insights. Simply create a survey or feedback form, share it via link or embed it in your website or product, and use our analytics dashboard to discover trends, pain points, and opportunities.",
    },
    {
      question: "Do I need technical skills to use Feedal?",
      answer:
        "Not at all. Feedal is designed to be simple and intuitive. You can create surveys, collect responses, and view detailed insights without writing a single line of code. For advanced users, we also offer integration and customization options.",
    },
    {
      question: "What kind of feedback can I collect with Feedal?",
      answer:
        "You can collect product feedback, customer satisfaction scores (like NPS or CSAT), feature requests, bug reports, onboarding impressions, and more. Feedal is flexible enough to support both open-ended and structured feedback.",
    },
    {
      question: "How does Feedal use AI to analyze feedback?",
      answer:
        "Feedal uses AI to automatically categorize and summarize user feedback, identify recurring themes, and highlight sentiment trends. This helps you quickly spot what users love, where they struggle, and what to prioritize—without manually reading through every response.",
    },
    {
      question: "Can Feedal's AI detect sentiment in user responses?",
      answer:
        "Yes. Our AI models can assess the sentiment of each response—positive, neutral, or negative—and display sentiment trends over time. This gives you a quick pulse on how users feel about your product or features.",
    },
    {
      question: "Is my data safe with Feedal?",
      answer:
        "Absolutely. We take data privacy and security seriously. All data is encrypted in transit and at rest, and we follow best practices to ensure your users' feedback remains protected and confidential.",
    },
    {
      question: "Can Feedal integrate with other tools I use?",
      answer:
        "Yes! Feedal supports integrations with popular platforms like Slack, Zapier, Notion, and product management tools. You can automate workflows, route feedback to the right teams, or sync data across your stack.",
    },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto px-4 pb-20 flex flex-col items-center gap-12">
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#303133] leading-tight">
          Questions &amp; Answers
        </h2>
        <p className="mt-4 text-base  max-w-xl mx-auto">
          Boost engagement, reduce support requests, and help visitors make
          informed decisions—right where it matters.
        </p>
      </div>

      <Accordion
        type="single"
        collapsible
        className="w-full max-w-3xl bg-white rounded-lg divide-y divide-[#dcdcdc] shadow-sm"
      >
        {faqItems.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="px-6 py-5 text-left text-lg font-medium text-[#303133] hover:bg-gray-50 transition">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6 text-sm text-gray-600 leading-relaxed">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
