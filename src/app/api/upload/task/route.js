import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export async function POST(request) {
  try {
    // Check auth
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    // Get the form data
    const formData = await request.formData();
    const file = formData.get('file');
    
    // Validate file
    if (!file) {
      return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
    }
    
    // Check file type - allow PDF, DOC, DOCX, images, etc
    const fileType = file.type;
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
      'image/jpg',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/zip',
      'application/x-zip-compressed',
    ];
    
    if (!allowedTypes.includes(fileType)) {
      return NextResponse.json({ 
        success: false,
        message: 'File type tidak didukung. Gunakan PDF, DOC, DOCX, Excel, ZIP, atau gambar' 
      }, { status: 400 });
    }
    
    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ 
        success: false,
        message: 'File terlalu besar (maksimal 10MB)' 
      }, { status: 400 });
    }
    
    // Get file extension
    const originalName = file.name;
    const fileExtension = originalName.split('.').pop();
    
    // Create unique filename
    const fileName = `task-${session.user.id}-${Date.now()}.${fileExtension}`;
    
    // Create uploads/tasks directory if it doesn't exist
    const uploadDir = join(process.cwd(), 'public', 'uploads', 'tasks');
    
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }
    
    // Convert the file to a Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Write the file to the server
    const filePath = join(uploadDir, fileName);
    await writeFile(filePath, buffer);
    
    // Create file URL
    const fileUrl = `/uploads/tasks/${fileName}`;
    
    // Return success response
    return NextResponse.json({
      success: true,
      fileUrl: fileUrl,
      fileName: originalName,
      message: 'File tugas berhasil diupload'
    });
  } catch (error) {
    console.error('Error processing upload:', error);
    return NextResponse.json({
      success: false,
      message: 'Server error processing upload'
    }, { status: 500 });
  }
}

