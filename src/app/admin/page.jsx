'use client';

import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminStatsCard } from '@/components/admin/AdminStatsCard';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalFeedback: 0,
    urgentCases: 0,
    resolvedCases: 0,
    totalVotes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [adminSecret, setAdminSecret] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');

  const checkAuth = async () => {
    const stored = localStorage.getItem('admin_session');
    if (stored) {
      try {
        const session = JSON.parse(stored);
        if (session.token && session.expiresAt > Date.now()) {
          setAuthenticated(true);
          return;
        }
      } catch (e) {
        // Invalid session
      }
    }
    setAuthenticated(false);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('/api/admin/feedback', {
        headers: { 'x-admin-secret': adminSecret },
      });
      
      if (res.ok) {
        const session = { 
          token: adminSecret, 
          expiresAt: Date.now() + 24 * 60 * 60 * 1000 
        };
        localStorage.setItem('admin_session', JSON.stringify(session));
        setAuthenticated(true);
        fetchStats();
      } else {
        setError('Invalid admin secret');
      }
    } catch (err) {
      setError('Authentication failed');
    }
  };

  const fetchStats = async () => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      const [feedbackRes, votesRes] = await Promise.all([
        fetch('/api/admin/feedback?limit=1000', {
          headers: { 'x-admin-secret': session.token },
        }),
        fetch('/api/admin/votes', {
          headers: { 'x-admin-secret': session.token },
        }),
      ]);

      if (feedbackRes.ok) {
        const feedbackData = await feedbackRes.json();
        const urgent = feedbackData.feedback?.filter(f => f.safety_risk || f.urgency === 'High').length || 0;
        const resolved = feedbackData.feedback?.filter(f => f.status === 'Resolved').length || 0;
        
        setStats(prev => ({
          ...prev,
          totalFeedback: feedbackData.total || 0,
          urgentCases: urgent,
          resolvedCases: resolved,
        }));
      }

      if (votesRes.ok) {
        const votesData = await votesRes.json();
        setStats(prev => ({
          ...prev,
          totalVotes: votesData.totalVotes || 0,
        }));
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchStats();
    }
  }, [authenticated]);

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-linear-to-r from-orange-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔥❄️</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Fire & Ice</h1>
            <p className="text-gray-500 mt-1">Admin Login</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Secret
              </label>
              <input
                type="password"
                value={adminSecret}
                onChange={(e) => setAdminSecret(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Enter your admin secret"
              />
            </div>
            
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-linear-to-r from-orange-500 to-red-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              Access Dashboard
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-6">
            Contact the campaign administrator for access
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome to the Fire & Ice Admin Panel</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <AdminStatsCard
            title="Total Feedback"
            value={stats.totalFeedback}
            icon="💬"
            color="blue"
          />
          <AdminStatsCard
            title="Urgent Cases"
            value={stats.urgentCases}
            icon="🚨"
            color="red"
          />
          <AdminStatsCard
            title="Resolved Cases"
            value={stats.resolvedCases}
            icon="✅"
            color="green"
          />
          <AdminStatsCard
            title="Support Votes"
            value={stats.totalVotes}
            icon="🗳️"
            color="orange"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <a href="/admin/feedback" className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-2xl">💬</span>
                <p className="font-medium text-gray-900 mt-2">View Feedback</p>
                <p className="text-sm text-gray-500">Review student submissions</p>
              </a>
              <a href="/admin/announcements" className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                <span className="text-2xl">📢</span>
                <p className="font-medium text-gray-900 mt-2">Post Announcement</p>
                <p className="text-sm text-gray-500">Create campaign updates</p>
              </a>
              <a href="/admin/votes" className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                <span className="text-2xl">🗳️</span>
                <p className="font-medium text-gray-900 mt-2">View Votes</p>
                <p className="text-sm text-gray-500">See support pledges</p>
              </a>
              <a href="/admin/progress" className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                <span className="text-2xl">📊</span>
                <p className="font-medium text-gray-900 mt-2">Update Progress</p>
                <p className="text-sm text-gray-500">Track campaign tasks</p>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Database Connection</span>
                <span className="flex items-center gap-2 text-green-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Connected
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">AI Moderation</span>
                <span className="flex items-center gap-2 text-green-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Rate Limiting</span>
                <span className="flex items-center gap-2 text-green-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Enabled
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}