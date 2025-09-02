import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Cpu, Mic, Users, Heart, DollarSign, GraduationCap, ShoppingCart, Factory, Car, Zap, TrendingUp } from 'lucide-react';

const Home = () => {
  const coreOfferings = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "Generative AI Development",
      description: "Custom LLM solutions and generative AI applications tailored to your business needs",
      link: "/services"
    },
    {
      icon: <Cpu className="h-8 w-8 text-purple-600" />,
      title: "AI Model Training",
      description: "End-to-end machine learning model development, training, and optimization",
      link: "/services"
    },
    {
      icon: <Mic className="h-8 w-8 text-green-600" />,
      title: "Voice AI Solutions",
      description: "Speech-to-text, text-to-speech, and conversational AI implementations",
      link: "/services"
    },
    {
      icon: <Users className="h-8 w-8 text-orange-600" />,
      title: "AI Consulting",
      description: "Strategic guidance and expertise to implement AI solutions effectively",
      link: "/services"
    }
  ];

  const industries = [
    { icon: <Heart className="h-6 w-6" />, name: "Healthcare", description: "Improving diagnostics and patient care" },
    { icon: <DollarSign className="h-6 w-6" />, name: "Finance", description: "Fraud detection and risk management" },
    { icon: <GraduationCap className="h-6 w-6" />, name: "Education", description: "Personalized learning experiences" },
    { icon: <ShoppingCart className="h-6 w-6" />, name: "Retail", description: "Smart recommendations and inventory" },
    { icon: <Factory className="h-6 w-6" />, name: "Manufacturing", description: "Predictive maintenance and quality control" },
    { icon: <Car className="h-6 w-6" />, name: "Automotive", description: "Autonomous systems and smart logistics" },
    { icon: <Zap className="h-6 w-6" />, name: "Energy", description: "Grid optimization and demand forecasting" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Empowering Businesses with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Next-Gen AI Solutions
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform your business with cutting-edge artificial intelligence. From custom machine learning models to generative AI applications, we deliver intelligent solutions that drive real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 transform hover:scale-105"
              >
                Get a Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-blue-600 text-base font-medium rounded-lg text-blue-600 bg-white hover:bg-blue-50 transition-all duration-200"
              >
                Explore Our Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Offerings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Core Offerings
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive AI solutions designed to transform your business operations and drive innovation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreOfferings.map((offering, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="mb-4">{offering.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{offering.title}</h3>
                <p className="text-gray-600 mb-4">{offering.description}</p>
                <Link
                  to={offering.link}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Learn More
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Delivering specialized AI solutions across diverse sectors, transforming operations and creating value.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-lg mb-4">
                  {industry.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{industry.name}</h3>
                <p className="text-gray-600 text-sm">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-8 w-8 text-green-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Client Success Story</h3>
            </div>
            <p className="text-lg text-gray-700 mb-4">
              "AI Tech Solutions enabled a <span className="font-semibold text-blue-600">30% increase in process efficiency</span> for our healthcare client using our custom AI diagnostic solution, reducing analysis time from hours to minutes while improving accuracy."
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">30%</div>
                <div className="text-gray-600">Efficiency Increase</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">95%</div>
                <div className="text-gray-600">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">80%</div>
                <div className="text-gray-600">Time Reduction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Why Choose AI Tech Solutions?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With deep expertise in machine learning, natural language processing, and computer vision, we bridge the gap between cutting-edge AI research and practical business applications. Our team of AI specialists has successfully delivered innovative solutions across multiple industries, helping organizations unlock the transformative power of artificial intelligence.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gray-900 hover:bg-gray-800 transition-all duration-200"
            >
              Learn More About Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;