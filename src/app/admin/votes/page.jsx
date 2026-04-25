'use client';

import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminStatsCard } from '@/components/admin/AdminStatsCard';

export default function AdminVotesPage() {
  const [votesData, setVotesData] = useState({
    totalVotes: 0,
    votesByGrade: {},
    recentVotes: [],
    recentVotesCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(true);

  const checkAuth = async () => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) {
      setAuthenticated(false);
      return;
    }
    
    try {
      const session = JSON.parse(stored);
      if (!session.token || session.expiresAt < Date.now()) {
        setAuthenticated(false);
        return;
      }
    } catch (e) {
      setAuthenticated(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const fetchVotes = async () => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    setLoading(true);
    
    try {
      const res = await fetch('/api/admin/votes', {
        headers: { 'x-admin-secret': session.token },
      });
      
      if (res.ok) {
        const data = await res.json();
        setVotesData(data);
      }
    } catch (err) {
      console.error('Failed to fetch votes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchVotes();
    }
  }, [authenticated]);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this vote?')) return;
    
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      const res = await fetch(`/api/admin/votes?id=${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-secret': session.token },
      });
      
      if (res.ok) {
        fetchVotes();
      }
    } catch (err) {
      console.error('Failed to delete vote:', err);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Please <a href="/admin" className="text-orange-500">login</a> first</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Support Votes</h1>
          <p className="text-gray-500 mt-1">View and manage student support pledges</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <AdminStatsCard
            title="Total Supporters"
            value={votesData.totalVotes}
            icon="🗳️"
            color="orange"
          />
          <AdminStatsCard
            title="Last 24 Hours"
            value={votesData.recentVotesCount}
            icon="📈"
            color="green"
          />
          <AdminStatsCard
            title="Grade 9"
            value={votesData.votesByGrade['9'] || 0}
            icon="📅"
            color="blue"
          />
          <AdminStatsCard
            title="Grade 10"
            value={votesData.votesByGrade['10'] || 0}
            icon="📅"
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {Object.entries(votesData.votesByGrade).map(([grade, count]) => (
            <div key={grade} className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-sm font-medium text-gray-500">Grade {grade}</h3>
              <p className="text-3xl font-bold text-gray-900 mt-1">{count}</p>
              <p className="text-sm text-gray-500 mt-1">supporters</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Supporters</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-gray-500">Loading...</td>
                  </tr>
                ) : votesData.recentVotes?.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-gray-500">No supporters yet</td>
                  </tr>
                ) : (
                  votesData.recentVotes?.map(vote => (
                    <tr key={vote.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{vote.name || 'Anonymous'}</td>
                      <td className="px-6 py-4 text-gray-600">{vote.grade || 'N/A'}</td>
                      <td className="px-6 py-4 text-gray-500">{formatDate(vote.created_at)}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDelete(vote.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}