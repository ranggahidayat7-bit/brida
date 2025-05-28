import { unlink } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';

/**
 * Menghapus file dari server
 * @param {string} filePath - Path relatif file dari public (e.g., /uploads/profiles/image.jpg)
 * @returns {Promise<boolean>} - True jika berhasil atau file tidak ada, false jika gagal
 */
export async function deleteFile(filePath) {
  try {
    // Skip if file path is empty or invalid
    if (!filePath || typeof filePath !== 'string' || !filePath.startsWith('/uploads/')) {
      return true;
    }
    
    // Convert to full system path
    const fullPath = join(process.cwd(), 'public', filePath);
    
    // Check if file exists
    if (!existsSync(fullPath)) {
      console.log('File not found for deletion:', filePath);
      return true;
    }
    
    // Delete the file
    await unlink(fullPath);
    console.log('File deleted successfully:', filePath);
    return true;
  } catch (error) {
    console.error('Error deleting file:', error);
    return false;
  }
}

/**
 * Menghapus semua file yang terkait dengan user
 * @param {Object} user - User object dari database
 * @returns {Promise<void>}
 */
export async function deleteUserFiles(user) {
  if (!user) return;
  
  const filesToDelete = [];
  
  // Add profile image if exists
  if (user.profileImage && user.profileImage !== '') {
    filesToDelete.push(user.profileImage);
  }
  
  // Add application letter if exists
  if (user.applicationLetter && user.applicationLetter !== '') {
    filesToDelete.push(user.applicationLetter);
  }
  
  // Add any other user-related files here
  
  // Delete all files
  for (const filePath of filesToDelete) {
    await deleteFile(filePath);
  }
} 