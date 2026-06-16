


import React, { useState } from "react";

const faqs = [
  {
    question: "What is SaaSify?",
    answer:
      "SaaSify is a productivity platform that helps teams collaborate, manage projects, and track progress efficiently.",
  },
  {
    question: "Can I try SaaSify for free?",
    answer:
      "Yes, we offer a free trial so you can explore all the features before choosing a plan.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use industry-standard security practices and encrypted cloud storage.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-purple-600 font-semibold mb-3">
            FAQ
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 mt-4">
            Find answers to the most common questions.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => handleToggle(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="font-semibold text-gray-900 text-lg">
                  {faq.question}
                </span>

                <span className="text-2xl font-bold text-purple-600">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Faq;