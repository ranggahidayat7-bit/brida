import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'TA',
  api_key: process.env.CLOUDINARY_API_KEY || '653261726995151',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'W902APRZcGFzNUq0BkARsSI4Y-E',
});

export default cloudinary;

// Helper function untuk upload file ke Cloudinary
export async function uploadToCloudinary(fileBuffer, folder, publicId) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        public_id: publicId,
        resource_type: 'auto', // Auto-detect: image, video, raw (PDF, DOC, etc)
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
}

// Helper function untuk delete file dari Cloudinary
export async function deleteFromCloudinary(publicId) {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
    throw error;
  }
}

// Helper function untuk extract public_id dari URL Cloudinary
export function extractPublicIdFromUrl(url) {
  if (!url) return null;
  
  // Format URL Cloudinary: https://res.cloudinary.com/{cloud_name}/{resource_type}/upload/{version}/{public_id}.{format}
  // Atau: https://res.cloudinary.com/{cloud_name}/image/upload/v1234567890/folder/filename.jpg
  try {
    const urlParts = url.split('/upload/');
    if (urlParts.length > 1) {
      const afterUpload = urlParts[1];
      // Remove version (v1234567890/)
      const withoutVersion = afterUpload.replace(/^v\d+\//, '');
      // Remove extension
      const publicId = withoutVersion.replace(/\.[^/.]+$/, '');
      return publicId;
    }
  } catch (error) {
    console.error('Error extracting public_id:', error);
  }
  
  return null;
}

