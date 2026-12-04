import { useState, useEffect } from 'react';

const statusOptions = ['Confirmed', 'In-Progress', 'Completed', 'Cancelled'];

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('sparkleBookings') || '[]');
    setBookings(saved);
  }, []);

  const updateStatus = (id, newStatus) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: newStatus } : b
    );
    setBookings(updated);
    localStorage.setItem('sparkleBookings', JSON.stringify(updated));
  };

  const totalRevenue = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Admin Operations</h1>
          <p className="text-slate-600 text-sm mt-1">
            Manage all customer bookings and update service progress.
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <p className="text-xs font-semibold text-slate-500 uppercase">Total Bookings</p>
            <p className="text-3xl font-extrabold text-slate-900 mt-1">{bookings.length}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <p className="text-xs font-semibold text-slate-500 uppercase">Active Jobs</p>
            <p className="text-3xl font-extrabold text-teal-600 mt-1">
              {bookings.filter((b) => b.status === 'Confirmed' || b.status === 'In-Progress').length}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <p className="text-xs font-semibold text-slate-500 uppercase">Estimated Revenue</p>
            <p className="text-3xl font-extrabold text-slate-900 mt-1">₹{totalRevenue}</p>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700 text-xs uppercase">
              <tr>
                <th className="px-5 py-3.5">Booking ID</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Package</th>
                <th className="px-5 py-3.5">Schedule</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-5 py-8 text-center text-slate-500">
                    No bookings found yet.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-bold text-teal-700">{b.id}</td>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-slate-900">{b.fullName}</div>
                      <div className="text-xs text-slate-500">{b.phone} • {b.city}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div>{b.serviceTitle} ({b.homeSize})</div>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">
                      <div>{b.date}</div>
                      <div>{b.timeSlot}</div>
                    </td>
                    <td className="px-5 py-4 font-bold">₹{b.totalAmount}</td>
                    <td className="px-5 py-4">
                      <select
                        value={b.status}
                        onChange={(e) => updateStatus(b.id, e.target.value)}
                        className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-medium bg-white"
                      >
                        {statusOptions.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}