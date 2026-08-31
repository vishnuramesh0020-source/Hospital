const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; 
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
];
export const cloudinaryService = {
  validateFile: (file) => {
    if (!file) {
      return { valid: false, error: 'No file selected.' };
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return {
        valid: false,
        error: `File size (${(file.size / (1024 * 1024)).toFixed(2)}MB) exceeds maximum limit of 5MB.`,
      };
    }
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return {
        valid: false,
        error: 'Invalid file format. Only JPG, PNG, WEBP, and PDF documents are allowed.',
      };
    }
    return { valid: true, error: null };
  },
  uploadFile: async (file, onProgress = () => {}) => {
    const validation = cloudinaryService.validateFile(file);
    if (!validation.valid) {
      throw new Error(validation.error);
    }
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
    onProgress(20);
    await new Promise((resolve) => setTimeout(resolve, 200));
    onProgress(60);
    if (cloudName && uploadPreset) {
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);
        const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
          method: 'POST',
          body: formData,
        });
        if (!response.ok) {
          throw new Error('Cloudinary upload failed');
        }
        const data = await response.json();
        onProgress(100);
        return {
          id: data.public_id || `doc-${Date.now()}`,
          name: file.name,
          url: data.secure_url,
          format: data.format || file.type.split('/')[1],
          size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
          type: file.type,
          uploadedAt: new Date().toISOString(),
        };
      } catch (err) {
        console.warn('Cloudinary API upload failed or unconfigured, falling back to local object URL:', err);
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
    onProgress(100);
    const objectUrl = URL.createObjectURL(file);
    return {
      id: `doc-${Date.now()}`,
      name: file.name,
      url: objectUrl,
      format: file.type.includes('pdf') ? 'pdf' : 'image',
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      type: file.type,
      uploadedAt: new Date().toISOString(),
    };
  },
};
export default cloudinaryService;