import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useHospital } from '../../context';
import FileUploadModal from '../../components/common/FileUploadModal';
import MapPickerModal from '../../components/common/MapPickerModal';
import { FaTimes, FaMapMarkerAlt, FaFileUpload, FaPaperclip } from 'react-icons/fa';
const patientSchema = yup.object().shape({
  name: yup.string().min(3, 'Full name required').required('Patient Name is required'),
  gender: yup.string().required('Gender selection required'),
  age: yup.number().typeError('Age must be a number').positive('Age must be positive').required('Age required'),
  mobile: yup.string().required('Mobile number required'),
  email: yup.string().email('Valid email required').required('Email required'),
  bloodGroup: yup.string().required('Blood Group required'),
  address: yup.string().required('Address required'),
  emergencyContact: yup.string().required('Emergency contact required'),
  insuranceDetails: yup.string().required('Insurance details required'),
  medicalHistory: yup.string().required('Medical history required'),
});
const PatientFormModal = ({ isOpen, onClose, initialPatient = null }) => {
  const { savePatient } = useHospital();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState(initialPatient?.documents || []);
  const [coords, setCoords] = useState({
    lat: initialPatient?.lat || 12.9784,
    lng: initialPatient?.lng || 77.6408,
  });
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(patientSchema),
    defaultValues: initialPatient || {
      gender: 'Male',
      bloodGroup: 'O+',
    },
  });
  if (!isOpen) return null;
  const handleSelectLocation = (loc) => {
    setValue('address', loc.address);
    setCoords({ lat: loc.lat, lng: loc.lng });
  };
  const handleFileUploadComplete = (doc) => {
    setUploadedDocs((prev) => [...prev, doc]);
    setShowUploadModal(false);
  };
  const onSubmit = async (data) => {
    const payload = {
      ...data,
      id: initialPatient?.id,
      lat: coords.lat,
      lng: coords.lng,
      documents: uploadedDocs,
      profileImage:
        initialPatient?.profileImage ||
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300',
    };
    const res = await savePatient(payload);
    if (res.success) {
      onClose();
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 border border-slate-100 relative">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-800">
            {initialPatient ? `Edit Patient Details (${initialPatient.id})` : 'Register New Patient'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100">
            <FaTimes />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                {...register('name')}
                placeholder="Rajesh Sharma"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.name && <p className="text-[11px] text-rose-500 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
              <select
                {...register('gender')}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-slate-700"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <p className="text-[11px] text-rose-500 mt-1">{errors.gender.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Age (Years)</label>
              <input
                type="number"
                {...register('age')}
                placeholder="42"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.age && <p className="text-[11px] text-rose-500 mt-1">{errors.age.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Blood Group</label>
              <select
                {...register('bloodGroup')}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-slate-700"
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
              {errors.bloodGroup && <p className="text-[11px] text-rose-500 mt-1">{errors.bloodGroup.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
              <input
                type="text"
                {...register('mobile')}
                placeholder="+91 98765 43210"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.mobile && <p className="text-[11px] text-rose-500 mt-1">{errors.mobile.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                {...register('email')}
                placeholder="rajesh.sharma@example.com"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email.message}</p>}
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-slate-700">Residential Address</label>
              <button
                type="button"
                onClick={() => setShowMapModal(true)}
                className="text-[11px] text-teal-600 font-semibold flex items-center space-x-1 hover:underline"
              >
                <FaMapMarkerAlt />
                <span>Select on OpenStreetMap</span>
              </button>
            </div>
            <textarea
              {...register('address')}
              rows={2}
              placeholder="123 MG Road, Indiranagar, Bangalore..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
            {errors.address && <p className="text-[11px] text-rose-500 mt-1">{errors.address.message}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Emergency Contact</label>
              <input
                type="text"
                {...register('emergencyContact')}
                placeholder="Priya Sharma (+91 98765 43211)"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.emergencyContact && <p className="text-[11px] text-rose-500 mt-1">{errors.emergencyContact.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Insurance Provider & Policy #</label>
              <input
                type="text"
                {...register('insuranceDetails')}
                placeholder="Star Health - Policy #SH-884920"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              {errors.insuranceDetails && <p className="text-[11px] text-rose-500 mt-1">{errors.insuranceDetails.message}</p>}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Medical History & Pre-existing Conditions</label>
            <textarea
              {...register('medicalHistory')}
              rows={2}
              placeholder="Hypertension, Diabetes, Past Surgeries..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
            {errors.medicalHistory && <p className="text-[11px] text-rose-500 mt-1">{errors.medicalHistory.message}</p>}
          </div>
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                <FaPaperclip className="text-teal-600" />
                <span>Patient Documents (Lab Reports, Insurance)</span>
              </span>
              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="px-3 py-1 bg-teal-600 text-white rounded-lg text-[11px] font-semibold flex items-center space-x-1 hover:bg-teal-700"
              >
                <FaFileUpload />
                <span>Upload via Cloudinary</span>
              </button>
            </div>
            {uploadedDocs.length > 0 ? (
              <div className="space-y-1">
                {uploadedDocs.map((doc, idx) => (
                  <div key={idx} className="text-[11px] text-slate-700 bg-white p-2 rounded-lg border border-slate-200 flex justify-between items-center">
                    <span className="truncate">{doc.name} ({doc.size})</span>
                    <a href={doc.url} target="_blank" rel="noreferrer" className="text-teal-600 font-semibold hover:underline">
                      View
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-400">No documents attached yet.</p>
            )}
          </div>
          <div className="flex justify-end space-x-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-xs"
            >
              {isSubmitting ? 'Saving...' : initialPatient ? 'Update Patient' : 'Register Patient'}
            </button>
          </div>
        </form>
      </div>
      <MapPickerModal
        isOpen={showMapModal}
        onClose={() => setShowMapModal(false)}
        onSelectAddress={handleSelectLocation}
        initialLat={coords.lat}
        initialLng={coords.lng}
      />
      <FileUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadComplete={handleFileUploadComplete}
        title="Upload Patient Document to Cloudinary"
      />
    </div>
  );
};
export default PatientFormModal;