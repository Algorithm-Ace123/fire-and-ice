'use client';

import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [authenticated, setAuthenticated] = useState(true);
  const [formData, setFormData] = useState({ title: '', content: '', category: 'General', status: 'Published' });
  const [editingId, setEditingId] = useState(null);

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

  const fetchAnnouncements = async () => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    setLoading(true);
    
    try {
      const res = await fetch('/api/admin/announcements', {
        headers: { 'x-admin-secret': session.token },
      });
      
      if (res.ok) {
        const data = await res.json();
        setAnnouncements(data.announcements || []);
      }
    } catch (err) {
      console.error('Failed to fetch announcements:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchAnnouncements();
    }
  }, [authenticated]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      if (editingId) {
        const res = await fetch('/api/admin/announcements', {
          method: 'PATCH',
          headers: { 
            'x-admin-secret': session.token,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ...formData, id: editingId }),
        });
        
        if (res.ok) {
          fetchAnnouncements();
          resetForm();
        }
      } else {
        const res = await fetch('/api/admin/announcements', {
          method: 'POST',
          headers: { 
            'x-admin-secret': session.token,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
        
        if (res.ok) {
          fetchAnnouncements();
          resetForm();
        }
      }
    } catch (err) {
      console.error('Failed to save announcement:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this announcement?')) return;
    
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      const res = await fetch(`/api/admin/announcements?id=${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-secret': session.token },
      });
      
      if (res.ok) {
        setAnnouncements(prev => prev.filter(a => a.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete announcement:', err);
    }
  };

  const handleEdit = (announcement) => {
    setFormData({
      title: announcement.title,
      content: announcement.content,
      category: announcement.category,
      status: announcement.status,
    });
    setEditingId(announcement.id);
    setShowForm(true);
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    const newStatus = currentStatus === 'Published' ? 'Draft' : 'Published';
    
    try {
      const res = await fetch('/api/admin/announcements', {
        method: 'PATCH',
        headers: { 
          'x-admin-secret': session.token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status: newStatus }),
      });
      
      if (res.ok) {
        setAnnouncements(prev => 
          prev.map(a => a.id === id ? { ...a, status: newStatus } : a)
        );
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', category: 'General', status: 'Published' });
    setEditingId(null);
    setShowForm(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', day: 'numeric', year: 'numeric' 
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
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
            <p className="text-gray-500 mt-1">Create and manage campaign updates</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            + New Announcement
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {editingId ? 'Edit Announcement' : 'New Announcement'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
                  >
                    <option>General</option>
                    <option>Campaign Update</option>
                    <option>Student Issue</option>
                    <option>Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
                  >
                    <option>Published</option>
                    <option>Draft</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  {editingId ? 'Update' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : announcements.length === 0 ? (
            <p className="text-gray-500">No announcements yet</p>
          ) : (
            announcements.map(announcement => (
              <div key={announcement.id} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{announcement.title}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        announcement.status === 'Published' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {announcement.status}
                      </span>
                      <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                        {announcement.category}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{announcement.content}</p>
                    <p className="text-sm text-gray-400">{formatDate(announcement.created_at)}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleToggleStatus(announcement.id, announcement.status)}
                      className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                    >
                      {announcement.status === 'Published' ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      onClick={() => handleEdit(announcement)}
                      className="px-3 py-1 text-sm text-orange-600 hover:text-orange-800"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(announcement.id)}
                      className="px-3 py-1 text-sm text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}