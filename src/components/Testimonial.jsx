
import React from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "Google",
    review:
      "SaaSify transformed our workflow. Our team productivity increased dramatically.",
  },
  {
    name: "Michael Brown",
    role: "Founder",
    company: "StartupX",
    review:
      "The collaboration tools are fantastic. Everything feels seamless.",
  },
  {
    name: "Emily Davis",
    role: "Marketing Lead",
    company: "HubSpot",
    review:
      "Beautiful UI, powerful features, and excellent support.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-purple-600 font-semibold mb-3">
            Testimonials
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            Loved by Teams Worldwide
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover why thousands of teams trust SaaSify to
            streamline collaboration and boost productivity.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              {/* Stars */}
              <div className="text-yellow-400 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              {/* Review */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                "{item.review}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center font-bold text-white">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    {item.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>

                  <p className="text-sm text-purple-600 font-medium">
                    {item.company}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;