import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're passionate about bringing you the best products with exceptional service.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl shadow-xl p-10 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Founded with a vision to revolutionize online shopping, we started our journey in 2020. 
            What began as a small startup has now grown into a trusted platform serving thousands of 
            customers nationwide.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our commitment to quality, customer satisfaction, and innovation drives everything we do. 
            We carefully curate each product to ensure it meets our high standards, and we're constantly 
            working to improve your shopping experience.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-8 shadow-lg">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg leading-relaxed">
              To provide customers with high-quality products at competitive prices while delivering 
              an exceptional shopping experience that exceeds expectations.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-3xl p-8 shadow-lg">
            <div className="text-5xl mb-4">👁️</div>
            <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
            <p className="text-lg leading-relaxed">
              To become the most trusted and preferred online shopping destination, known for our 
              reliability, product quality, and customer-first approach.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-3xl shadow-xl p-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 hover:bg-gray-50 rounded-xl transition">
              <div className="text-4xl mb-3">✨</div>
              <h4 className="font-bold text-gray-800 mb-2">Excellence</h4>
              <p className="text-gray-600 text-sm">
                We strive for excellence in everything we do
              </p>
            </div>

            <div className="text-center p-6 hover:bg-gray-50 rounded-xl transition">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="font-bold text-gray-800 mb-2">Trust</h4>
              <p className="text-gray-600 text-sm">
                Building lasting relationships through integrity
              </p>
            </div>

            <div className="text-center p-6 hover:bg-gray-50 rounded-xl transition">
              <div className="text-4xl mb-3">🚀</div>
              <h4 className="font-bold text-gray-800 mb-2">Innovation</h4>
              <p className="text-gray-600 text-sm">
                Constantly improving and adapting
              </p>
            </div>

            <div className="text-center p-6 hover:bg-gray-50 rounded-xl transition">
              <div className="text-4xl mb-3">❤️</div>
              <h4 className="font-bold text-gray-800 mb-2">Care</h4>
              <p className="text-gray-600 text-sm">
                Putting customers first, always
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;