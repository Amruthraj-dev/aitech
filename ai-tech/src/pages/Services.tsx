import React from 'react';
import { Brain, Code, Cpu, Mic, Database, Bot, Users, Cog } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Custom ML & Deep Learning Development",
      description: "We build bespoke machine learning and deep learning models tailored to your specific business challenges. Our expert team develops neural networks, computer vision systems, and predictive models that deliver measurable ROI and competitive advantages through intelligent automation.",
      benefits: ["Tailored solutions for unique business problems", "Scalable architecture for enterprise deployment", "Advanced neural network implementations", "Performance optimization and model tuning"]
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Generative AI Solutions (LLMs & NLP)",
      description: "Harness the power of large language models and natural language processing to create intelligent content generation, automated writing assistants, and conversational AI systems. We implement GPT-based solutions, text summarization, and language understanding capabilities that transform how you interact with data.",
      benefits: ["Custom LLM implementations and fine-tuning", "Natural language understanding and generation", "Automated content creation and summarization", "Multilingual processing capabilities"]
    },
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "LLM Fine-Tuning & Model Training",
      description: "Optimize large language models for your specific domain and use cases through advanced fine-tuning techniques. We provide comprehensive model training services, including data preparation, hyperparameter optimization, and performance evaluation to ensure your AI models deliver precise, contextually relevant results.",
      benefits: ["Domain-specific model customization", "Performance optimization and evaluation", "Efficient training pipeline development", "Transfer learning implementation"]
    },
    {
      icon: <Mic className="h-8 w-8" />,
      title: "Voice AI (Speech-to-Text & Text-to-Speech)",
      description: "Create seamless voice experiences with our advanced speech processing solutions. We develop custom speech recognition systems, voice synthesis applications, and real-time audio processing capabilities that enable natural human-machine interaction across multiple languages and dialects.",
      benefits: ["High-accuracy speech recognition", "Natural-sounding voice synthesis", "Real-time audio processing", "Multi-language and accent support"]
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Knowledge Augmentation & RAG",
      description: "Implement Retrieval-Augmented Generation systems that combine the power of large language models with your proprietary knowledge base. We build intelligent information retrieval systems that provide accurate, contextual responses while maintaining data security and compliance requirements.",
      benefits: ["Enhanced accuracy with retrieval systems", "Integration with existing knowledge bases", "Secure and compliant data handling", "Context-aware response generation"]
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: "Autonomous AI Agents & Automation",
      description: "Deploy intelligent autonomous agents that can perform complex tasks, make decisions, and interact with systems independently. Our AI agents handle workflow automation, customer service, data analysis, and process optimization while learning and adapting to improve performance over time.",
      benefits: ["Intelligent task automation", "Multi-system integration capabilities", "Adaptive learning and improvement", "24/7 autonomous operation"]
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "AI Strategy & Consulting",
      description: "Navigate your AI transformation journey with strategic guidance from our expert consultants. We assess your current capabilities, identify AI opportunities, develop implementation roadmaps, and provide ongoing support to ensure successful AI adoption that aligns with your business objectives.",
      benefits: ["Comprehensive AI readiness assessment", "Strategic roadmap development", "Risk mitigation and compliance guidance", "Change management and training support"]
    },
    {
      icon: <Cog className="h-8 w-8" />,
      title: "End-to-End Implementation & Support",
      description: "From concept to production, we provide complete AI implementation services including infrastructure setup, model deployment, monitoring systems, and ongoing maintenance. Our MLOps expertise ensures your AI solutions remain reliable, scalable, and continuously optimized for peak performance.",
      benefits: ["Full lifecycle project management", "Production-ready deployment solutions", "Continuous monitoring and optimization", "24/7 technical support and maintenance"]
    }
  ];

  const supportingConcepts = [
    "Advanced Data Analysis & Feature Engineering",
    "Scalable Model Building & Architecture Design",
    "Cloud Integration (AWS, Azure, Google Cloud)",
    "MLOps & Continuous Integration/Deployment",
    "RESTful API Development & Integration",
    "Real-time Monitoring & Performance Optimization",
    "Security & Compliance Implementation",
    "Ongoing Support & Maintenance Services"
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive AI Services
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Our team of AI experts provides end-to-end services – from strategy and development to deployment – ensuring that you can successfully implement AI solutions tailored to your needs and deliver measurable business value.
          </p>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-lg mb-6 ${
                index % 4 === 0 ? 'bg-blue-100 text-blue-600' :
                index % 4 === 1 ? 'bg-purple-100 text-purple-600' :
                index % 4 === 2 ? 'bg-green-100 text-green-600' :
                'bg-orange-100 text-orange-600'
              }`}>
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                <ul className="space-y-2">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Supporting Concepts */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 lg:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Our Technical Excellence
          </h2>
          <p className="text-lg text-gray-600 text-center mb-8 max-w-3xl mx-auto">
            Every AI solution we deliver is built on a foundation of technical expertise and industry best practices, ensuring robust, scalable, and maintainable implementations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {supportingConcepts.map((concept, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-800 font-medium text-sm">{concept}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Benefits */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Clear Business Value
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-2xl font-bold text-blue-600">ROI</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Measurable Returns</h3>
              <p className="text-gray-600">Every AI solution is designed to deliver quantifiable business value and competitive advantages.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-2xl font-bold text-green-600">⚡</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Operational Efficiency</h3>
              <p className="text-gray-600">Streamline processes, reduce manual work, and optimize resource utilization across your organization.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-2xl font-bold text-purple-600">🚀</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation Edge</h3>
              <p className="text-gray-600">Stay ahead of the competition with cutting-edge AI capabilities that transform your business model.</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss how our AI services can transform your business operations and drive measurable results for your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-lg text-white bg-transparent hover:bg-white hover:text-blue-600 transition-all duration-200"
            >
              Schedule Free Consultation
            </a>
            <a
              href="/solutions"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-blue-600 bg-white hover:bg-gray-100 transition-all duration-200"
            >
              Explore Industry Solutions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;