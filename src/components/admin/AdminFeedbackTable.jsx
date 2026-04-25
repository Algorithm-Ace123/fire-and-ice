'use client';

import { useState } from 'react';

const statusColors = {
  Received: 'bg-gray-100 text-gray-700',
  'Under Review': 'bg-yellow-100 text-yellow-700',
  Escalated: 'bg-red-100 text-red-700',
  Resolved: 'bg-green-100 text-green-700',
};

const categoryColors = {
  Bullying: 'bg-red-50 text-red-700 border-red-200',
  'Academic Concern': 'bg-blue-50 text-blue-700 border-blue-200',
  'School Facility': 'bg-yellow-50 text-yellow-700 border-yellow-200',
  Suggestion: 'bg-purple-50 text-purple-700 border-purple-200',
  'Mental Health': 'bg-pink-50 text-pink-700 border-pink-200',
  'Teacher Concern': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Other: 'bg-gray-50 text-gray-700 border-gray-200',
};

export function AdminFeedbackTable({ feedback, onStatusChange, loading }) {
  const [selectedItem, setSelectedItem] = useState(null);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Case ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Message
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Flags
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : feedback?.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                  No feedback submissions yet
                </td>
              </tr>
            ) : (
              feedback?.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-sm font-medium text-gray-900">
                      {item.case_id}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${categoryColors[item.category] || categoryColors.Other}`}>
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <p className="text-sm text-gray-600 truncate">
                      {item.cleaned_message || item.message || 'No message'}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={item.status}
                      onChange={(e) => onStatusChange?.(item.id, e.target.value)}
                      className={`text-sm rounded-lg px-3 py-1.5 border ${statusColors[item.status] || statusColors.Received} focus:ring-2 focus:ring-offset-1 focus:ring-orange-500`}
                    >
                      <option value="Received">Received</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Escalated">Escalated</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-1">
                      {item.is_toxic && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                          Toxic
                        </span>
                      )}
                      {item.is_flagged && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-700">
                          Flagged
                        </span>
                      )}
                      {item.safety_risk && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                          Safety
                        </span>
                      )}
                      {!item.is_toxic && !item.is_flagged && !item.safety_risk && (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(item.created_at)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                      className="text-orange-600 hover:text-orange-800 text-sm font-medium"
                    >
                      {selectedItem === item.id ? 'Hide' : 'View'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Expanded Detail View */}
      {selectedItem && (
        <div className="border-t border-gray-200 bg-gray-50 p-6">
          {feedback?.filter(f => f.id === selectedItem).map(item => (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Original Message</h4>
                <p className="text-sm text-gray-600 bg-white p-4 rounded-lg border">
                  {item.message || 'No original message'}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">AI Analysis</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Urgency:</span> {item.urgency || 'N/A'}</p>
                  <p><span className="font-medium">Grade:</span> {item.grade || 'Not specified'}</p>
                  <p><span className="font-medium">Toxicity:</span> {item.is_toxic ? 'Yes' : 'No'}</p>
                  <p><span className="font-medium">Safety Risk:</span> {item.safety_risk ? 'Yes' : 'No'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}