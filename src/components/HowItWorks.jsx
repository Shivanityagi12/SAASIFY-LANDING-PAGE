import React from "react";
import { FaUserPlus, FaUsers, FaChartLine } from "react-icons/fa";

const steps = [
  {
    icon: <FaUserPlus />,
    title: "Create Workspace",
    description: "Set up your workspace in minutes.",
  },
  {
    icon: <FaUsers />,
    title: "Invite Your Team",
    description: "Collaborate with teammates effortlessly.",
  },
  {
    icon: <FaChartLine />,
    title: "Track Progress",
    description: "Monitor projects and productivity in real time.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-purple-600 font-semibold mb-3">
            How It Works
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Get Started in 3 Simple Steps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md text-center"
            >
              <div className="text-purple-600 text-4xl mb-4 flex justify-center">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {step.title}
              </h3>

              <p className="text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;