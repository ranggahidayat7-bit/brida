import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { unlink } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export async function POST(request) {
  try {
    // Cek autentikasi
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ 
        success: false, 
        message: 'Unauthorized' 
      }, { status: 401 });
    }

    // Ambil data file path dari request
    const data = await request.json();
    const { filePath } = data;
    
    // Validasi path
    if (!filePath) {
      return NextResponse.json({ 
        success: false, 
        message: 'File path is required' 
      }, { status: 400 });
    }

    // Pastikan file path valid dan berada di dalam folder uploads
    if (!filePath.startsWith('/uploads/')) {
      return NextResponse.json({ 
        success: false, 
        message: 'Invalid file path' 
      }, { status: 400 });
    }

    // Konversi path dari URL ke path file sistem
    // /uploads/profiles/file.jpg -> public/uploads/profiles/file.jpg
    const fullPath = join(process.cwd(), 'public', filePath);
    
    // Cek apakah file ada
    if (!existsSync(fullPath)) {
      // Jika file tidak ada, anggap saja berhasil
      return NextResponse.json({
        success: true,
        message: 'File not found, but operation considered successful'
      });
    }
    
    // Hapus file
    await unlink(fullPath);
    
    return NextResponse.json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting file:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to delete file: ' + error.message 
    }, { status: 500 });
  }
} 