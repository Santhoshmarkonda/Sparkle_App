import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { servicesData, addOnsData } from '../data/mockData';

const timeSlots = [
  '09:00 AM - 12:00 PM',
  '12:30 PM - 03:30 PM',
  '04:00 PM - 07:00 PM',
];

const sizeMultipliers = {
  '1BHK': 1,
  '2BHK': 1.3,
  '3BHK': 1.6,
  'Villa': 2.1,
};

export default function BookNow() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefilled = location.state || {};

  const [selectedServiceId, setSelectedServiceId] = useState(
    prefilled.service?.id || servicesData[0].id
  );
  const [homeSize, setHomeSize] = useState(prefilled.homeSize || '2BHK');
  const [selectedAddOns, setSelectedAddOns] = useState(prefilled.addOns || []);

  const [formData, setFormData] = useState({
    date: '',
    timeSlot: timeSlots[0],
    fullName: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    notes: '',
  });

  const currentService =
    servicesData.find((s) => s.id === selectedServiceId) || servicesData[0];

  const baseTotal = Math.round(
    currentService.basePrice * sizeMultipliers[homeSize]
  );
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const grandTotal = baseTotal + addOnsTotal;

  const toggleAddOn = (addon) => {
    setSelectedAddOns((prev) =>
      prev.some((item) => item.id === addon.id)
        ? prev.filter((item) => item.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingBookings = JSON.parse(
      localStorage.getItem('sparkleBookings') || '[]'
    );

    const newBooking = {
      id: `SPK-${Date.now().toString().slice(-5)}`,
      serviceTitle: currentService.title,
      homeSize,
      addOns: selectedAddOns.map((a) => a.name),
      ...formData,
      totalAmount: grandTotal,
      status: 'Confirmed',
      paymentStatus: 'Pending (Pay Later / Gateway Next)',
      createdAt: new Date().toLocaleDateString(),
    };

    localStorage.setItem(
      'sparkleBookings',
      JSON.stringify([newBooking, ...existingBookings])
    );
    navigate('/dashboard');
  };

  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Schedule Your Cleaning
          </h1>
          <p className="text-slate-600 mt-1">
            Review your package, pick a slot, and enter your address.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          {/* Left Form Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Package & Size */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                1. Package & Home Size
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Cleaning Service
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm bg-white"
                  >
                    {servicesData.map((srv) => (
                      <option key={srv.id} value={srv.id}>
                        {srv.title} (Base ₹{srv.basePrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Home Size
                  </label>
                  <select
                    value={homeSize}
                    onChange={(e) => setHomeSize(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm bg-white"
                  >
                    {Object.keys(sizeMultipliers).map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Add-Ons (Optional)
                </label>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {addOnsData.map((addon) => {
                    const checked = selectedAddOns.some(
                      (item) => item.id === addon.id
                    );
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon)}
                        className={`flex justify-between items-center px-3.5 py-2.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
                          checked
                            ? 'border-teal-600 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-700 hover:border-teal-300'
                        }`}
                      >
                        <span>{addon.name}</span>
                        <span className="font-bold">+₹{addon.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Date & Time */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-600" />
                2. Date & Time Slot
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Select Date
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Preferred Slot
                  </label>
                  <div className="relative">
                    <select
                      value={formData.timeSlot}
                      onChange={(e) =>
                        setFormData({ ...formData, timeSlot: e.target.value })
                      }
                      className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm bg-white"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Contact & Address */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-teal-600" />
                3. Contact & Address Details
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="Flat / House No., Apartment, Street"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Hyderabad"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    PIN / Zip Code
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., 500081"
                    value={formData.zipCode}
                    onChange={(e) =>
                      setFormData({ ...formData, zipCode: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Special Instructions (Optional)
                </label>
                <textarea
                  rows="2"
                  placeholder="Gate code, pet info, or specific focus areas..."
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-3.5 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Right Order Summary Sticky Box */}
          <div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                Booking Summary
              </h3>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-slate-700">
                  <span>
                    {currentService.title} ({homeSize})
                  </span>
                  <span className="font-semibold">₹{baseTotal}</span>
                </div>

                {selectedAddOns.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex justify-between text-teal-700 text-xs"
                  >
                    <span>+ {addon.name}</span>
                    <span>₹{addon.price}</span>
                  </div>
                ))}

                {formData.date && (
                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" />
                      <span>{formData.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      <span>{formData.timeSlot}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex justify-between items-center mb-5">
                  <span className="font-semibold text-slate-700">
                    Total Payable
                  </span>
                  <span className="text-2xl font-extrabold text-slate-900">
                    ₹{grandTotal}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl shadow-sm transition cursor-pointer"
                >
                  Confirm Booking
                </button>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span>100% Satisfaction Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}