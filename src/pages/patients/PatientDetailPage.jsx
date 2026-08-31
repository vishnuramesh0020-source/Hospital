import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useHospital } from '../../context';
import StatusBadge from '../../components/common/StatusBadge';
import FileUploadModal from '../../components/common/FileUploadModal';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import {
  FaArrowLeft,
  FaPhoneAlt,
  FaEnvelope,
  FaFilePdf,
  FaFileImage,
  FaMapMarkerAlt,
  FaHeartbeat,
  FaShieldAlt,
  FaFileUpload,
} from 'react-icons/fa';
const patientIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});
const PatientDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { patients, savePatient } = useHospital();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const patient = patients.find((p) => p.id === id) || patients[0];
  if (!patient) {
    return (
      <div className="p-8 text-center text-xs text-slate-500">
        Patient record not found. <Link to="/patients" className="text-teal-600 underline">Return to directory</Link>
      </div>
    );
  }
  const handleUploadComplete = async (doc) => {
    const updatedDocs = [...(patient.documents || []), doc];
    await savePatient({ ...patient, documents: updatedDocs });
    setShowUploadModal(false);
  };
  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/patients')}
          className="flex items-center space-x-2 text-xs font-semibold text-slate-600 hover:text-teal-700 transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Patients Directory</span>
        </button>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowUploadModal(true)}
            className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold text-xs flex items-center space-x-1.5 shadow-xs"
          >
            <FaFileUpload />
            <span>Upload Medical File</span>
          </button>
        </div>
      </div>
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-6">
          <img
            src={patient.profileImage}
            alt={patient.name}
            className="w-24 h-24 rounded-full object-cover ring-4 ring-teal-500/20 shadow-md mb-3"
          />
          <h2 className="text-lg font-bold text-slate-900">{patient.name}</h2>
          <p className="text-xs font-mono font-bold text-teal-700 mt-0.5">{patient.id}</p>
          <div className="mt-3">
            <StatusBadge status={patient.status} />
          </div>
          <div className="mt-6 w-full space-y-2 text-left text-xs text-slate-600 border-t border-slate-100 pt-4">
            <p className="flex items-center space-x-2">
              <FaPhoneAlt className="text-teal-600 shrink-0" />
              <span>{patient.mobile}</span>
            </p>
            <p className="flex items-center space-x-2">
              <FaEnvelope className="text-teal-600 shrink-0" />
              <span className="truncate">{patient.email}</span>
            </p>
            <p className="flex items-start space-x-2">
              <FaMapMarkerAlt className="text-teal-600 shrink-0 mt-0.5" />
              <span className="text-[11px] leading-tight">{patient.address}</span>
            </p>
          </div>
        </div>
        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
              <p className="text-[10px] uppercase font-bold text-slate-400">Gender</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{patient.gender}</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
              <p className="text-[10px] uppercase font-bold text-slate-400">Age</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{patient.age} Yrs</p>
            </div>
            <div className="bg-rose-50 p-3 rounded-2xl border border-rose-100 text-center">
              <p className="text-[10px] uppercase font-bold text-rose-400">Blood Group</p>
              <p className="text-sm font-extrabold text-rose-600 mt-0.5">{patient.bloodGroup}</p>
            </div>
            <div className="bg-teal-50 p-3 rounded-2xl border border-teal-100 text-center">
              <p className="text-[10px] uppercase font-bold text-teal-500">Registered</p>
              <p className="text-xs font-bold text-teal-800 mt-1">{patient.createdAt}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-2 mb-2">
                <FaHeartbeat className="text-rose-500" />
                <span>Medical History & Conditions</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {patient.medicalHistory || 'No major pre-existing conditions recorded.'}
              </p>
            </div>
            <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-2 mb-2">
                <FaShieldAlt className="text-teal-600" />
                <span>Insurance & Emergency Contact</span>
              </h4>
              <p className="text-xs font-semibold text-slate-800">{patient.insuranceDetails}</p>
              <p className="text-xs text-slate-500 mt-2">
                <strong className="text-slate-700">Emergency:</strong> {patient.emergencyContact}
              </p>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 mb-2">Attached Medical Records & Lab Reports</h4>
            {patient.documents && patient.documents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {patient.documents.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-white border border-slate-200 hover:border-teal-500 rounded-xl flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      {doc.type?.includes('pdf') ? (
                        <FaFilePdf className="text-xl text-rose-500 shrink-0" />
                      ) : (
                        <FaFileImage className="text-xl text-teal-600 shrink-0" />
                      )}
                      <div className="truncate text-xs">
                        <p className="font-semibold text-slate-800 group-hover:text-teal-700 truncate">
                          {doc.name}
                        </p>
                        <span className="text-[10px] text-slate-400">{doc.size}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-teal-600 font-bold bg-teal-50 px-2 py-0.5 rounded-md">
                      Open &rarr;
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                No lab reports or documents uploaded for this patient yet.
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs">
        <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2 mb-3">
          <FaMapMarkerAlt className="text-teal-600" />
          <span>Patient Residential Location on OpenStreetMap</span>
        </h3>
        <div className="h-64 rounded-2xl overflow-hidden border border-slate-200">
          <MapContainer
            center={[patient.lat || 12.9784, patient.lng || 77.6408]}
            zoom={13}
            style={{ width: '100%', height: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[patient.lat || 12.9784, patient.lng || 77.6408]} icon={patientIcon}>
              <Popup>
                <div className="text-xs font-semibold text-slate-800">
                  {patient.name}
                  <br />
                  <span className="text-[10px] text-slate-500 font-normal">{patient.address}</span>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
      <FileUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadComplete={handleUploadComplete}
        title={`Upload Medical Document for ${patient.name}`}
      />
    </div>
  );
};
export default PatientDetailPage;