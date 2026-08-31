import React, { useState } from 'react';
import { cloudinaryService } from '../../services/cloudinaryService';
import { toast } from 'react-toastify';
import {
  FaCloudUploadAlt,
  FaFilePdf,
  FaTrashAlt,
  FaCheckCircle,
  FaTimes,
  FaExclamationTriangle,
} from 'react-icons/fa';
const FileUploadModal = ({ isOpen, onClose, onUploadComplete, title = 'Upload File' }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [uploadedResult, setUploadedResult] = useState(null);
  if (!isOpen) return null;
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setError(null);
    setUploadedResult(null);
    const validation = cloudinaryService.validateFile(file);
    if (!validation.valid) {
      setError(validation.error);
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
  };
  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    setProgress(10);
    setError(null);
    try {
      const result = await cloudinaryService.uploadFile(selectedFile, (p) => setProgress(p));
      setUploadedResult(result);
      toast.success(`File "${result.name}" uploaded successfully!`);
      if (onUploadComplete) onUploadComplete(result);
    } catch (err) {
      setError(err.message || 'Upload failed');
      toast.error('File upload failed.');
    } finally {
      setUploading(false);
    }
  };
  const handleRemove = () => {
    setSelectedFile(null);
    setUploadedResult(null);
    setProgress(0);
    setError(null);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100 relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition-all"
        >
          <FaTimes />
        </button>
        <h3 className="text-base font-bold text-slate-800 mb-1">{title}</h3>
        <p className="text-xs text-slate-500 mb-4">
          Supported formats: JPG, PNG, WEBP, PDF (Max size: 5MB)
        </p>
        {error && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start space-x-2">
            <FaExclamationTriangle className="text-rose-500 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {!uploadedResult ? (
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-teal-500 transition-colors bg-slate-50/50">
            <input
              type="file"
              id="fileInput"
              accept=".jpg,.jpeg,.png,.webp,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="fileInput" className="cursor-pointer block">
              <FaCloudUploadAlt className="mx-auto text-4xl text-teal-600 mb-2" />
              <span className="text-xs font-semibold text-slate-700 block">
                {selectedFile ? selectedFile.name : 'Click to select or drag and drop file'}
              </span>
              {selectedFile && (
                <span className="text-[11px] text-slate-400 block mt-1">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              )}
            </label>
            {uploading && (
              <div className="mt-4">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                  <span>Uploading to Cloudinary...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-teal-600 h-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-teal-50/60 border border-teal-100 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3 truncate">
              {uploadedResult.type?.includes('pdf') ? (
                <FaFilePdf className="text-3xl text-rose-500 shrink-0" />
              ) : (
                <img
                  src={uploadedResult.url}
                  alt={uploadedResult.name}
                  className="w-12 h-12 rounded-lg object-cover ring-1 ring-teal-200 shrink-0"
                />
              )}
              <div className="truncate">
                <p className="text-xs font-semibold text-slate-800 truncate">{uploadedResult.name}</p>
                <p className="text-[10px] text-teal-700">{uploadedResult.size}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FaCheckCircle className="text-emerald-500 text-lg" />
              <button
                onClick={handleRemove}
                className="p-2 text-rose-500 hover:bg-rose-100 rounded-lg text-xs"
                title="Remove file"
              >
                <FaTrashAlt />
              </button>
            </div>
          </div>
        )}
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          {!uploadedResult && (
            <button
              onClick={handleUpload}
              disabled={!selectedFile || uploading}
              className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 disabled:opacity-50 transition-colors shadow-xs"
            >
              {uploading ? 'Uploading...' : 'Upload Now'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
export default FileUploadModal;