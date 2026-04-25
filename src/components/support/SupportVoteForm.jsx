"use client";
import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function SupportVoteForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSupport = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
    }, 1000);
  };

  if (success) {
    return (
      <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
          ✓
        </div>
        <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
        <p className="text-gray-600">Your support has been counted. Together we can bring real change to our school.</p>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="text-xl font-bold mb-4">Add Your Name (Optional)</h3>
      <form onSubmit={handleSupport} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name / Nickname</label>
          <input 
            type="text" 
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-fire-orange focus:outline-none"
            placeholder="Anonymous by default"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
          <select className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-fire-orange focus:outline-none">
            <option>Select Grade</option>
            <option>9th Grade</option>
            <option>10th Grade</option>
            <option>11th Grade</option>
            <option>12th Grade</option>
          </select>
        </div>
        <p className="text-xs text-gray-500 pb-2">By pledging support, you verify that you are a student and not a bot.</p>
        <Button type="submit" variant="fire" className="w-full" disabled={loading}>
          {loading ? "Pledging..." : "Pledge Support"}
        </Button>
      </form>
    </Card>
  );
}
