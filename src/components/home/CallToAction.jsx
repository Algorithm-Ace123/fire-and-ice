import Link from 'next/link';
import { Button } from '../ui/Button';

export function CallToAction() {
  return (
    <section className="py-20 bg-dark-navy text-white text-center">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-4xl font-bold mb-6">Join the Movement</h2>
        <p className="text-xl text-blue-100 mb-10">
          Make your voice heard. Whether you have a concern, an idea, or just want to show support.
        </p>
        <Link href="/support">
          <Button variant="primary" size="lg" className="bg-gradient-to-r from-fire-orange to-deep-red border-0 text-white">
            Pledge Your Support Today
          </Button>
        </Link>
      </div>
    </section>
  );
}
