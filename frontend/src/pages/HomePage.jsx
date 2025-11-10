import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      title: "AI-Powered Cropping",
      description: "Smart detection algorithms identify focal points automatically for perfect crops every time.",
      icon: "🔍"
    },
    {
      title: "Batch Processing",
      description: "Crop hundreds of images simultaneously with our ultra-fast processing engine.",
      icon: "⚡"
    },
    {
      title: "Cross-Platform Sync",
      description: "Seamlessly work across devices with real-time cloud synchronization.",
      icon: "☁️"
    }
  ];

  const testimonials = [
    {
      quote: "This tool saved me 10 hours last week. The AI cropping is mind-blowing!",
      author: "Sarah K., Graphic Designer",
      company: "Creative Studio"
    },
    {
      quote: "Finally found an online cropper that works as promised. Modern interface and lightning fast.",
      author: "Michael T., Photographer",
      company: "Capture Moments"
    },
    {
      quote: "Batch processing alone is worth the price. My workflow has never been this efficient.",
      author: "Jennifer L., Marketing Director",
      company: "TechCorp"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Top 8 Online Image Croppers for Quick Editing in 2025</title>
        <meta name="description" content="Discover the best online image croppers for 2025 with modern technology stack" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-slate-900 text-white">
        {/* Hero Section */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Solve Opportunity 1: Top 8 Online Image Croppers for Quick Editing in 2025 with Modern Tech Stack
              </h1>
              <p className="text-xl md:text-2xl mb-10 text-blue-200 max-w-3xl mx-auto">
                Unlike competitors who struggle with Outdated technology, we deliver Modern Tech Stack
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-white text-purple-900 font-bold py-4 px-8 rounded-lg text-lg hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Start Free Today
                </button>
                <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-white/10 transition-all duration-300">
                  View Demo
                </button>
              </div>
              <p className="mt-8 text-blue-300 font-medium">
                Join 10,000+ professionals who trust our platform
              </p>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="py-16 bg-black/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Modern Features for Professional Results</h2>
              <p className="text-xl text-blue-200 max-w-2xl mx-auto">
                Built with cutting-edge technology to outperform traditional solutions
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-blue-100">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Industry Professionals</h2>
              <p className="text-xl text-blue-200 max-w-2xl mx-auto">
                Hear from users who transformed their workflow
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="bg-white/5 p-8 rounded-xl border border-white/10 transition-all duration-300 hover:bg-white/10"
                >
                  <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                  <p className="text-lg italic mb-6">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-bold">{testimonial.author}</p>
                    <p className="text-blue-200">{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-20 bg-gradient-to-r from-purple-800/30 to-blue-800/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Image Editing?</h2>
            <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
              Join thousands of professionals using our cutting-edge platform today
            </p>
            <button className="bg-white text-purple-900 font-bold py-4 px-12 rounded-lg text-xl hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Start Free Today
            </button>
            <p className="mt-6 text-blue-300">
              No credit card required • 14-day free trial
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;