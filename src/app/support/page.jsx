import { SupportVoteForm } from '@/components/support/SupportVoteForm';
import { SupportCounter } from '@/components/support/SupportCounter';

export default function SupportPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold mb-6 text-center">Pledge Your Support</h1>
      <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
        If you believe in the Fire & Ice vision, pledge your support below. No login required.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <SupportVoteForm />
        <SupportCounter initialCount={42} />
      </div>
    </div>
  );
}
