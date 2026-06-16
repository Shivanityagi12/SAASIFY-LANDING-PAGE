import React, { useState } from "react";

const Pricing = () => {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: "Basic",
      monthlyPrice: "$9",
      yearlyPrice: "$90",
      description: "Perfect for individuals and freelancers.",
      features: [
        "5 Projects",
        "Basic Analytics",
        "Email Support",
        "1 Team Member",
      ],
    },
    {
      name: "Pro",
      monthlyPrice: "$29",
      yearlyPrice: "$290",
      description: "Best for growing teams and startups.",
      features: [
        "Unlimited Projects",
        "Advanced Analytics",
        "Priority Support",
        "10 Team Members",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      monthlyPrice: "$99",
      yearlyPrice: "$990",
      description: "For large organizations and businesses.",
      features: [
        "Unlimited Everything",
        "Custom Integrations",
        "24/7 Support",
        "Unlimited Team Members",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-purple-600 font-semibold mb-3">
            Pricing
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Simple & Transparent Pricing
          </h2>

          <p className="text-gray-600 mt-4">
            Choose the plan that fits your needs.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-full shadow-md flex">
            <button
              onClick={() => setYearly(false)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                !yearly
                  ? "bg-purple-600 text-white"
                  : "text-gray-600"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setYearly(true)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                yearly
                  ? "bg-purple-600 text-white"
                  : "text-gray-600"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 ${
                plan.popular
                  ? "border-2 border-purple-600 scale-105"
                  : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              )}

              {/* Save Badge */}
              {yearly && (
                <span className="absolute top-4 right-4 bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full font-semibold">
                  Save 20%
                </span>
              )}

              <h3 className="text-2xl font-bold mb-2">
                {plan.name}
              </h3>

              <p className="text-gray-500 mb-6">
                {plan.description}
              </p>

              <h2 className="text-5xl font-bold mb-6 text-gray-900">
                {yearly
                  ? plan.yearlyPrice
                  : plan.monthlyPrice}

                <span className="text-lg text-gray-500">
                  /{yearly ? "year" : "month"}
                </span>
              </h2>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-gray-600"
                  >
                    <span className="text-green-500 font-bold">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-medium transition ${
                  plan.popular
                    ? "bg-purple-600 text-white hover:bg-purple-700"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Pricing;