import React from "react";

const Hero = () => {
  return (
    
      <section className="min-h-screen flex items-center">
      <div className=" max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
         
        
        {/* Left Content */}
        <div>
          <p className="text-purple-600 font-semibold mb-4">
            🚀 Empower Your Workflow
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Build. Collaborate.
            <br />
            Scale Faster.
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            SaaSify helps teams streamline projects, improve collaboration,
            and achieve goals with powerful productivity tools.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Get Started
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Content */}
      <div className="bg-white rounded-3xl shadow-2xl p-6">
  {/* Header */}
  <div className="flex justify-between items-center mb-6">
    <h3 className="font-bold text-lg">Analytics Dashboard</h3>
    <span className="text-green-500 font-semibold">
      +12.5%
    </span>
  </div>

  {/* Revenue Card */}
  <div className="bg-purple-600 text-white p-4 rounded-xl mb-4">
    <p className="text-sm">Total Revenue</p>
    <h2 className="text-3xl font-bold">$24,580</h2>
  </div>

  {/* Stats */}
  <div className="grid grid-cols-2 gap-4 mb-4">
    <div className="bg-gray-100 p-4 rounded-xl">
      <p className="text-gray-500 text-sm">Users</p>
      <h3 className="font-bold text-xl">12.4K</h3>
    </div>

    <div className="bg-gray-100 p-4 rounded-xl">
      <p className="text-gray-500 text-sm">Projects</p>
      <h3 className="font-bold text-xl">856</h3>
    </div>
  </div>

  



  


<div className="grid md:grid-cols-2 gap-6 mt-6">

  {/* Chart */}
  <div className="bg-gray-100 p-4 rounded-xl">
    <h4 className="font-semibold mb-4">
      Monthly Growth
    </h4>

    <div className="flex items-end gap-2 h-32">
      <div className="w-6 bg-purple-300 h-16 rounded"></div>
      <div className="w-6 bg-purple-400 h-24 rounded"></div>
      <div className="w-6 bg-purple-500 h-20 rounded"></div>
      <div className="w-6 bg-purple-600 h-28 rounded"></div>
      <div className="w-6 bg-purple-700 h-32 rounded"></div>
    </div>
  </div>

  {/* Recent Activity */}
  <div className="bg-gray-50 p-4 rounded-xl">
    <h4 className="font-semibold mb-4">
      Recent Activity
    </h4>

    <div className="space-y-3 text-sm text-gray-600">
      <p>✅ Sarah completed a task</p>
      <p>📈 Revenue increased by 12%</p>
      <p>🎉 New member joined team</p>
      <p>📅 Team meeting scheduled</p>
    </div>
  </div>

</div>

</div>

      </div>
    </section>
  );
};

export default Hero;