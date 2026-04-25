import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import Link from 'next/link';

export function CaseIdCard({ caseId }) {
  return (
    <Card className="text-center bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
        ✓
      </div>
      <h3 className="text-2xl font-bold mb-2">Feedback Received</h3>
      <p className="text-gray-600 mb-6">
        Thank you for speaking up. Please save your Case ID to track the status of your feedback anonymously.
      </p>
      <div className="bg-white px-6 py-4 rounded-lg border border-gray-200 inline-block mb-6">
        <span className="text-sm text-gray-500 uppercase tracking-widest block mb-1">Your Case ID</span>
        <span className="text-3xl font-mono font-bold text-dark-navy">{caseId}</span>
      </div>
      <div>
        <Link href={`/track?id=${caseId}`}>
          <Button variant="primary">Track Status Now</Button>
        </Link>
      </div>
    </Card>
  );
}
