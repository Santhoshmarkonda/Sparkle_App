import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicesData, addOnsData } from '../../data/mockData';

const sizeMultipliers = {
  '1BHK': 1,
  '2BHK': 1.3,
  '3BHK': 1.6,
  'Villa': 2.1,
};

export default function PriceCalculator() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(servicesData[0]);
  const [homeSize, setHomeSize] = useState('2BHK');
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const toggleAddOn = (addon) => {
    setSelectedAddOns((prev) =>
      prev.some((item) => item.id === addon.id)
        ? prev.filter((item) => item.id !== addon.id)
        : [...prev, addon]
    );
  };

  const baseTotal = Math.round(selectedService.basePrice * sizeMultipliers[homeSize]);
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const grandTotal = baseTotal + addOnsTotal;

  const handleProceedToBook = () => {
    navigate('/book', {
      state: {
        service: selectedService,
        homeSize,
        addOns: selectedAddOns,
        totalAmount: grandTotal,
      },
    });
  };

  return (
    <section id="calculator" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Transparent Pricing</span>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Instant Cleaning Quote</h2>
          <p className="mt-2 text-slate-600">Customize your package and see exact pricing upfront—no hidden fees.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 md:p-8 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">1. Select Cleaning Type</label>
              <div className="grid sm:grid-cols-3 gap-3">
                {servicesData.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedService(srv)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      selectedService.id === srv.id
                        ? 'border-teal-600 bg-teal-50 text-teal-950 font-semibold'
                        : 'border-slate-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="text-sm">{srv.title}</div>
                    <div className="text-xs text-slate-500 mt-1">From ₹{srv.basePrice}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">2. Select Home Size</label>
              <div className="grid grid-cols-4 gap-3">
                {Object.keys(sizeMultipliers).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setHomeSize(size)}
                    className={`py-2.5 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                      homeSize === size
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-slate-200 text-slate-700 hover:border-teal-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-2">3. Optional Add-Ons</label>
              <div className="grid sm:grid-cols-2 gap-3">
                {addOnsData.map((addon) => {
                  const active = selectedAddOns.some((item) => item.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-sm transition cursor-pointer ${
                        active
                          ? 'border-teal-600 bg-teal-50 text-teal-950 font-medium'
                          : 'border-slate-200 text-slate-700 hover:border-teal-300'
                      }`}
                    >
                      <span>{addon.name}</span>
                      <span className="font-semibold">+₹{addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold border-b border-slate-700 pb-3">Estimated Summary</h3>
              <div className="mt-4 space-y-2.5 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>{selectedService.title} ({homeSize})</span>
                  <span>₹{baseTotal}</span>
                </div>
                {selectedAddOns.map((item) => (
                  <div key={item.id} className="flex justify-between text-teal-300">
                    <span>+ {item.name}</span>
                    <span>₹{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-700">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-slate-300 text-sm">Total Estimate</span>
                <span className="text-3xl font-bold text-white">₹{grandTotal}</span>
              </div>
              <button
                type="button"
                onClick={handleProceedToBook}
                className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-3 rounded-xl transition cursor-pointer"
              >
                Continue to Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}