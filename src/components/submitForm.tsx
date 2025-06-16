import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Star, Mail, Sparkles } from "lucide-react";
import { useToast } from "../hooks/use-toast";

const SubmitForm = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const benefits = [
    "Lifetime free account",
    "Priority support & features",
    "Beta access before launch"
  ];

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://hook.us2.make.com/txzds8c55fy9ssmp8mb7w8zg45k2yxoe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit email');
      }

      toast({
        title: "Welcome to the waitlist! 🎉",
        description: "You're now in line for lifetime free access. We'll notify you when we launch!",
      });

      setEmail("");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to join waitlist. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full px-4 sm:w-[70%] sm:max-w-6xl mx-auto py-6 sm:p-8">
      <div className="flex flex-col justify-center items-center mb-6 sm:mb-8 space-y-3 sm:space-y-4">
        <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mb-4 sm:mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080" fill="none" className="w-10 h-10 sm:w-12 sm:h-12">
            <path d="M725.771 730.731L568.058 905.875C528.435 949.877 472.008 975.001 412.819 975.001H258.118C220.856 975.001 201.205 930.823 226.156 903.12L553.583 539.508L677.394 607.439L725.771 730.731Z" fill="#E0E0E0" />
            <path d="M842.254 601.365L725.768 730.726L553.58 539.503L226.144 175.881C201.202 148.178 220.853 104 258.115 104H412.805C471.996 104 528.421 129.124 568.044 173.125L842.254 477.64C873.915 512.794 873.915 566.213 842.254 601.365Z" fill="white" />
          </svg>
        </div> 
        <h2 className="text-2xl sm:text-3xl md:text-4xl text-center font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">AI Feedback Analyzer</h2>
        <div className="flex items-center justify-center gap-2 text-amber-500 mb-4 sm:mb-6">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-base sm:text-lg font-medium text-slate-700">Coming Soon</span>
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <p className="text-base sm:text-lg text-slate-600 text-center leading-relaxed max-w-2xl mb-6 sm:mb-8 px-2">
          Get instant insights, sentiment analysis, and actionable recommendations from your customer feedback using cutting-edge AI technology.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-stretch">
        <div className="flex-1 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 sm:p-8 border border-purple-100">
          <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
            <Star className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 fill-current" />
            <span className="text-lg sm:text-xl font-bold text-slate-800">Exclusive Early Access</span>
          </div>
          <ul className="space-y-3 sm:space-y-4 list-disc list-inside text-slate-700">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-3 text-sm sm:text-base">
                <li className="text-slate-700">{benefit}</li>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1">
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 sm:left-4 top-3 sm:top-4 w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 sm:pl-12 h-12 sm:h-14 text-base sm:text-lg border-slate-200 focus:border-purple-500 focus:ring-purple-500"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 sm:h-14 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold text-base sm:text-lg transition-all duration-200 transform hover:scale-[1.02]"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Joining waitlist...
                </div>
              ) : (
                "Secure My Free Lifetime Access"
              )}
            </Button>
          </form>

          <p className="text-xs sm:text-sm text-slate-500 text-center mt-3 sm:mt-4">
            No spam, ever. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubmitForm;