import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../Navbar';
import { fadeInUp, staggerContainer, hoverScale } from '../../lib/animations';
import { FileText, BarChart3, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'User';

  const actionCards = [
    {
      icon: FileText,
      title: 'Analyze New Mock',
      description: 'Submit a new mock interview for AI-powered analysis and feedback.',
      action: () => navigate('/analyze'),
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: BarChart3,
      title: 'View Dashboard',
      description: 'Check your performance metrics and track your progress over time.',
      action: () => navigate('/dashboard'),
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <Navbar />
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="mb-16">
          <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl font-bold text-white mb-3">
            Welcome back, <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{userName}</span>!
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-gray-300">
            Ready to improve your interview skills? Let's get started.
          </motion.p>
        </motion.div>

        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {actionCards.map((card, index) => (
            <motion.button key={index} variants={fadeInUp} {...hoverScale} onClick={card.action} className="relative group overflow-hidden rounded-3xl p-8 text-left">
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-20 group-hover:opacity-40 transition duration-500`} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                  <card.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-gray-300 mb-6">{card.description}</p>
                <div className="flex items-center gap-2 text-blue-300 group-hover:gap-4 transition-all">
                  <span className="font-semibold">Get Started</span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition" />
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </main>
    </div>
  );
}