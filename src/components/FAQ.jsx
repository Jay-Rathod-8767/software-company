import React, { useState } from "react";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer: "Basic websites take around 1–2 weeks. More complex projects like e-commerce or admin dashboards can take 3–5 weeks depending on requirements.",
  },
  {
    question: "Do you provide support after project delivery?",
    answer: "Yes, we offer 1–6 months of free support based on the package. You can also extend support with a maintenance plan.",
  },
  {
    question: "Will my website be mobile responsive?",
    answer: "Absolutely. All our websites are fully responsive and tested on different devices and screen sizes.",
  },
  {
    question: "What technologies do you use?",
    answer: "We work with React, Next.js, Node.js, MongoDB, Firebase, Tailwind CSS, and other modern tools to build scalable and fast websites.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white py-16 px-6 md:px-20 lg:px-32 text-gray-800" id="FAQ">
      <h2 className="text-4xl font-bold mb-10 text-center">
        Frequently <span className="text-amber-500">Asked Questions</span>
      </h2>

      <div className="space-y-6 max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b pb-4">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center text-left text-lg font-medium"
            >
              {faq.question}
              <span className="text-2xl text-amber-500">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>
            {openIndex === index && (
              <p className="mt-3 text-gray-600 text-base">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
