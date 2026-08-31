import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { HOSPITAL_BRANCHES, locationService } from '../../services/locationService';
import { useHospital, useAuth } from '../../context';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FaHospital, FaPhoneAlt, FaSearch, FaMapMarkedAlt, FaArrowLeft } from 'react-icons/fa';

import { toast } from 'react-toastify';

// SET THIS FLAG TO FALSE WHEN YOU WANT TO RESTORE ALL THE FULL DETAILS & FEATURES
const SHOW_COMING_SOON = false;

const hospitalIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3304/3304567.png',
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});
const patientIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

const HospitalMapPage = () => {
  const { patients } = useHospital();
  const { currentRole } = useAuth();
  const isPatient = currentRole === 'Patient';
  const [activeBranch, setActiveBranch] = useState(HOSPITAL_BRANCHES[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const res = await locationService.searchAddress(searchQuery);
    if (res && res.length > 0) {
      setActiveBranch({
        id: 'searched-' + Date.now(),
        name: searchQuery,
        address: res[0].address,
        lat: res[0].lat,
        lng: res[0].lng,
        phone: 'Geocoded Address',
      });
      toast.success(`Centered map on: ${searchQuery}`);
    } else {
      toast.info(`Search completed for "${searchQuery}". Showing closest hospital branch.`);
    }
  };

  // COMING SOON PLACEHOLDER VIEW
  if (SHOW_COMING_SOON) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl max-w-lg w-full space-y-6 relative overflow-hidden">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <FaMapMarkedAlt className="text-4xl" />
          </div>
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200/60 rounded-full font-bold text-[10px] uppercase tracking-wider">
              🚀 Under Development
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">Hospital Location & Maps</h2>
            <h3 className="text-lg font-bold text-emerald-600">Coming Soon!</h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto pt-1">
              We are integrating real-time OpenStreetMap GPS routing, hospital branch navigation, and clinic direction tracking. This feature will be launched soon.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100">
            <Link
              to={isPatient ? '/appointments' : '/dashboard'}
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md shadow-emerald-600/20 transition-all"
            >
              <FaArrowLeft className="text-xs" />
              <span>Return to Main Portal</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900">Hospital Branches & Patient Map View</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          OpenStreetMap interactive GIS view showing hospital campuses and patient addresses
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {HOSPITAL_BRANCHES.map((b) => (
          <div
            key={b.id}
            onClick={() => setActiveBranch(b)}
            className={`p-4 rounded-2xl border cursor-pointer transition-all ${
              activeBranch.id === b.id
                ? 'bg-teal-50 border-teal-500 shadow-md ring-2 ring-teal-500/20'
                : 'bg-white border-slate-100 hover:border-teal-200'
            }`}
          >
            <div className="flex items-center space-x-2 text-teal-700">
              <FaHospital className="text-lg shrink-0" />
              <h4 className="font-bold text-xs truncate">{b.name}</h4>
            </div>
            <p className="text-[11px] text-slate-600 mt-1 truncate">{b.address}</p>
            <p className="text-[10px] text-slate-400 mt-2 flex items-center space-x-1">
              <FaPhoneAlt />
              <span>{b.phone}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs space-y-3">
        <form onSubmit={handleSearch} className="relative">
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Search location on OpenStreetMap (e.g., Indiranagar, Bangalore)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-teal-500/20"
            />
            <button
              type="submit"
              className="bg-teal-600 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1"
            >
              <FaSearch />
              <span>Search Map</span>
            </button>
          </div>
        </form>
        <div className="h-[480px] rounded-2xl overflow-hidden border border-slate-200 relative">
          <MapContainer
            center={[activeBranch.lat, activeBranch.lng]}
            zoom={12}
            scrollWheelZoom={true}
            style={{ width: '100%', height: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {HOSPITAL_BRANCHES.map((b) => (
              <Marker key={b.id} position={[b.lat, b.lng]} icon={hospitalIcon}>
                <Popup>
                  <div className="text-xs">
                    <strong className="text-teal-700">{b.name}</strong>
                    <br />
                    {b.address}
                    <br />
                    <span className="text-slate-500">{b.phone}</span>
                  </div>
                </Popup>
              </Marker>
            ))}
            {patients.map((p) => (
              <Marker key={p.id} position={[p.lat || 12.9784, p.lng || 77.6408]} icon={patientIcon}>
                <Popup>
                  <div className="text-xs">
                    <strong className="text-slate-800">{p.name} ({p.id})</strong>
                    <br />
                    {p.address}
                    <br />
                    <span className="text-teal-600 font-bold">Contact: {p.mobile}</span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default HospitalMapPage;