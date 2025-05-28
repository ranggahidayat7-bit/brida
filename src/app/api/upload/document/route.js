import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { writeFile, mkdir, unlink } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';
import User from '@/models/User';
import dbConnect from '@/lib/dbConnect';

export async function POST(request) {
  try {
    // Check auth
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    // Connect to DB
    await dbConnect();
    
    // Get the form data
    const formData = await request.formData();
    const file = formData.get('file');
    
    // Validate file
    if (!file) {
      return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
    }
    
    // Check file type
    const fileType = file.type;
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!allowedTypes.includes(fileType)) {
      return NextResponse.json({ 
        success: false,
        message: 'File must be PDF, DOC or DOCX' 
      }, { status: 400 });
    }
    
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ 
        success: false,
        message: 'File too large (max 5MB)' 
      }, { status: 400 });
    }
    
    // Get file extension
    let fileExtension;
    switch(fileType) {
      case 'application/pdf':
        fileExtension = 'pdf';
        break;
      case 'application/msword':
        fileExtension = 'doc';
        break;
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        fileExtension = 'docx';
        break;
      default:
        fileExtension = 'pdf';
    }
    
    // Create unique filename
    const fileName = `application-letter-${session.user.id}-${Date.now()}.${fileExtension}`;
    
    // Create uploads/documents directory if it doesn't exist
    const uploadDir = join(process.cwd(), 'public', 'uploads', 'documents');
    
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }
    
    try {
      // Dapatkan user dari database
      const user = await User.findById(session.user.id);
      if (!user) {
        return NextResponse.json({
          success: false,
          message: 'User not found'
        }, { status: 404 });
      }
      
      // Simpan path file lama untuk dihapus nanti
      const oldApplicationLetter = user.applicationLetter;
      
      // Convert the file to a Buffer
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      // Write the file to the server
      const filePath = join(uploadDir, fileName);
      await writeFile(filePath, buffer);
      
      // Create file URL
      const fileUrl = `/uploads/documents/${fileName}`;
      
      // Update user profile in database
      user.applicationLetter = fileUrl;
      await user.save();
      
      // Hapus file lama jika ada
      if (oldApplicationLetter && oldApplicationLetter !== '') {
        try {
          const oldFilePath = join(process.cwd(), 'public', oldApplicationLetter);
          if (existsSync(oldFilePath)) {
            await unlink(oldFilePath);
            console.log('Old application letter deleted:', oldApplicationLetter);
          }
        } catch (deleteError) {
          // Hanya log error tapi tetap lanjutkan dengan return success
          console.error('Error deleting old application letter:', deleteError);
        }
      }
      
      // Return success response
      return NextResponse.json({
        success: true,
        fileUrl: fileUrl,
        message: 'Document uploaded successfully'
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