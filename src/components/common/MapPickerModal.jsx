import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { HOSPITAL_BRANCHES, locationService } from '../../services/locationService';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FaSearch, FaMapMarkerAlt, FaTimes, FaCheck } from 'react-icons/fa';
const hospitalIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3304/3304567.png',
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
});
const patientIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});
const LocationMarker = ({ position, setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });
  return position === null ? null : (
    <Marker position={position} icon={patientIcon}>
      <Popup>Selected Patient Address Marker</Popup>
    </Marker>
  );
};
const MapPickerModal = ({ isOpen, onClose, onSelectAddress, initialLat, initialLng }) => {
  const [position, setPosition] = useState(() => {
    return initialLat && initialLng
      ? { lat: initialLat, lng: initialLng }
      : { lat: 12.9784, lng: 77.6408 };
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [addressString, setAddressString] = useState('');
  const [searching, setSearching] = useState(false);
  if (!isOpen) return null;
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearching(true);
    const results = await locationService.searchAddress(searchQuery);
    setSearchResults(results);
    setSearching(false);
  };
  const handleSelectResult = (res) => {
    setPosition({ lat: res.lat, lng: res.lng });
    setAddressString(res.address);
    setSearchResults([]);
  };
  const handleConfirm = async () => {
    let finalAddr = addressString;
    if (!finalAddr) {
      finalAddr = await locationService.reverseGeocode(position.lat, position.lng);
    }
    if (onSelectAddress) {
      onSelectAddress({
        address: finalAddr,
        lat: position.lat,
        lng: position.lng,
      });
    }
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full h-[600px] p-6 border border-slate-100 relative flex flex-col">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
              <FaMapMarkerAlt className="text-teal-600" />
              <span>Select Location / Hospital Map View</span>
            </h3>
            <p className="text-xs text-slate-500">
              Click anywhere on the map or search to select address coordinates
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100"
          >
            <FaTimes />
          </button>
        </div>
        <form onSubmit={handleSearch} className="my-3 relative">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search location (e.g. Indiranagar, Bangalore)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
            <button
              type="submit"
              disabled={searching}
              className="bg-teal-600 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-teal-700 transition-all flex items-center space-x-1"
            >
              <FaSearch />
              <span>{searching ? 'Searching...' : 'Search'}</span>
            </button>
          </div>
          {searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-100 rounded-xl shadow-xl z-50 max-h-40 overflow-y-auto divide-y divide-slate-50">
              {searchResults.map((res, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectResult(res)}
                  className="w-full text-left p-2.5 text-xs hover:bg-teal-50 text-slate-700 truncate block"
                >
                  {res.address}
                </button>
              ))}
            </div>
          )}
        </form>
        <div className="flex-1 rounded-2xl overflow-hidden border border-slate-200 relative my-2">
          <MapContainer
            center={[position.lat, position.lng]}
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
                    <strong className="text-teal-700 font-bold">{b.name}</strong>
                    <br />
                    {b.address}
                    <br />
                    <span className="text-slate-500">{b.phone}</span>
                  </div>
                </Popup>
              </Marker>
            ))}
            <LocationMarker position={position} setPosition={setPosition} />
          </MapContainer>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-600 truncate max-w-md">
            <span className="font-semibold">Selected Coordinates:</span> {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 flex items-center space-x-1 shadow-xs"
            >
              <FaCheck />
              <span>Confirm Location</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MapPickerModal;