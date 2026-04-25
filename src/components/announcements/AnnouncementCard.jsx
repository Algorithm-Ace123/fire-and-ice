import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function AnnouncementCard({ title, date, category, content, status }) {
  return (
    <Card className="mb-6 border-l-4 border-l-fire-orange">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-sm text-gray-500">{date} • {category}</p>
        </div>
        {status && <Badge variant={status === 'Urgent' ? 'urgent' : 'default'}>{status}</Badge>}
      </div>
      <div className="text-gray-700 whitespace-pre-line">
        {content}
      </div>
    </Card>
  );
}
