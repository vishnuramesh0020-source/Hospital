export const HOSPITAL_BRANCHES = [
  {
    id: 'branch-1',
    name: 'Vishnu Main Hospital & Research Center',
    address: '100 MG Road, Indiranagar, Bangalore, Karnataka 560038',
    lat: 12.9784,
    lng: 77.6408,
    phone: '+91 80 2345 6789',
    type: 'Multi-Specialty Main Campus',
  },
  {
    id: 'branch-2',
    name: 'Vishnu Cardiac & Super Specialty Care',
    address: '45 Koramangala 5th Block, Bangalore, Karnataka 560095',
    lat: 12.9352,
    lng: 77.6245,
    phone: '+91 80 8765 4321',
    type: 'Cardiology & Neurology Center',
  },
  {
    id: 'branch-3',
    name: 'Vishnu Women & Child Health Clinic',
    address: '88 Jayanagar 4th Block, Bangalore, Karnataka 560041',
    lat: 12.9250,
    lng: 77.5938,
    phone: '+91 80 5544 3322',
    type: 'Pediatrics & Gynaecology Center',
  },
];
export const locationService = {
  MAIN_HOSPITAL_COORDS: {
    lat: 12.9784,
    lng: 77.6408,
    name: 'Vishnu Hospital Main Campus',
  },
  searchAddress: async (query) => {
    if (!query || query.trim().length < 3) return [];
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=5`
      );
      if (!response.ok) return [];
      const data = await response.json();
      return data.map((item) => ({
        address: item.display_name,
        lat: parseFloat(item.lat),
        lng: parseFloat(item.lon),
      }));
    } catch (err) {
      console.warn('OpenStreetMap Nominatim geocoding error:', err);
      return [];
    }
  },
  reverseGeocode: async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      if (!response.ok) return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
      const data = await response.json();
      return data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    } catch (err) {
      return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    }
  },
};
export default locationService;