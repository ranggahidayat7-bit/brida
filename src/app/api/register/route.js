import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request) {
  try {
    const { username, email, password, name } = await request.json();

    // Validasi input
    if (!username || !email || !password || !name) {
      return NextResponse.json(
        { message: 'Semua field harus diisi' },
        { status: 400 }
      );
    }

    // Connect ke database
    await connectToDatabase();

    // Cek apakah username sudah ada
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return NextResponse.json(
        { message: 'Username sudah digunakan' },
        { status: 400 }
      );
    }

    // Cek apakah email sudah ada
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return NextResponse.json(
        { message: 'Email sudah digunakan' },
        { status: 400 }
      );
    }

    // Buat user baru
    const user = await User.create({
      username,
      email,
      password, // Password akan di-hash oleh pre-save hook di model User
      name,
      role: 'user', // Default role adalah user
    });

    // Hapus password dari response
    const newUser = {
      id: user._id,
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    return NextResponse.json(
      { message: 'User berhasil dibuat', user: newUser },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error registering user:', error);
    return NextResponse.json(
      { message: `Error detail: ${error.message}` },
      { status: 500 }
    );
  }
}