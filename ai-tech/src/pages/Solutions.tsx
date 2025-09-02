import React from 'react';
import { Heart, DollarSign, GraduationCap, ShoppingCart, Factory, Car, Zap, Building } from 'lucide-react';

const Solutions = () => {
  const industries = [
    {
      icon: <Heart className="h-8 w-8" />,
      name: "Healthcare",
      description: "Revolutionizing patient care through intelligent diagnostics, treatment optimization, and predictive healthcare analytics.",
      solutions: [
        "Medical image analysis and radiology AI for faster, more accurate diagnoses",
        "Drug discovery acceleration through molecular modeling and compound prediction",
        "Personalized treatment recommendations based on patient history and genetic data",
        "Predictive analytics for patient risk assessment and early intervention",
        "Electronic health record optimization and clinical decision support systems"
      ],
      benefits: "Improve patient outcomes, reduce diagnostic errors, accelerate research, and optimize healthcare delivery"
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      name: "Finance",
      description: "Transforming financial services with intelligent automation, risk management, and personalized customer experiences.",
      solutions: [
        "Real-time fraud detection and prevention using advanced pattern recognition",
        "Automated credit risk assessment and loan underwriting processes",
        "Algorithmic trading systems and market prediction models",
        "Regulatory compliance monitoring and reporting automation",
        "Personalized financial advisory and investment recommendation engines"
      ],
      benefits: "Reduce financial fraud, improve risk assessment accuracy, enhance customer experience, and ensure regulatory compliance"
    },
    {
      icon: <GraduationCap className="h-8 w-8" />,
      name: "Education",
      description: "Enhancing learning experiences through personalized education, intelligent tutoring, and administrative automation.",
      solutions: [
        "Adaptive learning platforms that adjust to individual student progress",
        "Intelligent tutoring systems for personalized academic support",
        "Automated essay grading and feedback generation",
        "Predictive analytics for student performance and dropout prevention",
        "Virtual classroom assistants and administrative workflow automation"
      ],
      benefits: "Improve learning outcomes, increase student engagement, reduce administrative burden, and provide personalized education at scale"
    },
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      name: "Retail & E-commerce",
      description: "Driving sales growth through intelligent recommendations, inventory optimization, and enhanced customer experiences.",
      solutions: [
        "Personalized product recommendation engines based on behavior analysis",
        "Dynamic pricing optimization and demand forecasting models",
        "Intelligent inventory management and supply chain optimization",
        "Customer sentiment analysis and chatbot support systems",
        "Visual search and image recognition for product discovery"
      ],
      benefits: "Increase sales conversion, optimize inventory levels, enhance customer satisfaction, and improve operational efficiency"
    },
    {
      icon: <Factory className="h-8 w-8" />,
      name: "Manufacturing",
      description: "Optimizing production processes through predictive maintenance, quality control, and intelligent automation.",
      solutions: [
        "Predictive maintenance systems to prevent equipment failures",
        "Computer vision-based quality control and defect detection",
        "Production line optimization and workflow automation",
        "Supply chain intelligence and demand planning",
        "Energy consumption optimization and sustainability monitoring"
      ],
      benefits: "Reduce downtime, improve product quality, optimize resource utilization, and increase overall equipment effectiveness"
    },
    {
      icon: <Car className="h-8 w-8" />,
      name: "Automotive",
      description: "Advancing mobility through autonomous systems, smart logistics, and connected vehicle technologies.",
      solutions: [
        "Autonomous driving systems and computer vision for vehicle navigation",
        "Predictive maintenance for fleet management and vehicle diagnostics",
        "Supply chain optimization and parts inventory management",
        "Driver behavior analysis and safety enhancement systems",
        "Connected car platforms and IoT integration"
      ],
      benefits: "Enhance vehicle safety, improve operational efficiency, reduce maintenance costs, and accelerate autonomous technology adoption"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      name: "Energy",
      description: "Transforming energy management through grid optimization, renewable integration, and demand forecasting.",
      solutions: [
        "Smart grid optimization and load balancing systems",
        "Renewable energy forecasting and integration management",
        "Energy consumption prediction and demand response optimization",
        "Predictive maintenance for power generation equipment",
        "Carbon footprint monitoring and sustainability analytics"
      ],
      benefits: "Improve grid reliability, optimize energy distribution, reduce operational costs, and support sustainable energy initiatives"
    },
    {
      icon: <Building className="h-8 w-8" />,
      name: "Real Estate",
      description: "Revolutionizing property management through intelligent valuation, market analysis, and tenant services.",
      solutions: [
        "Automated property valuation models and market trend analysis",
        "Smart building management and energy optimization systems",
        "Tenant screening and risk assessment automation",
        "Predictive maintenance for property management",
        "Virtual property tours and augmented reality visualization"
      ],
      benefits: "Improve property valuation accuracy, optimize building operations, enhance tenant satisfaction, and streamline property management"
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            AI Solutions Across Industries
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We deliver tailored AI solutions across multiple sectors, leveraging the latest advances – from generative AI to deep learning – to solve industry-specific problems and drive measurable business value.
          </p>
        </div>

        {/* Industries */}
        <div className="space-y-16">
          {industries.map((industry, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg mr-4 ${
                  index % 4 === 0 ? 'bg-blue-100 text-blue-600' :
                  index % 4 === 1 ? 'bg-green-100 text-green-600' :
                  index % 4 === 2 ? 'bg-purple-100 text-purple-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  {industry.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{industry.name}</h2>
                  <p className="text-lg text-gray-600">{industry.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Key AI Solutions</h3>
                  <ul className="space-y-3">
                    {industry.solutions.map((solution, solutionIndex) => (
                      <li key={solutionIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Business Value</h3>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
                    <p className="text-gray-700 leading-relaxed">{industry.benefits}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Industry?</h2>
          <p className="text-xl mb-8 opacity-90">
            Discover how our AI solutions can drive efficiency, accuracy, and business value in your specific sector.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-lg text-white bg-transparent hover:bg-white hover:text-blue-600 transition-all duration-200"
            >
              Schedule Consultation
            </a>
            <a
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-blue-600 bg-white hover:bg-gray-100 transition-all duration-200"
            >
              View Our Services
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solutions;