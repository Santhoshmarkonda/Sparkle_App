import { Star } from 'lucide-react';
import { testimonialsData } from '../../data/mockData';

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Customer Stories</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Loved by Busy Professionals & Families
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonialsData.map((review) => (
            <div
              key={review.id}
              className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">"{review.comment}"</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <p className="font-bold text-slate-900 text-sm">{review.name}</p>
                <p className="text-xs text-slate-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}