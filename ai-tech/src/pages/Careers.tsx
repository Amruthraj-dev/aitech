import React from 'react';
import { Users, Lightbulb, TrendingUp, Award, MapPin, Clock, DollarSign, ArrowRight } from 'lucide-react';

const Careers = () => {
  const cultureHighlights = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation-Driven",
      description: "Work on cutting-edge AI projects that push the boundaries of what's possible"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Collaborative Environment",
      description: "Join a team of passionate experts who value diverse perspectives and shared success"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Growth-Oriented",
      description: "Continuous learning opportunities with access to latest research and technologies"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Impactful Work",
      description: "Build solutions that transform industries and make a meaningful difference"
    }
  ];

  const projects = [
    "State-of-the-art Generative AI and Large Language Model development",
    "Advanced Machine Learning systems for healthcare and finance",
    "Real-time Speech and Language Processing technologies",
    "Autonomous AI Agent frameworks and automation platforms",
    "Computer Vision applications for manufacturing and retail",
    "Retrieval-Augmented Generation systems for knowledge management"
  ];

  const openRoles = [
    {
      title: "Senior Machine Learning Engineer",
      location: "Bengaluru, India / Remote",
      type: "Full-time",
      salary: "₹25-35 LPA",
      summary: "Lead the development of advanced ML models and production systems for enterprise clients across healthcare and finance sectors.",
      responsibilities: [
        "Design and implement scalable machine learning pipelines",
        "Optimize model performance and deployment strategies",
        "Collaborate with cross-functional teams on AI solution architecture",
        "Mentor junior engineers and contribute to technical decision-making"
      ],
      requirements: [
        "5+ years of experience in machine learning and deep learning",
        "Expertise in Python, TensorFlow/PyTorch, and cloud platforms",
        "Experience with MLOps, model deployment, and production systems",
        "Strong understanding of computer vision or NLP domains"
      ]
    },
    {
      title: "Generative AI Research Scientist",
      location: "Bengaluru, India / Hybrid",
      type: "Full-time",
      salary: "₹30-45 LPA",
      summary: "Drive cutting-edge research in large language models, fine-tuning methodologies, and generative AI applications.",
      responsibilities: [
        "Conduct research on LLM architectures and fine-tuning techniques",
        "Develop novel approaches for generative AI applications",
        "Publish research findings and represent the company at conferences",
        "Collaborate with engineering teams to implement research breakthroughs"
      ],
      requirements: [
        "Ph.D. in Computer Science, AI, or related field preferred",
        "Deep expertise in transformer architectures and large language models",
        "Strong publication record in top-tier AI/ML conferences",
        "Experience with distributed training and model optimization"
      ]
    },
    {
      title: "AI Solutions Architect",
      location: "Bengaluru, India",
      type: "Full-time",
      salary: "₹28-40 LPA",
      summary: "Design and architect end-to-end AI solutions for enterprise clients, ensuring scalability and business alignment.",
      responsibilities: [
        "Design comprehensive AI solution architectures for complex business problems",
        "Lead technical discussions with clients and stakeholders",
        "Define integration strategies and deployment frameworks",
        "Ensure solution quality, performance, and security standards"
      ],
      requirements: [
        "7+ years of experience in solution architecture or senior engineering roles",
        "Strong background in AI/ML technologies and cloud infrastructure",
        "Excellent communication and client-facing skills",
        "Experience with enterprise software integration and APIs"
      ]
    }
  ];

  const benefits = [
    "Competitive salary and equity participation",
    "Comprehensive health and wellness benefits",
    "Professional development budget for conferences and courses",
    "Flexible work arrangements and remote options",
    "Access to latest AI research tools and computational resources",
    "Mentorship programs and career growth planning"
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Join Our AI Innovation Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Be part of a pioneering team that's shaping the future of artificial intelligence. Work on groundbreaking projects while growing your career in a collaborative, innovation-driven environment.
          </p>
        </div>

        {/* Culture Highlights */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Culture</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience a work environment that fosters innovation, collaboration, and continuous growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureHighlights.map((item, index) => (
              <div key={index} className="text-center p-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg mb-4 ${
                  index % 4 === 0 ? 'bg-blue-100 text-blue-600' :
                  index % 4 === 1 ? 'bg-green-100 text-green-600' :
                  index % 4 === 2 ? 'bg-purple-100 text-purple-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Impactful Projects */}
        <div className="mb-20 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Work on Cutting-Edge Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contribute to innovative AI solutions that are transforming industries and pushing the boundaries of technology.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <span className="text-gray-800 font-medium">{project}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open Positions */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore exciting opportunities to advance your career while working on transformative AI projects.
            </p>
          </div>
          
          <div className="space-y-8">
            {openRoles.map((role, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{role.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {role.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {role.type}
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="h-4 w-4 mr-1" />
                        {role.salary}
                      </div>
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed">{role.summary}</p>
                  </div>
                  <button className="mt-4 lg:mt-0 lg:ml-6 inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Responsibilities:</h4>
                    <ul className="space-y-2">
                      {role.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Requirements:</h4>
                    <ul className="space-y-2">
                      {role.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Growth */}
        <div className="mb-20 bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Career Growth & Development</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We invest in your professional development with comprehensive growth opportunities and learning resources.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Mentorship Programs</h3>
              <p className="text-gray-600">Pair with senior engineers and researchers for personalized career guidance and skill development.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Learning Resources</h3>
              <p className="text-gray-600">Access to cutting-edge research, conferences, online courses, and professional development budget.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Leadership Opportunities</h3>
              <p className="text-gray-600">Lead R&D initiatives, mentor team members, and drive strategic technical decisions.</p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits & Perks</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive benefits package designed to support your well-being and professional growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-800 font-medium">{benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How to Apply */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Shape the Future of AI?</h2>
          <p className="text-xl mb-6 opacity-90 max-w-2xl mx-auto">
            Join our team of innovators and work on projects that are transforming industries worldwide.
          </p>
          <div className="mb-8">
            <p className="text-lg opacity-90 mb-4">
              To apply, send your resume and a brief cover letter to:
            </p>
            <a
              href="mailto:careers@aitechsolutions.com"
              className="text-2xl font-bold hover:underline"
            >
              careers@aitechsolutions.com
            </a>
          </div>
          <div className="bg-white bg-opacity-10 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="font-semibold mb-3">Our Hiring Process:</h3>
            <div className="text-left space-y-2 text-sm opacity-90">
              <p>1. Initial application review and phone screening</p>
              <p>2. Technical interview with our engineering team</p>
              <p>3. Project-based assessment or presentation</p>
              <p>4. Final interview with leadership team</p>
              <p>5. Reference checks and offer discussion</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;