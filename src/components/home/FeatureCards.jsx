import { Card } from '../ui/Card';
import { campaignPromises } from '@/data/campaignPromises';

export function FeatureCards() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12">Our Core Commitments</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {campaignPromises.map((promise) => (
            <Card key={promise.id} className="text-center hover:-translate-y-1">
              <div className="w-12 h-12 mx-auto bg-pale-blue text-dark-navy rounded-full flex items-center justify-center mb-4 font-bold text-xl">
                {promise.icon === 'shield' ? '🛡️' : promise.icon === 'feedback' ? '💬' : '📢'}
              </div>
              <h3 className="text-xl font-bold mb-2">{promise.title}</h3>
              <p className="text-gray-600">{promise.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
