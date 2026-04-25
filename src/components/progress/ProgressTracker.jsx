import { defaultProgress } from '@/data/defaultProgress';
import { TaskCard } from './TaskCard';

export function ProgressTracker() {
  return (
    <div className="max-w-2xl mx-auto">
      {defaultProgress.map(task => (
        <TaskCard key={task.id} {...task} />
      ))}
    </div>
  );
}
