import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Star, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-teal-50 via-white to-sky-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-teal-100 text-teal-800 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Trusted by 10,000+ Busy Homes
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
            No Time to Clean? <br />
            <span className="text-teal-600">We Make Your Home Sparkle.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-xl leading-relaxed">
            Reclaim your weekends. Book background-verified cleaning professionals in 60 seconds with transparent upfront pricing and eco-friendly supplies.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/book"
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-md transition"
            >
              Schedule a Cleaning
            </Link>
            <a
              href="#calculator"
              className="bg-white hover:bg-slate-50 text-slate-800 font-semibold px-7 py-3.5 rounded-xl border border-slate-300 transition"
            >
              Calculate Instant Quote
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 text-sm text-slate-700 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
              <span>Verified Pros</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-teal-600 shrink-0" />
              <span>Same-Day Slots</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 shrink-0" />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"
            alt="Spotless modern living room"
            className="rounded-2xl shadow-xl object-cover w-full h-[420px]"
          />
          <div className="hidden sm:block absolute -bottom-5 -left-5 bg-white p-4 rounded-xl shadow-lg border border-slate-100">
            <p className="text-xs text-slate-500">100% Satisfaction</p>
            <p className="text-sm font-bold text-slate-900">Free Re-Clean Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
}