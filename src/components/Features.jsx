import React from "react";
import {
  FaUsers,
  FaTasks,
  FaChartLine,
  FaCloud,
} from "react-icons/fa";

const features = [
  {
    icon: <FaUsers />,
    title: "Real-Time Collaboration",
    description:
      "Work seamlessly with your team and stay connected in real time.",
  },
  {
    icon: <FaTasks />,
    title: "Task Management",
    description:
      "Organize projects, assign tasks, and track progress effortlessly.",
  },
  {
    icon: <FaChartLine />,
    title: "Analytics Dashboard",
    description:
      "Get valuable insights with powerful analytics and reporting tools.",
  },
  {
    icon: <FaCloud />,
    title: "Secure Cloud Storage",
    description:
      "Store and access your files securely from anywhere, anytime.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-purple-600 font-semibold mb-3">
          Features
        </p>

        <h2 className="text-4xl font-bold text-gray-900">
          Powerful Features for Modern Teams
        </h2>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Everything you need to manage projects, collaborate with
          teammates, and scale productivity.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <div className="text-purple-600 text-4xl mb-5">
              {feature.icon}
            </div>

            <h3 className="text-xl font-semibold mb-3 text-gray-900">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;