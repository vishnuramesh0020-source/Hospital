import React, { useState } from 'react';
import { toast } from 'react-toastify';
import AuthModal from '../../components/auth/AuthModal';
import GalleryLightboxModal from '../../components/public/GalleryLightboxModal';
import PublicAppointmentModal from '../../components/public/PublicAppointmentModal';
import { ROLES } from '../../config/rbacConfig';
import {
  FaHeartbeat,
  FaBrain,
  FaBone,
  FaBaby,
  FaXRay,
  FaVials,
  FaAmbulance,
  FaUserNurse,
  FaPhoneAlt,
  FaClock,
  FaMapMarkerAlt,
  FaSignInAlt,
  FaCalendarCheck,
  FaCheckCircle,
  FaAward,
  FaPaperPlane,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from 'react-icons/fa';
const GALLERY_PHOTOS = [
  {
    id: 'gal-1',
    src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1000',
    title: 'Vishnu Hospital Main Facade',
    category: 'Infrastructure',
    description: 'Modern 200-bed super specialty hospital facility located in Indiranagar, Bangalore.',
  },
  {
    id: 'gal-2',
    src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000',
    title: 'Advanced Cardiac ICU Complex',
    category: 'Critical Care',
    description: '24x7 telemetry monitored cardiac intensive care unit equipped with ventilator support.',
  },
  {
    id: 'gal-3',
    src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000',
    title: 'Robotic & Modular Operating Theatre',
    category: 'Surgery',
    description: 'Ultra-clean laminar airflow modular OT suite for complex orthopedic & neuro surgeries.',
  },
  {
    id: 'gal-4',
    src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1000',
    title: 'Digital MRI & Radiology Suite',
    category: 'Diagnostics',
    description: '3.0 Tesla high-field MRI and 128-slice CT scanner for rapid diagnostic precision.',
  },
  {
    id: 'gal-5',
    src: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=1000',
    title: 'Automated Pathology Laboratory',
    category: 'Pathology',
    description: 'NABL accredited pathology and biochemistry lab providing same-day report generation.',
  },
  {
    id: 'gal-6',
    src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000',
    title: 'Executive Deluxe Patient Suite',
    category: 'Inpatient Care',
    description: 'Comfortable private suites designed for patient relaxation and family privacy.',
  },
  {
    id: 'gal-7',
    src: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=1000',
    title: 'Emergency & Trauma Response Fleet',
    category: 'Emergency',
    description: 'Advanced life support (ALS) ambulances staffed with trained emergency paramedics.',
  },
  {
    id: 'gal-8',
    src: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1000',
    title: 'In-House 24/7 Pharmacy',
    category: 'Pharmacy',
    description: 'Fully stocked hospital pharmacy providing genuine prescribed medications around the clock.',
  },
];
const MEDICAL_SERVICES = [
  { icon: FaHeartbeat, name: 'Cardiology & Heart Care', desc: 'Comprehensive cardiac care including angioplasty, bypass surgery, and ECG monitoring.', color: 'text-rose-500 bg-rose-50' },
  { icon: FaBrain, name: 'Neurology & Neurosurgery', desc: 'Treatment for stroke, epilepsy, brain tumors, and spinal disorders with advanced MRI imaging.', color: 'text-sky-500 bg-sky-50' },
  { icon: FaBone, name: 'Orthopedics & Joint Replacement', desc: 'Robotic knee & hip replacements, arthroscopy, and complex fracture management.', color: 'text-indigo-500 bg-indigo-50' },
  { icon: FaBaby, name: 'Pediatrics & Neonatology', desc: 'Specialized pediatric care, NICU facilities, and child vaccination programs.', color: 'text-amber-500 bg-amber-50' },
  { icon: FaXRay, name: 'Radiology & Imaging', desc: '128-slice CT scan, 3.0T MRI, digital X-rays, and high-frequency ultrasound.', color: 'text-teal-500 bg-teal-50' },
  { icon: FaVials, name: 'Pathology & Diagnostics', desc: 'NABL accredited laboratory for blood tests, lipid profiles, and hormonal assays.', color: 'text-purple-500 bg-purple-50' },
  { icon: FaAmbulance, name: '24/7 Emergency & Trauma', desc: 'Immediate trauma resuscitation, ICU admission, and ALS ambulance response.', color: 'text-emerald-500 bg-emerald-50' },
  { icon: FaUserNurse, name: 'General & Minimally Invasive Surgery', desc: 'Laparoscopic surgeries, hernia repair, and daycare procedures with rapid recovery.', color: 'text-blue-500 bg-blue-50' },
];
const LandingPage = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [authModalRole, setAuthModalRole] = useState(ROLES.PATIENT);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
  });
  const openAuthModal = (role = ROLES.PATIENT) => {
    setAuthModalRole(role);
    setIsAuthModalOpen(true);
  };
  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you for contacting Vishnu Hospital! Our reception desk will call you back shortly.');
    setContactForm({ name: '', email: '', mobile: '', subject: '', message: '' });
  };
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center space-x-3 group">
            <img
              src="/logo.jpg"
              alt="Vishnu Hospital Emblem"
              className="w-11 h-11 object-contain rounded-2xl border border-slate-100 shadow-xs group-hover:scale-105 transition-transform"
            />
            <div>
              <h1 className="font-extrabold text-xl text-slate-900 leading-none">VISHNU HOSPITAL</h1>
              <p className="text-xs text-teal-600 font-semibold mt-0.5">Super Specialty & Research Center</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center space-x-8 text-xs font-bold text-slate-600">
            <a href="#home" className="hover:text-teal-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-teal-600 transition-colors">About Us</a>
            <a href="#services" className="hover:text-teal-600 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-teal-600 transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-teal-600 transition-colors">Contact Us</a>
          </nav>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => openAuthModal(ROLES.PATIENT)}
              className="px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl font-extrabold text-xs flex items-center space-x-2 shadow-lg shadow-teal-600/25 transition-all hover:shadow-teal-600/40"
            >
              <FaSignInAlt className="text-sm" />
              <span>Login to Portal</span>
            </button>
          </div>
        </div>
      </header>
      <section id="home" className="relative bg-slate-900 text-white py-20 lg:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/vishnu%20hospital.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-teal-950/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-teal-500/20 border border-teal-400/30 px-4 py-1.5 rounded-full text-teal-300 text-xs font-semibold uppercase tracking-wider">
              <FaHeartbeat className="text-rose-400" />
              <span>24x7 World Class Healthcare in Bangalore</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight">
              Excellence in Healthcare, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">
                Compassion in Every Care.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Vishnu Hospital provides state-of-the-art super specialty treatment, advanced diagnostic imaging, robotic surgery, and dedicated 24-hour emergency trauma care.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setIsAppointmentModalOpen(true)}
                className="px-6 py-3.5 bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold text-xs rounded-2xl flex items-center space-x-2 shadow-xl shadow-teal-500/30 transition-all"
              >
                <FaCalendarCheck className="text-sm" />
                <span>Book Appointment Online</span>
              </button>
              <a
                href="tel:+918023456789"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs rounded-2xl flex items-center space-x-2 transition-all backdrop-blur-xs"
              >
                <FaPhoneAlt className="text-rose-400" />
                <span>Emergency Helpline: +91 80 2345 6789</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-xs font-extrabold text-teal-600 uppercase tracking-widest bg-teal-50 px-3.5 py-1 rounded-full">
                About Vishnu Hospital
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Pioneering World-Class Healthcare & Patient Safety
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Founded with a mission to deliver affordable, high-quality, compassionate clinical care, Vishnu Hospital is NABH accredited and equipped with over 200 inpatient beds, 10 modular operating suites, and a dedicated 24x7 Emergency Resuscitation Trauma Center.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <FaCheckCircle className="text-teal-600 text-xl mb-1" />
                  <h4 className="font-bold text-xs text-slate-900">NABH Accredited</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Highest standards of clinical quality & infection safety.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <FaAward className="text-teal-600 text-xl mb-1" />
                  <h4 className="font-bold text-xs text-slate-900">15+ Years Legacy</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Trusted by over 25,000 satisfied families across Karnataka.</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-teal-600 to-teal-800 text-white p-6 rounded-3xl shadow-xl space-y-2">
                <h3 className="text-3xl sm:text-4xl font-black">50+</h3>
                <p className="text-xs font-semibold text-teal-100">Super Specialty Doctors & Surgeons</p>
              </div>
              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-2">
                <h3 className="text-3xl sm:text-4xl font-black text-amber-400">25,000+</h3>
                <p className="text-xs font-semibold text-slate-300">Happy Patients Treated</p>
              </div>
              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-2">
                <h3 className="text-3xl sm:text-4xl font-black text-emerald-400">200+</h3>
                <p className="text-xs font-semibold text-slate-300">Inpatient Suite Beds</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-6 rounded-3xl shadow-xl space-y-2">
                <h3 className="text-3xl sm:text-4xl font-black">24x7</h3>
                <p className="text-xs font-semibold text-emerald-100">Emergency & Trauma Response</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-teal-600 uppercase tracking-widest bg-teal-100/60 px-3.5 py-1 rounded-full">
              Clinical Specializations
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Our Comprehensive Medical Services</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Expert doctors utilizing cutting-edge diagnostic technology for precise treatment outcomes.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEDICAL_SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 space-y-3 group"
                >
                  <div className={`p-3.5 rounded-2xl w-fit text-2xl ${srv.color} group-hover:scale-110 transition-transform`}>
                    <Icon />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{srv.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{srv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-teal-600 uppercase tracking-widest bg-teal-50 px-3.5 py-1 rounded-full">
              Hospital Infrastructure
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Hospital Photo Gallery</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Click on any photograph to preview high-resolution facility images in our interactive lightbox.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_PHOTOS.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative h-56 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-2xl transition-all duration-300 border border-slate-100"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[10px] font-extrabold uppercase bg-teal-600/80 px-2 py-0.5 rounded-md">
                    {photo.category}
                  </span>
                  <h4 className="text-xs font-bold leading-tight line-clamp-1">{photo.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold text-teal-400 uppercase tracking-widest bg-teal-500/20 px-3.5 py-1 rounded-full">
              Get in Touch
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Contact Vishnu Hospital</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Reach out for outpatient appointments, general queries, or emergency medical response.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/15 shadow-2xl space-y-4">
              <h3 className="text-lg font-bold text-teal-300">Send Us a Direct Message</h3>
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Rajesh Sharma"
                      className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      value={contactForm.mobile}
                      onChange={(e) => setContactForm({ ...contactForm, mobile: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Appointment / Cardiology Consultation Query"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Message</label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Please describe your health query or requested date for appointment..."
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-teal-500/25 transition-all"
                >
                  <FaPaperPlane />
                  <span>Submit Contact Message</span>
                </button>
              </form>
            </div>
            <div className="space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="p-4 bg-white/10 rounded-2xl border border-white/15 flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-teal-400 text-xl shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-white">Hospital Address</h4>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Vishnu Hospital Building, #123 MG Road, Indiranagar, Bangalore, Karnataka 560038
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white/10 rounded-2xl border border-white/15 flex items-start space-x-3">
                  <FaPhoneAlt className="text-rose-400 text-xl shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-white">Helpline & Emergency Contact</h4>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Emergency: <strong>+91 80 2345 6789</strong> | Reception: <strong>+91 80 2345 6790</strong>
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white/10 rounded-2xl border border-white/15 flex items-start space-x-3">
                  <FaClock className="text-amber-400 text-xl shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-white">Operational Hours</h4>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Emergency Trauma & ICU: <strong>24 Hours / 7 Days</strong> | OPD Consultations: <strong>08:00 AM - 08:00 PM</strong>
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-52 rounded-3xl overflow-hidden border border-white/20 shadow-xl relative">
                <iframe
                  title="Vishnu Hospital Map Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  src="https://maps.google.com/maps?q=12.9784,77.6408&z=15&output=embed"
                  className="w-full h-full filter contrast-125"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <img src="/logo.jpg" alt="Logo" className="w-10 h-10 object-contain rounded-xl" />
                <h3 className="font-bold text-base text-white">VISHNU HOSPITAL</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dedicated to compassionate clinical excellence, advanced diagnostics, and 24x7 emergency healthcare service.
              </p>
            </div>
            <div className="space-y-2 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Quick Links</h4>
              <ul className="space-y-1.5">
                <li><a href="#home" className="hover:text-teal-400">Home</a></li>
                <li><a href="#about" className="hover:text-teal-400">About Us</a></li>
                <li><a href="#services" className="hover:text-teal-400">Medical Services</a></li>
                <li><a href="#gallery" className="hover:text-teal-400">Hospital Gallery</a></li>
                <li><a href="#contact" className="hover:text-teal-400">Contact Us</a></li>
              </ul>
            </div>
            <div className="space-y-2 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Departments</h4>
              <ul className="space-y-1.5">
                <li>Cardiology & Heart Care</li>
                <li>Neurology & Neurosurgery</li>
                <li>Orthopedics & Joint Replacement</li>
                <li>Pediatrics & Neonatology</li>
                <li>Emergency & ICU Response</li>
              </ul>
            </div>
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Emergency Helpline</h4>
              <p className="text-rose-400 font-extrabold text-sm">+91 80 2345 6789</p>
              <p className="text-[11px] text-slate-400">helpdesk@vishnuhospital.com</p>
              <div className="flex space-x-3 pt-2">
                <a href="#" className="p-2 bg-slate-900 hover:bg-teal-600 text-white rounded-lg text-xs transition-colors"><FaFacebookF /></a>
                <a href="#" className="p-2 bg-slate-900 hover:bg-teal-600 text-white rounded-lg text-xs transition-colors"><FaTwitter /></a>
                <a href="#" className="p-2 bg-slate-900 hover:bg-teal-600 text-white rounded-lg text-xs transition-colors"><FaLinkedinIn /></a>
                <a href="#" className="p-2 bg-slate-900 hover:bg-teal-600 text-white rounded-lg text-xs transition-colors"><FaInstagram /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-900 pt-6 text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()} Vishnu Hospital & Healthcare Center. All rights reserved. Built with React.js & Tailwind CSS.
          </div>
        </div>
      </footer>
      <GalleryLightboxModal
        photo={selectedPhoto}
        photos={GALLERY_PHOTOS}
        onClose={() => setSelectedPhoto(null)}
        onNavigate={(newPhoto) => setSelectedPhoto(newPhoto)}
      />
      <PublicAppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
      />
      <AuthModal
        isOpen={isAuthModalOpen}
        initialRole={authModalRole}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
};
export default LandingPage;