'use client';

import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminFeedbackTable } from '@/components/admin/AdminFeedbackTable';

export default function AdminFeedbackPage() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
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

  const fetchFeedback = async () => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    setLoading(true);
    
    try {
      const res = await fetch(`/api/admin/feedback?status=${filter}&limit=100`, {
        headers: { 'x-admin-secret': session.token },
      });
      
      if (res.ok) {
        const data = await res.json();
        setFeedback(data.feedback || []);
      }
    } catch (err) {
      console.error('Failed to fetch feedback:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchFeedback();
    }
  }, [filter, authenticated]);

  const handleStatusChange = async (id, newStatus) => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      const res = await fetch('/api/admin/feedback', {
        method: 'PATCH',
        headers: { 
          'x-admin-secret': session.token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status: newStatus }),
      });
      
      if (res.ok) {
        setFeedback(prev => 
          prev.map(f => f.id === id ? { ...f, status: newStatus } : f)
        );
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Feedback Management</h1>
          <p className="text-gray-500 mt-1">Review and manage student submissions</p>
        </div>

        <div className="mb-6 flex gap-4">
          {['all', 'Received', 'Under Review', 'Escalated', 'Resolved'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {status === 'all' ? 'All' : status}
            </button>
          ))}
        </div>

        <AdminFeedbackTable 
          feedback={feedback} 
          onStatusChange={handleStatusChange}
          loading={loading}
        />
      </main>
    </div>
  );
}