import { howItWorksSteps } from '../../data/mockData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-teal-400 font-semibold text-sm uppercase tracking-wider">Simple Process</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">How SparkleHome Works</h2>
          <p className="mt-3 text-slate-400">
            Three effortless steps from a messy apartment to a spotless sanctuary.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {howItWorksSteps.map((item) => (
            <div
              key={item.step}
              className="bg-slate-800/70 border border-slate-700 rounded-2xl p-7"
            >
              <span className="inline-block text-teal-400 font-extrabold text-2xl mb-4">
                {item.step}
              </span>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}