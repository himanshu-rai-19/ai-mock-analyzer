import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../Navbar';
import { analyzeMock } from '../../services/api';
import { fadeInUp, staggerContainer } from '../../lib/animations';
import { FileText, Target, AlertCircle, CheckCircle2, XCircle, MinusCircle } from 'lucide-react';

export default function AnalyzeMockPage() {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('intermediate');
  const [formData, setFormData] = useState({
    totalQuestions: 0,
    correct: 0,
    wrong: 0,
    unattempted: 0,
    marks: 0
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: parseInt(value) || 0
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Frontend validation to match backend logic
    const { totalQuestions, correct, wrong, unattempted, marks } = formData;
    
    if (correct + wrong + unattempted !== totalQuestions) {
      setError(`Validation Error: Correct(${correct}) + Wrong(${wrong}) + Unattempted(${unattempted}) must equal Total Questions(${totalQuestions}). Current sum: ${correct + wrong + unattempted}`);
      return;
    }

    setIsLoading(true);

    try {
      // 2. Call the backend with the new fields
      const response = await analyzeMock({
        topic,
        difficulty,
        totalQuestions,
        correct,
        wrong,
        unattempted,
        marks
      });

      // 3. Store result and navigate
      localStorage.setItem('lastAnalysis', JSON.stringify(response.data));
      navigate('/result');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze mock. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-24 pb-20">
      <Navbar />
      <main className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.div variants={staggerContainer} initial="initial" animate="animate">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-white mb-2">Detailed Performance Input</h1>
            <p className="text-gray-300">Enter your mock results for AI-driven diagnosis</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-500/50 text-red-300 flex items-center gap-3">
              <AlertCircle size={20} />
              <span className="text-sm">{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">
            {/* Topic and Difficulty */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Mock Topic</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. UPSC CSAT, JEE Math"
                  className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Difficulty</label>
                <select 
                  value={difficulty} 
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/10 text-white outline-none"
                >
                  <option value="easy">Easy</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="h-px bg-white/10 my-2" />

            {/* Numerical Data Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Target size={16} /> Total Questions
                </label>
                <input type="number" name="totalQuestions" value={formData.totalQuestions} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                   Marks Obtained
                </label>
                <input type="number" name="marks" value={formData.marks} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-green-400 flex items-center gap-2">
                  <CheckCircle2 size={16} /> Correct
                </label>
                <input type="number" name="correct" value={formData.correct} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-red-400 flex items-center gap-2">
                  <XCircle size={16} /> Wrong
                </label>
                <input type="number" name="wrong" value={formData.wrong} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                  <MinusCircle size={16} /> Unattempted
                </label>
                <input type="number" name="unattempted" value={formData.unattempted} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-blue-500/25 hover:shadow-2xl transition-all disabled:opacity-50"
            >
              {isLoading ? 'Running AI Analysis...' : 'Generate Analysis Report'}
            </button>
          </form>
        </motion.div>
      </main>
    </div>
  );
}