import { Card } from '../ui/Card';

export function TaskCard({ title, status, percentage }) {
  return (
    <Card className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-bold">{title}</h4>
        <span className="text-sm font-semibold px-2 py-1 bg-gray-100 rounded text-gray-600 uppercase tracking-wider text-xs">
          {status}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-fire-orange to-ice-blue h-2.5 rounded-full transition-all duration-1000" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="text-right text-xs text-gray-500 mt-1">{percentage}% Complete</div>
    </Card>
  );
}
