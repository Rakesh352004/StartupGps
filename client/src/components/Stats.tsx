export default function Stats() {
  const stats = [
    { number: "10K+", label: "Ideas Validated" },
    { number: "5K+", label: "Teams Formed" },
    { number: "15K+", label: "Roadmaps Generated" }
  ];

  return (
    <section className="content-layer relative py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold stats-number">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
