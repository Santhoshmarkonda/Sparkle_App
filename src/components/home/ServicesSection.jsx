import { useNavigate } from 'react-router-dom';
import { Check, Clock } from 'lucide-react';
import { servicesData } from '../../data/mockData';

export default function ServicesSection() {
  const navigate = useNavigate();

  const handleSelectService = (service) => {
    navigate('/book', {
      state: {
        service,
        homeSize: '1BHK',
        addOns: [],
        totalAmount: service.basePrice,
      },
    });
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Our Packages</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Tailored Cleaning Plans for Every Home
          </h2>
          <p className="mt-3 text-slate-600">
            Whether you need quick weekly maintenance or an intensive deep scrub, choose a plan built around your schedule.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className={`relative rounded-2xl p-7 flex flex-col justify-between border transition ${
                service.popular
                  ? 'border-teal-600 shadow-xl bg-teal-50/20'
                  : 'border-slate-200 shadow-sm hover:shadow-md bg-white'
              }`}
            >
              {service.popular && (
                <span className="absolute -top-3.5 right-6 bg-teal-600 text-white text-xs font-bold px-3.5 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{service.tagline}</p>

                <div className="mt-5 pb-5 border-b border-slate-200 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold text-slate-900">₹{service.basePrice}</span>
                    <span className="text-xs text-slate-500 ml-1">/ starting</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    {service.duration}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectService(service)}
                className={`mt-8 w-full py-3 rounded-xl font-semibold text-sm transition cursor-pointer ${
                  service.popular
                    ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-sm'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                Select {service.title.split(' ')[0]} Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}