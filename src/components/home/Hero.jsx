import Link from 'next/link';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="py-20 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pale-blue/30 to-white -z-10" />
      <div className="container mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Vote for Amogh.<br/>
          <span className="text-gradient-fire-ice">Vote for Fire & Ice.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          A new era of student leadership. Fire to act with courage. Ice to listen with fairness.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/feedback">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">Speak Anonymously</Button>
          </Link>
          <Link href="/support">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">Support Fire & Ice</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
