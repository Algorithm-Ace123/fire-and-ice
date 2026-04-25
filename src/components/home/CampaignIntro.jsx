export function CampaignIntro() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-3xl font-bold mb-8">What is Fire & Ice?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 border border-orange-100">
            <h3 className="text-2xl font-bold text-fire-orange mb-4">Fire</h3>
            <p className="text-gray-700">Action, courage, and energy. We don't just make promises; we take bold steps to improve our school and fight for student needs.</p>
          </div>
          <div className="p-8 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-100">
            <h3 className="text-2xl font-bold text-ice-blue mb-4">Ice</h3>
            <p className="text-gray-700">Calmness, fairness, and listening. A leader must have a cool head to listen to every voice, moderate fairly, and keep the community safe.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
