import React from 'react';
import { Target, Eye, Users, Award, CheckCircle, ArrowRight, Linkedin, Github } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      name: "Innovation",
      description: "Pushing the boundaries of AI technology to create breakthrough solutions"
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      name: "Integrity",
      description: "Building trust through transparent, ethical, and responsible AI practices"
    },
    {
      icon: <Users className="h-8 w-8" />,
      name: "Collaboration",
      description: "Working closely with clients as partners to achieve shared success"
    },
    {
      icon: <Award className="h-8 w-8" />,
      name: "Excellence",
      description: "Delivering superior quality in every solution we develop and deploy"
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Executive Officer & Co-Founder",
      bio: "Former AI Research Director at Google with 15+ years in machine learning and deep learning. Ph.D. in Computer Science from Stanford. Led breakthrough research in neural networks and published 50+ peer-reviewed papers.",
      expertise: ["Machine Learning", "Neural Networks", "AI Strategy"],
      image: "https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg",
      linkedin: "#",
      github: "#"
    },
    {
      name: "Alex Rodriguez",
      role: "Chief Technology Officer & Co-Founder",
      bio: "Previously Lead AI Engineer at Microsoft Azure. Expert in scalable AI systems and cloud infrastructure. M.S. in Computer Science from MIT. Specialized in MLOps and production AI deployment at scale.",
      expertise: ["Cloud AI", "MLOps", "System Architecture"],
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      linkedin: "#",
      github: "#"
    },
    {
      name: "Dr. Elena Petrov",
      role: "Head of AI Research",
      bio: "Former Principal Scientist at OpenAI with expertise in large language models and generative AI. Ph.D. in Artificial Intelligence from Carnegie Mellon. Pioneer in transformer architectures and fine-tuning methodologies.",
      expertise: ["LLMs", "Generative AI", "NLP"],
      image: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg",
      linkedin: "#",
      github: "#"
    },
    {
      name: "Michael Zhang",
      role: "Senior AI Engineer",
      bio: "Computer vision specialist with experience at Tesla's Autopilot team. Expert in real-time image processing and autonomous systems. M.S. in Electrical Engineering from Berkeley. Focus on industrial AI applications.",
      expertise: ["Computer Vision", "Real-time AI", "Autonomous Systems"],
      image: "https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg",
      linkedin: "#",
      github: "#"
    }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Company Founded",
      description: "AI Tech Solutions established with vision to democratize AI for businesses"
    },
    {
      year: "2021",
      title: "First Major Healthcare Project",
      description: "Deployed medical imaging AI system improving diagnostic accuracy by 35%"
    },
    {
      year: "2022",
      title: "Series A Funding",
      description: "Raised $5M to expand R&D capabilities and team growth"
    },
    {
      year: "2023",
      title: "50+ Successful Deployments",
      description: "Reached milestone of 50 successful AI implementations across industries"
    },
    {
      year: "2024",
      title: "AI Excellence Award",
      description: "Recognized as 'AI Innovation Company of the Year' by TechCrunch"
    },
    {
      year: "2025",
      title: "Global Expansion",
      description: "Opening international offices and launching advanced AI research lab"
    }
  ];

  const expertise = [
    "GPT-4 Fine-tuning & Custom LLM Development",
    "Medical Diagnostics AI & Healthcare Solutions",
    "Text-to-Speech & Voice Recognition Systems",
    "Autonomous Agent Development & Automation",
    "RAG (Retrieval-Augmented Generation) Chatbots",
    "Computer Vision & Real-time Image Processing",
    "Predictive Analytics & Business Intelligence",
    "MLOps & Production AI Deployment"
  ];

  const distinctives = [
    {
      title: "Technical Depth",
      description: "Our team combines academic research excellence with industry experience, ensuring cutting-edge solutions grounded in practical application."
    },
    {
      title: "Tailored Solutions",
      description: "We don't believe in one-size-fits-all. Every AI solution is customized to your specific business needs and industry requirements."
    },
    {
      title: "Ethical AI Focus",
      description: "Committed to responsible AI development with bias mitigation, transparency, and ethical considerations built into every project."
    },
    {
      title: "End-to-End Support",
      description: "From initial consultation to ongoing maintenance, we provide comprehensive support throughout your AI transformation journey."
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Statement */}
        <div className="text-center mb-20">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
            About AI Tech Solutions
          </h1>
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              Bridging the gap between cutting-edge AI research and real-world business needs to create transformative solutions that drive measurable impact.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe artificial intelligence should be accessible, practical, and beneficial for organizations of all sizes. Our mission is to democratize AI technology by delivering custom solutions that solve complex business challenges while maintaining the highest standards of ethics and quality.
            </p>
          </div>
        </div>

        {/* Vision & Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision & Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guided by core principles that shape everything we do, from research and development to client partnerships.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg mb-4 ${
                  index % 4 === 0 ? 'bg-blue-100 text-blue-600' :
                  index % 4 === 1 ? 'bg-green-100 text-green-600' :
                  index % 4 === 2 ? 'bg-purple-100 text-purple-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.name}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Expert Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our leadership combines deep technical expertise with proven industry experience to deliver exceptional AI solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                    <div className="flex space-x-2 mb-3">
                      <a href={member.linkedin} className="text-gray-400 hover:text-blue-600 transition-colors">
                        <Linkedin className="h-5 w-5" />
                      </a>
                      <a href={member.github} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <Github className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{member.bio}</p>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Expertise:</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company Story */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a vision to democratize AI to becoming a trusted partner for organizations worldwide.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-blue-200"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-start">
                  <div className="absolute left-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div className="ml-12">
                    <div className="flex items-center mb-2">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mr-4">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                    </div>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expertise Highlights */}
        <div className="mb-20 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Portfolio & Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our diverse portfolio spans cutting-edge AI technologies and real-world applications across multiple industries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {expertise.map((item, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-800 font-medium text-sm">{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose AI Tech Solutions?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine technical excellence with business acumen to deliver AI solutions that create lasting value.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {distinctives.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Partner with Us?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join us in shaping the future of AI. Whether you're looking to transform your business or join our growing team, we'd love to connect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-lg text-white bg-transparent hover:bg-white hover:text-blue-600 transition-all duration-200"
            >
              Start a Conversation
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="/careers"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-blue-600 bg-white hover:bg-gray-100 transition-all duration-200"
            >
              Join Our Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;