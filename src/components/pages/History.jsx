import React, { useState, useEffect } from 'react';
import { getHistory } from '../../services/api';
import Navbar from '../Navbar';
import { BarChart3, Calendar, Target } from 'lucide-react';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await getHistory();
        // The backend returns the list of mock tests for the logged-in user
        setHistory(response.data);
      } catch (error) {
        console.error("Failed to load history:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 pt-24 pb-20 px-4">
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">Interview History</h1>
        <p className="text-gray-400 mb-8">Track your past performance and AI diagnoses</p>
        
        {loading ? (
          <div className="text-blue-400 animate-pulse">Loading your history...</div>
        ) : history.length > 0 ? (
          // REMOVED (item: any) -> Just use (item)
          history.map((item) => (
            <div key={item._id} className="mb-4 p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row md:items-center gap-4 hover:border-blue-500/50 transition shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                <BarChart3 className="text-blue-400" size={24} />
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">{item.topic || 'General Mock'}</h3>
                <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-400">
                  <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(item.createdAt).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1"><Target size={14}/> {item.totalQuestions} Questions</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${
                    item.riskProfile === 'Over-aggressive' ? 'bg-red-500/20 text-red-400' : 
                    item.riskProfile === 'Over-cautious' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'
                  }`}>
                    {item.riskProfile}
                  </span>
                </div>
              </div>

              <div className="text-right border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
                <div className="text-3xl font-black text-white">{(item.accuracy * 100).toFixed(0)}%</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Accuracy</div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
            <p className="text-gray-400">No attempts found yet. Start an analysis to see your data!</p>
          </div>
        )}
      </div>
    </div>
  );
}