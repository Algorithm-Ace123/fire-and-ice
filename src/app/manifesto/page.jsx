import { manifesto } from '@/data/manifesto';
import { Card } from '@/components/ui/Card';

export default function ManifestoPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-4 text-center">{manifesto.title}</h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        These are our core commitments to the student body. We believe in transparency and accountability.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8">
        {manifesto.points.map((point, idx) => (
          <Card key={idx} className="border-t-4 border-t-ice-blue">
            <h2 className="text-2xl font-bold mb-3">{point.title}</h2>
            <p className="text-gray-700">{point.content}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
