import { Card, CardContent } from "../../../../components/ui/card";

const benefitCards = [
  {
    icon: "mission 1",
    text: "Boosts Customer Retention",
    variant: "#ffffff",
    img: "/assets/img/mission 1.png",
  },
  {
    icon: "Feedback review",
    text: "Increases Customer Satisfaction",
    variant: "#fcfcfc",
    img: "/assets/img/feedback-review (1) 1.png",
  },
  {
    icon: "Person arrow down to",
    text: "Reduce Customer Churn",
    variant: "#fcfcfc",
    img: "/assets/img/person-arrow-down-to-line 1.png",
  },
  {
    icon: "Magic wand",
    text: "Enhances Customer Experience",
    variant: "#ffffff",
    img: "/assets/img/magic-wand 1.png",
  },
];

export const CustomerUnderstandingSection = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center lg:items-start gap-10 w-full px-4 sm:px-6 lg:pt-16 max-w-[1234px] mx-auto">
      {/* Illustration */}
      <div className="relative w-full max-w-[627px] h-[400px] sm:h-[400px] md:h-[535px] bg-white overflow-hidden rounded-lg flex items-center justify-center">
        <img
          className="w-auto h-auto max-w-[80%] max-h-[80%] object-contain sm:max-w-none sm:max-h-none sm:absolute sm:h-[406px] sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
          alt="Customer understanding illustration"
          src="/assets/img/Understand%20Customer.svg"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col w-full max-w-[575px] items-start gap-10">
        {/* Header */}
        <div className="flex flex-col items-start gap-4 w-full">
          <div className="inline-flex items-center gap-1.5">
            <img className="w-6 h-6 object-cover" alt="Heart icon" src="/assets/img/Heart%20In%20Heart.K01.2k%201.png" />
            <span className="font-semibold text-[#303133] text-xl">RAISE TRUST</span>
          </div>

          <div className="relative w-full">
            {/* Background highlight */}
            <div className="absolute w-[90%] h-[65px] top-[58px] left-0 rounded-[72px] bg-gradient-to-r from-transparent to-[#f2f2f2]" />

            <h2 className="relative text-3xl sm:text-4xl md:text-5xl font-bold text-[#303133] tracking-tight leading-tight z-10">
              Understanding Your Customers
            </h2>

            <p className="relative text-sm sm:text-base  leading-6 mt-4 z-10">
              Customer feedback is a powerful tool that drives growth,
              enhances experience, and ensures long-term success.
            </p>
          </div>
        </div>

        {/* Benefit Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {benefitCards.map((card, index) => (
            <Card
              key={`benefit-card-${index}`}
              className="w-full border border-[#f2f2f2] rounded-lg p-0"
              style={{ backgroundColor: card.variant }}
            >
              <CardContent className="flex flex-col items-start justify-center gap-4 p-6">
                <img className="w-6 h-6" alt={card.icon} src={card.img} />
                <p className=" text-sm sm:text-base leading-6">
                  {card.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
