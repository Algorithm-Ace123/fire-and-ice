import { ProgressTracker } from '@/components/progress/ProgressTracker';

export default function ProgressPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold mb-6 text-center">Campaign Progress</h1>
      <p className="text-center text-gray-600 mb-12">
        We believe in transparency. Here is a live tracker of what we have built, what is in progress, and what is planned for the Fire & Ice platform.
      </p>
      
      <ProgressTracker />
    </div>
  );
}
