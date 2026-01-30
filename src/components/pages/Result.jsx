import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import Navbar from '../Navbar';
import { fadeInUp, staggerContainer } from '../../lib/animations';
import { Brain, Target, Zap, ArrowRight, Activity, Award, AlertTriangle } from 'lucide-react';

export default function ResultPage() {
  const navigate = useNavigate();
  const [mockData, setMockData] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('lastAnalysis');
    if (data) {
      setMockData(JSON.parse(data));
    } else {
      navigate('/analyze');
    }
  }, [navigate]);

  if (!mockData) return null;

  // Data for the distribution chart
  const pieData = [
    { name: 'Correct', value: mockData.correct, color: '#22c55e' },
    { name: 'Wrong', value: mockData.wrong, color: '#ef4444' },
    { name: 'Unattempted', value: mockData.unattempted, color: '#64748b' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white pt-24 pb-20 px-4">
      <Navbar />
      <main className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <motion.div variants={fadeInUp} initial="initial" animate="animate" className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Analysis Report
          </h1>
          <p className="text-gray-400 text-lg">
            {mockData.topic} • {new Date(mockData.createdAt).toLocaleDateString()}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Core Stats */}
          <div className="space-y-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10"><Award size={80} /></div>
              <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Accuracy Score</h3>
              <div className="text-6xl font-black text-white mb-2">
                {(mockData.accuracy * 100).toFixed(0)}%
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${mockData.accuracy * 100}%` }} 
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                />
              </div>
            </motion.div>

            <motion.div className="p-6 rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-white/10">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <Activity size={20} className="text-blue-400" /> Behavioral Profile
              </h3>
              <div className={`text-xl font-bold ${
                mockData.riskProfile === 'Balanced' ? 'text-green-400' : 'text-yellow-400'
              }`}>
                {mockData.riskProfile}
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Based on your attempt rate of {(mockData.attemptRate * 100).toFixed(0)}%.
              </p>
            </motion.div>
          </div>

          {/* Middle/Right Column: AI Insights & Visuals */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* AI Diagnosis Card */}
            <motion.div variants={fadeInUp} className="p-8 rounded-3xl bg-white/5 border border-white/10 relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-500/20 rounded-2xl"><Brain className="text-purple-400" /></div>
                <h2 className="text-2xl font-bold">AI Performance Diagnosis</h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed italic border-l-4 border-purple-500 pl-6">
                "{mockData.diagnosis}"
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Pie Chart */}
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10 h-[300px]">
                <h3 className="text-sm font-bold text-gray-500 mb-4 uppercase">Attempt Breakdown</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value">
                      {pieData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Actionable Advice */}
              <div className="bg-blue-600/10 p-8 rounded-3xl border border-blue-500/30">
                <div className="flex items-center gap-2 text-blue-400 mb-4">
                  <Zap size={20} fill="currentColor" />
                  <span className="font-bold uppercase tracking-tighter">Strategic Advice</span>
                </div>
                <p className="text-white text-xl font-medium leading-snug">
                  {mockData.advice}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-12 justify-center">
          <button 
            onClick={() => navigate('/analyze')} 
            className="px-10 py-4 rounded-2xl bg-white text-black font-bold hover:scale-105 transition-transform flex items-center gap-2"
          >
            Start New Analysis <ArrowRight size={20} />
          </button>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-10 py-4 rounded-2xl bg-white/10 border border-white/20 font-bold hover:bg-white/20 transition-all"
          >
            View History
          </button>
        </div>
      </main>
    </div>
  );
}