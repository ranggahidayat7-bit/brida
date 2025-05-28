import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';
import User from '@/models/User';
import dbConnect from '@/lib/dbConnect';
import { deleteFile } from '@/lib/fileHelper';

export async function POST(request) {
  try {
    // Check auth
    const session = await getServerSession(authOptions);
    if (!session) {
      console.log('Unauthorized: No session found');
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    console.log('Session user:', session.user);

    // Connect to DB
    await dbConnect();
    console.log('Connected to database');
    
    // Get the form data
    const formData = await request.formData();
    const file = formData.get('file');
    
    // Validate file
    if (!file) {
      console.log('No file found in request');
      return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
    }
    
    console.log('File received:', file.name, file.type, file.size);
    
    // Check file type
    const fileType = file.type;
    if (!fileType.startsWith('image/')) {
      console.log('Invalid file type:', fileType);
      return NextResponse.json({ message: 'File must be an image' }, { status: 400 });
    }
    
    // Check file size (max 3MB)
    if (file.size > 3 * 1024 * 1024) {
      console.log('File too large:', file.size);
      return NextResponse.json({ message: 'File too large (max 3MB)' }, { status: 400 });
    }
    
    // Get file extension
    const fileExtension = fileType.split('/')[1];
    
    // Create unique filename
    const fileName = `profile-${session.user.id}-${Date.now()}.${fileExtension}`;
    
    // Create uploads/profiles directory if it doesn't exist
    const uploadDir = join(process.cwd(), 'public', 'uploads', 'profiles');
    console.log('Upload directory:', uploadDir);
    
    if (!existsSync(uploadDir)) {
      console.log('Creating upload directory...');
      await mkdir(uploadDir, { recursive: true });
    }
    
    try {
      // Dapatkan user dari database
      const user = await User.findById(session.user.id);
      if (!user) {
        console.log('User not found:', session.user.id);
        return NextResponse.json({
          success: false,
          message: 'User not found'
        }, { status: 404 });
      }
      
      // Simpan path file lama untuk dihapus nanti
      const oldProfileImage = user.profileImage;
      
      // Convert the file to a Buffer
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      // Write the file to the server
      const filePath = join(uploadDir, fileName);
      console.log('Writing file to:', filePath);
      await writeFile(filePath, buffer);
      
      // Create file URL
      const fileUrl = `/uploads/profiles/${fileName}`;
      
      // Update user profile in database
      user.profileImage = fileUrl;
      await user.save();
      console.log('User profile updated with new image:', fileUrl);
      
      // Hapus file lama jika ada dan bukan file default
      if (oldProfileImage && oldProfileImage !== '' && !oldProfileImage.includes('default-avatar')) {
        await deleteFile(oldProfileImage);
      }
      
      // Return success response
      return NextResponse.json({
        success: true,
        fileUrl: fileUrl,
        message: 'Image uploaded successfully'
      });
    } catch (error) {
      console.error('Error saving file:', error);
      return NextResponse.json({
        success: false,
        message: 'Failed to save file to server'
      }, { status: 500 });
    }
  } catch (error) {
    console.error('Error processing upload:', error);
    return NextResponse.json({
      success: false,
      message: 'Server error processing upload'
    }, { status: 500 });
  }
} 