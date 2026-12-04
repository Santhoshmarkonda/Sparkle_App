import { Link } from 'react-router-dom';
import { Sparkles, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white">
            <Sparkles className="w-6 h-6 text-teal-400" />
            <span>SparkleHome</span>
          </Link>
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">
            Professional, background-verified home cleaning designed for busy individuals and families who value their free time.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Cleaning Services</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><a href="/#services" className="hover:text-teal-400 transition">Standard Home Cleaning</a></li>
            <li><a href="/#services" className="hover:text-teal-400 transition">Deep Home Cleaning</a></li>
            <li><a href="/#services" className="hover:text-teal-400 transition">Move-In / Move-Out Clean</a></li>
            <li><a href="/#calculator" className="hover:text-teal-400 transition">Sofa & Kitchen Add-Ons</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li><Link to="/book" className="hover:text-teal-400 transition">Book a Cleaning</Link></li>
            <li><Link to="/dashboard" className="hover:text-teal-400 transition">My Bookings</Link></li>
            <li><Link to="/admin" className="hover:text-teal-400 transition">Admin Portal</Link></li>
            <li><a href="/#faq" className="hover:text-teal-400 transition">FAQs</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-teal-400 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-teal-400 shrink-0" />
              <span>support@sparklehome.in</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>Mon – Sun: 8:00 AM – 8:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} SparkleHome Cleaning Services. All rights reserved.</p>
        <div className="flex gap-5 mt-3 sm:mt-0">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}