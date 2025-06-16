import { AppIntegrationSection } from "./sections/AppIntegrationSection/AppIntegrationSection";
import { CompleteSolutionsSection } from "./sections/CompleteSolutionsSection/CompleteSolutionsSection";
import { CustomerUnderstandingSection } from "./sections/CustomerUnderstandingSection/CustomerUnderstandingSection";
import { FeedbackSection } from "./sections/FeedbackSection/FeedbackSection";
import { HeroSection } from "./sections/HeroSection";
import { QnASection } from "./sections/QnASection";
import { SmartSolutionsSection } from "./sections/SmartSolutionsSection";
import { StrategySection } from "./sections/StrategySection";
import { WorkflowAutomationSection } from "./sections/WorkflowAutomationSection";
import { Cta } from "../../components/ui/cta";
import SubmitForm from "../../components/submitForm";
import {type JSX} from "react";

export const MainFrame = (): JSX.Element => {
  // Navigation menu items
 

  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white w-full max-w-[1440px] relative">
        

        {/* Main Content Sections */}
        <main>
          {/* Hero Section */}
          <section>
            <HeroSection />
          </section>

          <SubmitForm />

          {/* Strategy Section */}
          <StrategySection />


          {/* Customer Understanding Section */}
          <section>
            <CustomerUnderstandingSection />
          </section>

          {/* Smart Solutions Section */}
          <section >
            <SmartSolutionsSection />
          </section>

          {/* App Integration Section */}
          <section>
            <AppIntegrationSection />
          </section>

          {/* Complete Solutions Section */}
          <section>
            <CompleteSolutionsSection />
          </section>

          {/* Workflow Automation Section */}
            <WorkflowAutomationSection />

          {/* Q&A Section */}
          <section>
            <QnASection />
          </section>

          {/* Feedback Section */}
            <FeedbackSection />

            <Cta />
        </main>
      </div>
    </div>
  );
};
