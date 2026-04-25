"use client";
import { useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { CaseIdCard } from './CaseIdCard';

export function FeedbackForm() {
  const [loading, setLoading] = useState(false);
  const [caseId, setCaseId] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Simulating API call for now since we don't have Supabase fully seeded yet.
    setTimeout(() => {
      setCaseId("FI-9X2WQ");
      setLoading(false);
    }, 1500);
  };

  if (caseId) {
    return <CaseIdCard caseId={caseId} />;
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <div className="text-red-500 text-sm bg-red-50 p-3 rounded">{error}</div>}
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-fire-orange focus:outline-none">
            <option>General Suggestion</option>
            <option>Bullying Report</option>
            <option>School Facilities</option>
            <option>Academic Issue</option>
            <option>Mental Health Concern</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
          <textarea 
            required
            rows={5}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-fire-orange focus:outline-none"
            placeholder="Please share details..."
          ></textarea>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Urgency</label>
            <select className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-fire-orange focus:outline-none">
              <option>Normal</option>
              <option>High</option>
              <option>Critical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Grade (Optional)</label>
            <input 
              type="text" 
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-fire-orange focus:outline-none"
              placeholder="e.g. 10th"
            />
          </div>
        </div>

        <Button type="submit" variant="fire" className="w-full" disabled={loading}>
          {loading ? "Submitting securely..." : "Submit Anonymously"}
        </Button>
      </form>
    </Card>
  );
}
