import { useState } from "react";
// import ReactPaginate from "react-paginate";
// import { Link } from "react-router-dom";
import { MetaTags } from "../../components/MetaTags";


// Sample data array for news
const newsData = [
  {
    id: 1,
    page: "blog1A",
    type: "news",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    date: "Feb 26, 2025",
    subtitle:
      "The Customer Feedback Handbook: How to Collect, Analyze, and Use Insights to Drive Growth",
    content:
      "Unlock powerful growth with customer feedback! Discover how to collect, analyze, and act on insights to improve products, boost loyalty, and build lasting relationships. Your customers hold the key! ",
    author: {
      name: "Prateek Pundir",
      image: "/ptateek-avatar.png",
    },
  },
  {
    id: 2,
    page: "blog1B",
    type: "news",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    date: "JAN 15, 2025",
    subtitle: "The Effect of AI on Customer Feedback: A New Paradigm for Companies",
    content:
      "AI is changing how companies gather and act on customer feedback. Tools like Feedal use AI to design smarter surveys, analyze emotions and loyalty, and deliver insights instantly. This helps businesses boost response rates, spot problems early, and improve products faster—making feedback more valuable and decision-making more precise.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
  },
];

// Sample data array for feedback
const feedbackData = [
  {
    id: 1,
    page: "blog1",
    image: "/Image [object-cover].png",
    title: "What is the Net Promoter Score (NPS)? How to Create, Calculate & Analyze",
    content:
      "Net Promoter Score (NPS) measures customer loyalty by asking how likely your customers are to recommend your brand. Learn how to calculate, analyze, and act on NPS to drive customer satisfaction and leverage customer sentiment analysis for deeper insights.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "22 Feb 2025",
  },
  {
    id: 2,
    page: "blog2",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "How to Get Customer Satisfaction Survey Insights",
    content:
      "Customer satisfaction surveys help businesses understand how happy customers are with their products and services. Tools like NPS, CSAT, CES, and milestone surveys reveal pain points and opportunities. By asking insightful questions and acting on feedback, companies can enhance experiences, foster loyalty, and expand their customer base.",
    author: {
      name: "Prateek Pundir",
      image: "/ptateek-avatar.png",
    },
    date: "28 Feb 2025",
  },
  {
    id: 3,
    page: "blog3",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "How to Analyze Churn Rate and Improve It",
    content:
      "Understand why customers leave, not just how many. Analyzing churn helps uncover pain points, improve onboarding, and boost satisfaction. Use feedback, trends, and smart data to spot drop-offs and act early. Focus on customer success, adapt strategies, and keep engagement high to reduce churn and build lasting loyalty.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "1 Mar 2025",
  },
  {
    id: 4,
    page: "blog4",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "How AI Can Predict Customer Churn Before It Happens",
    content:
      "Discover how AI can analyze behavior, spot early warning signs, and predict customer churn before it happens—empowering you to take action and boost retention proactively using advanced sentiment analysis tools.",
      author: {
        name: "Prateek Pundir",
        image: "/ptateek-avatar.png",
      },
    date: "5 Mar 2025",
  },
  {
    id: 5,
    page: "blog5",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "How to Understand Customer Behavior and Measure Satisfaction",
    content:
      "Signals from how users interact with your product show what they enjoy, where they face problems, and why they stop using it. These signals hold immense value in building better and more user-friendly experiences. Understanding these behaviors is crucial for measuring client satisfaction and improving overall customer experience measurement.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "8 Mar 2025",
  },
  {
    id: 6,
    page: "blog6",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "Questions to ask your users for an on-site survey",
    content:
      "Unlock valuable insights with these key questions during an on-site survey to enhance your user experience, improve your website, and drive conversions. Ask the right questions to understand and serve your users better!",
      author: {
        name: "Prateek Pundir",
        image: "/ptateek-avatar.png",
      },
    date: "12 Mar 2025",
  },
  {
    id: 7,
    page: "blog7",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "How to Use Customer Surveys to Build a Powerful Brand Identity",
    content:
      "Use strategic surveys to bolster your brand identity! Learn about customer attitudes, tastes, and values, and then leverage this information to improve your brand and create more meaningful, authentic relationships with your audience.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "15 Mar 2025",
  },
  {
    id: 8,
    page: "blog8",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "How to Increase Your Reputation Online to Gain More Users and Customers",
    content:
      "Isn't reputation everything today? Learn how to increase your reputation to gain more audience to your site using surveys.",
      author: {
        name: "Prateek Pundir",
        image: "/ptateek-avatar.png",
      },
    date: "18 Mar 2025",
  },
  {
    id: 9,
    page: "blog9",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "Feedback Gamification: Making Customer Feedback Fun & Engaging",
    content:
      "Make customer feedback a fun and engaging experience with gamification. Increase participation, uncover richer insights, and form stronger bonds—one engaging response at a time.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "22 Mar 2025",
  },
  {
    id: 10,
    page: "blog10",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "Voice and Video Feedback: The Future of Customer Insight",
    content:
      "Unleash customer insight with voice and video feedback—genuine, emotive, and real-time responses that extend beyond text. The future of feedback is human, powerful, and personal.",
      author: {
        name: "Prateek Pundir",
        image: "/ptateek-avatar.png",
      },
    date: "25 Mar 2025",
  },
  {
    id: 11,
    page: "blog11",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "Why Your SaaS Product Needs Surveys (If You Want to Grow Smarter)",
    content:
      "To grow a SaaS product, feedback is as important as creating a new feature. Understand the correct sound of your customers.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "28 Mar 2025",
  },
  {
    id: 12,
    page: "blog12",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "How and When to Send Surveys (Without Driving Your Users Crazy)",
    content:
      "Want better customer feedback without annoying users? Send surveys at the right moments—like after a purchase or feature use. Keep them short, personal, and well-timed via email, in-app, or chat. Respect users' time, and close the loop by acting on feedback. Smart surveys = better experiences and growth.",
      author: {
        name: "Prateek Pundir",
        image: "/ptateek-avatar.png",
      },
    date: "1 Apr 2025",
  },
  {
    id: 13,
    page: "blog13",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "Why Feedback Is Essential for Restaurants (And How It Can Make or Break Your Business)",
    content:
      "Restaurants operate on feedback. Understand your customer feedback regarding your food, experience, customer service, etc., and allow the voice of customers to enable you to expand your business.",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "5 Apr 2025",
  },
  {
    id: 15,
    page: "blog15",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "TWhy 1–5 Rating Surveys Are Still the Best Feedback Tool You're Not Using Right",
    content:
      "1–5 rating surveys are a simple yet powerful way to get quick, honest feedback. Whether it's stars, emojis, or numbers, this format helps you understand how people feel—fast. Learn how to design better questions, choose the right channels, and turn simple ratings into smart business insights.",
      author: {
        name: "Prateek Pundir",
        image: "/ptateek-avatar.png",
      },
    date: "10 Apr 2025",
  },
  {
    id: 16,
    page: "blog16",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "Enhancing User Experience in Fintech: Leveraging Feedback Mechanisms",
    content:
      "Fintech companies can improve user experience by collecting feedback at every stage—from onboarding and loan applications to customer support and new feature rollouts. Listening to users helps fix pain points, boost trust, and reduce churn. Smart use of surveys, AI, and analytics turns feedback into real improvements",
    author: {
      name: "Prashant Sharma",
      image: "/prashant-avatar.png",
    },
    date: "15 Apr 2025",
  },
  {
    id: 17,
    page: "blog17",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    title: "Brand Transparency Isn't Optional Anymore — Here's How Feedal Helps You Deliver It",
    content:
      "Consumers crave honesty — not polished ads. Feedal helps brands earn trust by turning feedback into transparency. From retail to healthcare, Feedal enables two-way dialogue, showcases real stories, and drives change based on what customers actually say. It's not just feedback — it's the foundation of modern brand loyalty",
      author: {
        name: "Prateek Pundir",
        image: "/ptateek-avatar.png",
      },
    date: "20 Apr 2025",
  },
];

