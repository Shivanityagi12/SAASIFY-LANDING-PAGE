import React from "react";

const CTA = () => {
  return (
    <section id= "cta" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="bg-linear-to-r from-purple-600 to-indigo-600 rounded-3xl p-12 text-center text-white">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Workflow?
          </h2>

          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of teams using SaaSify to collaborate better,
            manage projects efficiently, and achieve their goals faster.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Get Started Free
            </button>

            <button className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition">
              Schedule Demo
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;