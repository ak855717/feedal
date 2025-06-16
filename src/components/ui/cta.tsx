import EmailSubmit from "../../components/EmailSubmit";
import { useState } from "react";

export function Cta() {

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
    <section id="banner-3" className="p-8 sm:pt-10">
      <div className="container mx-auto px-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500">
        <div className="relative overflow-hidden rounded-xl sm:rounded-none bg-cover bg-center bg-fixed bg-[url('./images/bg-03.jpg')]">
          <div className="w-full h-full py-10 px-4 sm:py-12 sm:px-6">
            <div className="text-white text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug font-Jakarta">
                Ready to Improve Your Customer Insights?
              </h2>
              <p className="mt-4 text-base sm:text-lg mb-5">
                Start transforming your customer feedback today with Feedal's AI-powered analysis.
              </p>
              <button
                // href="https://app.feedal.io/auth/register"
                // target="_blank"
                // rel="noopener noreferrer"
                className="inline-block px-5 py-3 bg-black hover:bg-black/90 text-white text-sm sm:text-base rounded-lg font-bold transition-colors duration-200"
                onClick={() => setIsEmailModalOpen(true)}>
                Get Started - It's Free
              </button>
              <p className="mt-3 text-xs sm:text-sm">
                *No Credit Card Required.
              </p>
            </div>
          </div>
        </div>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
    </section>
  );
}
