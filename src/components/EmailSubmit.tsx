import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Star, Mail, Sparkles, X } from "lucide-react";
import { useToast } from "../hooks/use-toast";

interface EmailSubmitProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmailSubmit = ({ isOpen, onClose }: EmailSubmitProps) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }
    }

    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = 'unset';
      }
    };
  }, [isOpen]);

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
      const response = await fetch(
        "https://hook.us2.make.com/txzds8c55fy9ssmp8mb7w8zg45k2yxoe",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit email");
      }

      toast({
        title: "Welcome to the waitlist! 🎉",
        description:
          "You're now in line for lifetime free access. We'll notify you when we launch!",
      });

      setEmail("");
      onClose();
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative bg-white rounded-lg shadow-xl border border-slate-200 p-4 md:p-8 w-[95%] md:w-[60%]  mx-4 overflow-y-auto text-center"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-slate-500" />
        </button>

        <div className="flex flex-col items-center justify-center mb-4 md:mb-8 space-y-2 md:space-y-4">
        <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mb-4 sm:mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080" fill="none" className="w-10 h-10 sm:w-12 sm:h-12">
            <path d="M725.771 730.731L568.058 905.875C528.435 949.877 472.008 975.001 412.819 975.001H258.118C220.856 975.001 201.205 930.823 226.156 903.12L553.583 539.508L677.394 607.439L725.771 730.731Z" fill="#E0E0E0" />
            <path d="M842.254 601.365L725.768 730.726L553.58 539.503L226.144 175.881C201.202 148.178 220.853 104 258.115 104H412.805C471.996 104 528.421 129.124 568.044 173.125L842.254 477.64C873.915 512.794 873.915 566.213 842.254 601.365Z" fill="white" />
          </svg>
        </div> 
          <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            AI Feedback Analyzer
          </h2>
          <div className="flex items-center justify-center gap-2 text-amber-500 mb-6">
            <Sparkles className="w-5 h-5" />
            <span className="text-lg font-medium text-slate-700">
              Coming Soon
            </span>
            <Sparkles className="w-5 h-5" />
          </div>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mb-6 md:mb-8">
            Get instant insights, sentiment analysis, and actionable recommendations from your customer feedback using cutting-edge AI technology.
          </p>
        </div>

        {/* Form + Benefit Section */}
        <section className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 px-2 md:px-4 py-6 md:py-12">
          {/* Left Box */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-4 md:p-6 rounded-xl shadow-md w-full md:w-1/2 max-w-md">
            <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">
              <span className="text-yellow-500 mr-2">
                <Star className="inline-block w-5 h-5" />
              </span>
              Exclusive Early Access
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1 text-left">
              <li>Lifetime free account</li>
              <li>Priority support & features</li>
              <li>Beta access before launch</li>
            </ul>
          </div>

          {/* Right Box */}
          <div className="bg-white p-4 md:p-6 rounded-xl shadow-md w-full md:w-1/2 max-w-md">
            <form onSubmit={handleEmailSubmit} className="space-y-3 md:space-y-4">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <Mail className="mx-3 text-gray-500 w-5 h-5" />
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full py-2 px-3 outline-none border-none focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold py-2 rounded-lg hover:opacity-90 transition"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Secure My Free Lifetime Access"}
              </Button>
              <p className="text-center text-xs text-gray-500">
                No spam, ever. Unsubscribe at any time.
              </p>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EmailSubmit;
