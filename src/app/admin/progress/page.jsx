'use client';

import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

const statusOptions = [
  { value: 'planned', label: 'Planned', color: 'bg-gray-100 text-gray-700' },
  { value: 'in-progress', label: 'In Progress', color: 'bg-blue-100 text-blue-700' },
  { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-700' },
];

export default function AdminProgressPage() {
  const [tasks, setTasks] = useState([]);
   const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [authenticated, setAuthenticated] = useState(true);
  const [formData, setFormData] = useState({ title: '', status: 'planned', percentage: 0 });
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

  const fetchTasks = async () => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    setLoading(true);
    
    try {
      const res = await fetch('/api/admin/progress', {
        headers: { 'x-admin-secret': session.token },
      });
      
      if (res.ok) {
        const data = await res.json();
        setTasks(data.tasks || []);
      }
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchTasks();
    }
  }, [authenticated]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      if (editingId) {
        const res = await fetch('/api/admin/progress', {
          method: 'PATCH',
          headers: { 
            'x-admin-secret': session.token,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ...formData, id: editingId }),
        });
        
        if (res.ok) {
          fetchTasks();
          resetForm();
        }
      } else {
        const res = await fetch('/api/admin/progress', {
          method: 'POST',
          headers: { 
            'x-admin-secret': session.token,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
        
        if (res.ok) {
          fetchTasks();
          resetForm();
        }
      }
    } catch (err) {
      console.error('Failed to save task:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      const res = await fetch(`/api/admin/progress?id=${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-secret': session.token },
      });
      
      if (res.ok) {
        setTasks(prev => prev.filter(t => t.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      status: task.status,
      percentage: task.percentage,
    });
    setEditingId(task.id);
    setShowForm(true);
  };

  const handleStatusChange = async (id, newStatus) => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      const res = await fetch('/api/admin/progress', {
        method: 'PATCH',
        headers: { 
          'x-admin-secret': session.token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, status: newStatus }),
      });
      
      if (res.ok) {
        setTasks(prev => 
          prev.map(t => t.id === id ? { ...t, status: newStatus } : t)
        );
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handlePercentageChange = async (id, newPercentage) => {
    const stored = localStorage.getItem('admin_session');
    if (!stored) return;
    
    const session = JSON.parse(stored);
    
    try {
      const res = await fetch('/api/admin/progress', {
        method: 'PATCH',
        headers: { 
          'x-admin-secret': session.token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, percentage: parseInt(newPercentage) }),
      });
      
      if (res.ok) {
        setTasks(prev => 
          prev.map(t => t.id === id ? { ...t, percentage: parseInt(newPercentage) } : t)
        );
      }
    } catch (err) {
      console.error('Failed to update percentage:', err);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', status: 'planned', percentage: 0 });
    setEditingId(null);
    setShowForm(false);
  };

  const getStatusColor = (status) => {
    return statusOptions.find(s => s.value === status)?.color || 'bg-gray-100 text-gray-700';
  };

  const getOverallProgress = () => {
    if (tasks.length === 0) return 0;
    const total = tasks.reduce((sum, t) => sum + (t.percentage || 0), 0);
    return Math.round(total / tasks.length);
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
            <h1 className="text-3xl font-bold text-gray-900">Progress Tracker</h1>
            <p className="text-gray-500 mt-1">Track campaign development tasks</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            + Add Task
          </button>
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Overall Progress</h2>
            <span className="text-2xl font-bold text-orange-500">{getOverallProgress()}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-linear-to-br from-orange-500 to-cyan-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${getOverallProgress()}%` }}
            ></div>
          </div>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {editingId ? 'Edit Task' : 'New Task'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Percentage</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.percentage}
                    onChange={(e) => setFormData(prev => ({ ...prev, percentage: parseInt(e.target.value) || 0 }))}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  {editingId ? 'Update' : 'Add Task'}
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
          ) : tasks.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <p className="text-gray-500 mb-4">No tasks yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="text-orange-500 hover:text-orange-600 font-medium"
              >
                Add your first task
              </button>
            </div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(task.status)}`}>
                        {statusOptions.find(s => s.value === task.status)?.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 max-w-xs">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${task.percentage || 0}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-600">{task.percentage || 0}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 ml-4">
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      className="text-sm rounded-lg px-3 py-1.5 border border-gray-300"
                    >
                      {statusOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={task.percentage || 0}
                      onChange={(e) => handlePercentageChange(task.id, e.target.value)}
                      className="w-16 text-center text-sm rounded-lg px-2 py-1.5 border border-gray-300"
                    />
                    <button
                      onClick={() => handleEdit(task)}
                      className="text-orange-600 hover:text-orange-800 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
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