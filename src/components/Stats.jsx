import React from "react";

const stats = [
  {
    number: "10K+",
    label: "Active Users",
  },
  {
    number: "500+",
    label: "Companies",
  },
  {
    number: "99.9%",
    label: "Uptime",
  },
  {
    number: "24/7",
    label: "Support",
  },
];

const Stats = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-md"
            >
              <h2 className="text-4xl font-bold text-purple-600 mb-2">
                {stat.number}
              </h2>

              <p className="text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Stats;