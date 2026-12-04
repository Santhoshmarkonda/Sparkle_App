import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, PlusCircle, Trash2 } from 'lucide-react';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('sparkleBookings') || '[]');
    setBookings(saved);
  }, []);

  const handleCancel = (id) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: 'Cancelled' } : b
    );
    setBookings(updated);
    localStorage.setItem('sparkleBookings', JSON.stringify(updated));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Bookings</h1>
            <p className="text-slate-600 text-sm mt-1">
              Track your upcoming and past home cleaning appointments.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition self-start"
          >
            <PlusCircle className="w-4 h-4" />
            New Booking
          </Link>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-600 mb-4">
              You haven&apos;t scheduled any cleanings yet.
            </p>
            <Link
              to="/book"
              className="inline-block bg-teal-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-teal-700 transition"
            >
              Book Your First Cleaning
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
                      {booking.id}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        booking.status === 'Cancelled'
                          ? 'bg-red-100 text-red-700'
                          : booking.status === 'Completed'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {booking.serviceTitle} ({booking.homeSize})
                  </h3>

                  {booking.addOns?.length > 0 && (
                    <p className="text-xs text-slate-500">
                      Add-ons: {booking.addOns.join(', ')}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-4 text-xs text-slate-600 pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" />
                      {booking.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      {booking.timeSlot}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-teal-600" />
                      {booking.address}, {booking.city}
                    </span>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                  <div className="text-xl font-extrabold text-slate-900">
                    ₹{booking.totalAmount}
                  </div>
                  {booking.status !== 'Cancelled' &&
                    booking.status !== 'Completed' && (
                      <button
                        type="button"
                        onClick={() => handleCancel(booking.id)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Cancel
                      </button>
                    )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}