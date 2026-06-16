import React from 'react';
import { Briefcase, BookOpen, Percent, MapPin, Phone, Mail, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      
      {/* Navigation */}
      <nav className="border-b sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-xl tracking-tight">AMAN CHOPRA <span className="text-blue-600 font-normal">| CA</span></div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#about" className="hover:text-blue-600">Experience</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-6">
              <Award size={14} /> <span>10 YEARS OF PROFESSIONAL EXPERIENCE</span>
            </div>
            <h1 className="text-5xl font-extrabold leading-tight mb-6">
              Expert Financial Solutions for Modern Businesses.
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Chartered Accountant specializing in high-growth bookkeeping, precision accounting, and strategic tax planning.
            </p>
            <a href="#contact" className="bg-slate-900 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-600 transition shadow-lg">
              Get a Free Consultation
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="text-3xl font-bold text-blue-600 mb-1">10+</div>
              <div className="text-sm text-slate-500">Years Exp.</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
              <div className="text-sm text-slate-500">Tax Filings</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-16 text-center">Core Expertise</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <ServiceCard icon={<BookOpen />} title="Bookkeeping" desc="Monthly management accounts and cloud-based record keeping to keep your business organized." />
          <ServiceCard icon={<Briefcase />} title="Accounting" desc="Statutory audit support, financial statement preparation, and internal control reviews." />
          <ServiceCard icon={<Percent />} title="Taxation" desc="Corporate tax compliance, GST/VAT filings, and personalized tax saving strategies." />
        </div>
      </section>

      {/* Offices Section */}
      <section id="contact" className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Offices</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">Main Office</h3>
              <div className="space-y-4 text-slate-400">
                <p className="flex items-center gap-3"><MapPin size={18} /> 123 Finance Square, Business District</p>
                <p className="flex items-center gap-3"><Phone size={18} /> +91 98XXX XXXXX</p>
                <p className="flex items-center gap-3"><Mail size={18} /> aman@chopraca.com</p>
              </div>
            </div>
            <div className="bg-slate-800 p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">Satellite Branch</h3>
              <div className="space-y-4 text-slate-400">
                <p className="flex items-center gap-3"><MapPin size={18} /> 45 Corporate Hub, North Wing</p>
                <p className="flex items-center gap-3"><Phone size={18} /> +91 98XXX XXXXX</p>
                <p className="flex items-center gap-3"><Mail size={18} /> info@chopraca.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-slate-500 text-sm border-t">
        © {new Date().getFullYear()} Aman Chopra & Associates. Chartered Accountants.
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="group">
      <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}