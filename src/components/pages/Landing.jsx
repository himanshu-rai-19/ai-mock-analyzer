import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Brain, BarChart3 } from 'lucide-react';
import Navbar from '../Navbar'; // Adjust path if needed
import { fadeInUp, staggerContainer, staggerItem, buttonGlow } from '../../lib/animations';

const features = [
  {
    icon: Brain,
    title: 'AI-MOCK Analyzer',
    description: 'Advanced machine learning algorithms analyze your mock interviews with precision.',
  },
  {
    icon: BarChart3,
    title: 'Detailed Insights',
    description: 'Get comprehensive breakdowns of your performance and areas for improvement.',
  },
  {
    icon: Zap,
    title: 'Real-Time Feedback',
    description: 'Instant feedback on communication and overall interview readiness.',
  },
  {
    icon: Brain,
    title: 'Smart Recommendations',
    description: 'Personalized tips and strategies to help you ace your next interview.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen text-white">
      <Navbar />

      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      <main className="relative z-10 pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="text-center"
        >
          <motion.h1 variants={staggerItem} className="text-6xl font-bold mb-6">
            Analyze Your <span className="text-blue-400"> Mocks </span>
          </motion.h1>

          <motion.p variants={staggerItem} className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Get AI-powered feedback on your mock interviews to land your dream job.
          </motion.p>

          <motion.div variants={staggerItem} className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-lg flex items-center gap-2 transition"
            >
              Get Started <ArrowRight size={20} />
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition"
            >
              Sign In
            </button>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-32">
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}