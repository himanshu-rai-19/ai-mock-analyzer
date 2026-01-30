'use client';

import React, { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Navbar from '../Navbar';
import { getAccuracyChart, getAttemptChart } from "../../services/api";
import { Target, Award, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const [accuracyData, setAccuracyData] = useState([]);
  const [attemptData, setAttemptData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accRes, attRes] = await Promise.all([
          getAccuracyChart(),
          getAttemptChart()
        ]);
        setAccuracyData(accRes.data);
        setAttemptData(attRes.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) return <div className="text-white text-center pt-20">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-24 pb-20">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl font-bold text-white mb-8">Performance Dashboard</h1>
        
        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-white mb-6">Accuracy Trend (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={accuracyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a' }} />
                <Area type="monotone" dataKey="accuracy" fill="#3b82f6" stroke="#3b82f6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-white mb-6">Attempt Rate (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attemptData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a' }} />
                <Bar dataKey="attempts" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}