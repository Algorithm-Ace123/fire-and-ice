import { FeedbackForm } from '@/components/feedback/FeedbackForm';
import { SafetyNotice } from '@/components/feedback/SafetyNotice';

export default function FeedbackPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <h1 className="text-4xl font-bold mb-6 text-center">Anonymous Feedback</h1>
      <p className="text-center text-gray-600 mb-8">
        Your voice matters. Report concerns, share suggestions, or let us know how we can improve the school.
      </p>
      
      <SafetyNotice />
      <FeedbackForm />
    </div>
  );
}
