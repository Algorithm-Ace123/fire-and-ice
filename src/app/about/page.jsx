export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold mb-8">About Amogh</h1>
      <div className="prose prose-lg">
        <p className="text-xl text-gray-700 mb-6">
          Hi, I'm Amogh. I'm standing for school captain because I believe in action over empty promises, and listening over dictating.
        </p>
        <p className="text-gray-600 mb-6">
          The Fire & Ice campaign is built on two simple principles. Fire represents the courage to act, the energy to make things happen, and the passion to fight for student needs. Ice represents the calmness to listen, the fairness to moderate, and the cool head needed to make tough decisions.
        </p>
        <p className="text-gray-600 mb-6">
          I want to bring a new kind of leadership to our school—one that is transparent, accountable, and deeply connected to what students actually want. I've built this platform to prove that we can have better systems for anonymous reporting, clearer announcements, and a real say in how our school operates.
        </p>
        <h2 className="text-2xl font-bold mt-10 mb-4 text-fire-orange">Why Fire & Ice?</h2>
        <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-8">
          <li><strong>Action-Oriented:</strong> We build tools (like this website) instead of just making posters.</li>
          <li><strong>Safety First:</strong> The anonymous feedback system ensures bullying and concerns can be reported without fear.</li>
          <li><strong>Inclusive:</strong> We listen to everyone, not just the loudest voices.</li>
        </ul>
      </div>
    </div>
  );
}
