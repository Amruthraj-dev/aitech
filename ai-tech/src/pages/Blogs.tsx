import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Filter } from 'lucide-react';

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Healthcare AI', 'How-to Guides', 'Industry Trends', 'Company News', 'Case Studies', 'Technical Deep Dives'];

  const blogPosts = [
    {
      id: 1,
      title: "The State of AI in Healthcare in 2025",
      excerpt: "Exploring the latest advancements in medical AI, from diagnostic imaging to personalized treatment plans, and their impact on patient outcomes.",
      category: "Healthcare AI",
      author: "Dr. Sarah Chen",
      date: "2025-01-15",
      readTime: "8 min read",
      image: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg",
      tags: ["Healthcare", "AI Trends", "Medical Technology"]
    },
    {
      id: 2,
      title: "Fine-tuning Large Language Models: A Complete Guide",
      excerpt: "Step-by-step guide to customizing LLMs for specific business use cases, including data preparation, training strategies, and evaluation metrics.",
      category: "How-to Guides",
      author: "Alex Rodriguez",
      date: "2025-01-12",
      readTime: "12 min read",
      image: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg",
      tags: ["LLM", "Machine Learning", "Tutorial"]
    },
    {
      id: 3,
      title: "How We Improved Warehouse Efficiency by 20% Using Computer Vision",
      excerpt: "A detailed case study of implementing AI-powered inventory management and automated quality control systems in a manufacturing warehouse.",
      category: "Case Studies",
      author: "Michael Zhang",
      date: "2025-01-10",
      readTime: "6 min read",
      image: "https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg",
      tags: ["Computer Vision", "Manufacturing", "Case Study"]
    },
    {
      id: 4,
      title: "Implementing Retrieval-Augmented Generation (RAG) Systems",
      excerpt: "Technical deep dive into building RAG systems that combine LLMs with knowledge bases for accurate, contextual information retrieval.",
      category: "Technical Deep Dives",
      author: "Elena Petrov",
      date: "2025-01-08",
      readTime: "15 min read",
      image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg",
      tags: ["RAG", "NLP", "Knowledge Systems"]
    },
    {
      id: 5,
      title: "AI Ethics and Responsible Development in 2025",
      excerpt: "Examining the evolving landscape of AI ethics, bias mitigation strategies, and frameworks for responsible AI development.",
      category: "Industry Trends",
      author: "Dr. James Wilson",
      date: "2025-01-05",
      readTime: "10 min read",
      image: "https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg",
      tags: ["AI Ethics", "Responsible AI", "Industry Standards"]
    },
    {
      id: 6,
      title: "AI Tech Solutions Secures $5M Series A Funding",
      excerpt: "Company announcement regarding our recent funding round and plans for expanding our AI research and development capabilities.",
      category: "Company News",
      author: "CEO Team",
      date: "2025-01-03",
      readTime: "4 min read",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      tags: ["Funding", "Growth", "Company Update"]
    },
    {
      id: 7,
      title: "Voice AI Revolution: Beyond Speech Recognition",
      excerpt: "Exploring advanced voice AI applications including emotion detection, speaker identification, and multi-modal conversational interfaces.",
      category: "Industry Trends",
      author: "Lisa Park",
      date: "2025-01-01",
      readTime: "9 min read",
      image: "https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg",
      tags: ["Voice AI", "Speech Processing", "Innovation"]
    },
    {
      id: 8,
      title: "Building Autonomous AI Agents for Business Automation",
      excerpt: "Comprehensive guide to developing AI agents that can perform complex tasks, make decisions, and integrate with existing business systems.",
      category: "How-to Guides",
      author: "David Kumar",
      date: "2024-12-28",
      readTime: "11 min read",
      image: "https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg",
      tags: ["AI Agents", "Automation", "Business Intelligence"]
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            AI Insights & Updates
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay informed with the latest trends, technical guides, case studies, and company updates from the world of artificial intelligence.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 text-gray-600 mr-2" />
            <span className="font-medium text-gray-900">Filter by Category:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{post.author}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">{new Date(post.date).toLocaleDateString()}</span>
                  <span>{post.readTime}</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium group">
                  Read Full Article
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated with AI Insights</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest AI trends, technical guides, and industry insights delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            />
            <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blogs;