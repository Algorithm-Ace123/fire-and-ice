"use client";
import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';

export default function TrackPage() {
  const [caseId, setCaseId] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulating API call
    setTimeout(() => {
      setStatus({ id: caseId, status: 'Under Review', date: new Date().toLocaleDateString() });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-xl">
      <h1 className="text-4xl font-bold mb-6 text-center">Track Your Case</h1>
      <p className="text-center text-gray-600 mb-8">
        Enter your Case ID to check the status of your feedback securely and anonymously.
      </p>

      <Card className="mb-8">
        <form onSubmit={handleTrack} className="flex gap-4">
          <Input 
            type="text" 
            placeholder="e.g. FI-8K29Q" 
            value={caseId}
            onChange={(e) => setCaseId(e.target.value.toUpperCase())}
            required
            className="flex-1"
          />
          <Button type="submit" variant="primary" disabled={loading || !caseId}>
            {loading ? "Checking..." : "Track"}
          </Button>
        </form>
      </Card>

      {status && (
        <Card className="border-t-4 border-t-ice-blue">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider">Case ID</p>
              <h3 className="text-xl font-bold">{status.id}</h3>
            </div>
            <Badge variant="progress">{status.status}</Badge>
          </div>
          <p className="text-gray-600 text-sm">Last updated: {status.date}</p>
          <div className="mt-6 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              Note: For your privacy, the original message and admin notes are not displayed here.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
