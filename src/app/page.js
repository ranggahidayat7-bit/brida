'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulasi loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {isLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-gray-300"></div>
        </div>
      ) : (
        <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-screen">
          <div className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Sistem Presensi BRIDA
                </h1>
                <p className="text-sm font-semibold tracking-wide text-gray-700 uppercase mb-4">
                  Badan Riset dan Inovasi Daerah Kota Semarang
                </p>
                <p className="text-base md:text-lg text-gray-600 max-w-3xl mb-8">
                  Sistem presensi dengan teknologi pengenalan wajah untuk kehadiran yang lebih akurat, efisien, dan aman.  
                  Dirancang khusus untuk mendukung aktivitas di lingkungan BRIDA Kota Semarang.
                </p>
                <div className="space-y-4">
                  <Link href="/login">
                    <button className="w-full bg-rose-500 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 hover:bg-rose-600 flex items-center justify-center">
                      <span>Masuk</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </Link>
                  <br></br>
                  <Link href="/register">
                    <button className="w-full bg-transparent text-gray-900 font-semibold py-3 px-6 rounded-lg border-2 border-gray-500 transition duration-300 transform hover:scale-105 hover:bg-gray-50 flex items-center justify-center">
                      <span>Daftar Akun</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </Link>
                </div>
              </div>
              <div className="md:w-1/2 relative">
                <div className="h-64 md:h-full bg-gradient-to-r from-rose-50 to-rose-200 p-8 flex items-center justify-center">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="relative text-center">
                      <div className="w-40 h-40 mx-auto bg-white rounded-3xl flex items-center justify-center shadow-2xl border border-rose-100/80 overflow-hidden relative p-3">
                        <Image
                          src="/images/brida.png"
                          alt="Logo BRIDA Kota Semarang"
                          width={140}
                          height={140}
                          className="object-contain"
                          priority
                        />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-gray-900 leading-normal">
                        Presensi Digital BRIDA
                      </h3>
                      <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                        Presensi peserta magang BRIDA Kota Semarang dengan pemindaian wajah, cepat dan mudah digunakan setiap hari.
                      </p>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-rose-200 rounded-full opacity-40"></div>
                    <div className="absolute -top-6 -left-6 w-20 h-20 bg-rose-100 rounded-full opacity-40"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-4 text-center text-gray-600 text-sm">
              <p>© {new Date().getFullYear()} Sistem Presensi BRIDA Kota Semarang. Semua hak dilindungi.</p>
            </div>
          </div>

          
        </div>
      )}
    </main>
  );
}