// Reusable Card Components
const NewsCard = ({ item }: { item: (typeof newsData)[0] }) => (
  <a href={"/blog/" + item.page} className="group bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
    <div className="relative">
      <img src={item.image} alt={item.subtitle} className="w-full h-44 object-cover" />
    </div>
    <div className="p-6">
      <span className="text-gray-500 text-sm block mb-2">{item.date}</span>
      <h3 className="text-lg font-semibold mb-2">{item.subtitle}</h3>
      <p className="text-gray-600 text-sm">{item.content}</p>
    </div>
  </a>
);

const FeedbackCard = ({ item }: { item: (typeof feedbackData)[0] }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
    <a href={"/blog/" + item.page} className="block">
      <div className="relative">
        <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 min-h-[117px]">{item.title}</h3>
        <p className="text-gray-600 min-h-[180px]">{item.content}</p>
        <div className="mt-4 pt-4 border-t border-gray-200 flex items-center">
          <img
            src={item.author.image}
            alt={item.author.name}
            className="w-10 h-10 rounded-full mr-4"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-gray-900">{item.author.name}</span>
            <span className="text-sm text-gray-500">{item.date}</span>
          </div>
        </div>
      </div>
    </a>
  </div>
);

export function BlogPage() {
  const itemsPerPage = 9;
  const [itemOffset, setItemOffset] = useState(0);

  const endOffset = itemOffset + itemsPerPage;
  const currentFeedbackItems = feedbackData.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(feedbackData.length / itemsPerPage);
  const currentPage = Math.floor(itemOffset / itemsPerPage) + 1;

  const handlePageClick = (event: { selected: number }) => {
    const newOffset = (event.selected * itemsPerPage) % feedbackData.length;
    setItemOffset(newOffset);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-white flex flex-row justify-center w-full">

      {/*<MetaTags*/}
      {/*  title="Feedal Blog – Insights on Feedback, AI & Growth"*/}
      {/*  description="Explore expert tips, product updates, and thought leadership on feedback strategies, AI analytics, and user engagement—all from the team at Feedal."*/}
      {/*/>*/}
      <div className="bg-white w-full max-w-[1440px] relative">
        {/* News Section */}
        <section className={`${currentPage === 1 ? "block" : "hidden"} py-20`}>
          <h1 className="text-4xl font-bold text-center mb-12">Our Newsletter</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mx-4 md:mx-24 mb-12">
            {newsData.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Feedback Section */}
        <section className="py-20">
          <h1 className="text-4xl font-bold text-center mb-12">Feedbacks and Their Roles</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mx-4 md:mx-20 mb-12">
            {currentFeedbackItems.map((item) => (
              <FeedbackCard key={item.id} item={item} />
            ))}
          </div>
          {/*<ReactPaginate*/}
          {/*  breakLabel="..."*/}
          {/*  nextLabel="Next >"*/}
          {/*  onPageChange={handlePageClick}*/}
          {/*  pageRangeDisplayed={5}*/}
          {/*  pageCount={pageCount}*/}
          {/*  previousLabel="< Previous"*/}
          {/*  renderOnZeroPageCount={null}*/}
          {/*  containerClassName="flex justify-center items-center gap-2 my-8"*/}
          {/*  pageClassName=""*/}
          {/*  pageLinkClassName="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100 transition-colors"*/}
          {/*  previousClassName=""*/}
          {/*  previousLinkClassName="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100 transition-colors"*/}
          {/*  nextClassName=""*/}
          {/*  nextLinkClassName="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100 transition-colors"*/}
          {/*  breakClassName=""*/}
          {/*  breakLinkClassName="px-4 py-2 border border-gray-300 rounded"*/}
          {/*  activeClassName=""*/}
          {/*  activeLinkClassName="bg-blue-500 text-white border-blue-500 hover:bg-blue-600"*/}
          {/*/>*/}
        </section>
      </div>
    </div>
  );
}
