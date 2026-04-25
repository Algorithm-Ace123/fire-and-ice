import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function ActionBoardPage() {
  const dummyIssues = [
    { id: 'FI-1', issue: "Canteen hygiene concern", status: "Raised", date: "Aug 14" },
    { id: 'FI-2', issue: "Bullying near buses", status: "Under review", date: "Aug 13" },
    { id: 'FI-3', issue: "More sports events", status: "Planned", date: "Aug 12" },
    { id: 'FI-4', issue: "Library opening hours", status: "Resolved", date: "Aug 10" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Raised': return 'default';
      case 'Under review': return 'flagged';
      case 'Planned': return 'progress';
      case 'Resolved': return 'resolved';
      default: return 'default';
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6 text-center">Student Action Board</h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        This is a public status board of student issues. To protect privacy, no sensitive details or names are revealed. This shows that we are actively listening and working on solutions.
      </p>
      
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600">Issue Category / Summary</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Date Raised</th>
                <th className="px-6 py-4 font-semibold text-gray-600 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dummyIssues.map(issue => (
                <tr key={issue.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">{issue.issue}</td>
                  <td className="px-6 py-4 text-gray-500">{issue.date}</td>
                  <td className="px-6 py-4 text-right">
                    <Badge variant={getStatusColor(issue.status)}>{issue.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
