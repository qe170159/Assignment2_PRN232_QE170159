import React, { useState } from 'react';

// Optional: Image upload with Cloudinary preview
// Install: npm install cloudinary-react
// Setup: Get CLOUDINARY_NAME from https://cloudinary.com

export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const uploadImage = async (file) => {
    setUploading(true);
    setError('');

    try {
      // Using file API simulation (replace with Cloudinary for production)
      const reader = new FileReader();
      const imageUrl = await new Promise((resolve, reject) => {
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      return imageUrl;
    } catch (err) {
      setError('Failed to upload image');
      throw err;
    } finally {
      setUploading(false);
    }
  };

  return { uploadImage, uploading, error };
};

// For Cloudinary implementation:
/*
import { CldUploadWidget } from 'cloudinary-react';

<CldUploadWidget
  uploadPreset="your_upload_preset"
  onSuccess={(result) => {
    setFormData(prev => ({
      ...prev,
      image: result.info.secure_url
    }));
  }}
>
  {({ open }) => (
    <button type="button" onClick={() => open()}>
      Upload Image
    </button>
  )}
</CldUploadWidget>
*/
