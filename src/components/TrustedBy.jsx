import React from "react";

const TrustedBy = () => {
  const companies = [
    "Google",
    "Microsoft",
    "Slack",
    "Shopify",
    "Airbnb",
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <p className="text-center text-gray-500 font-medium mb-10">
          Trusted by 10,000+ teams worldwide
        </p>

        <div className="flex flex-wrap justify-center gap-10">
          {companies.map((company, index) => (
            <div
              key={index}
              className="text-2xl font-bold text-gray-400 hover:text-gray-700 transition"
            >
              {company}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustedBy;