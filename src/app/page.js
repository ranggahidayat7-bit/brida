'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // Mengatasi hydration mismatch dengan next-themes
    setMounted(true);

    // Simulasi loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {isLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-300 dark:border-blue-500"></div>
        </div>
      ) : (
        <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-screen">
          <div className="w-full max-w-4xl bg-white dark:bg-gray-800 shadow-2xl rounded-2xl overflow-hidden border border-blue-100 dark:border-gray-700 transition-colors duration-300">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6 leading-tight">Sistem Presensi </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mb-8">
                  Sistem presensi dengan teknologi pengenalan wajah untuk kehadiran yang lebih akurat dan efisien.
                </p>
                <div className="space-y-4">
                  <Link href="/login">
                    <button className="w-full bg-blue-500 dark:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 hover:bg-blue-600 dark:hover:bg-blue-700 flex items-center justify-center">
                      <span>Masuk</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </Link>
                  <br></br>
                  <Link href="/register">
                    <button className="w-full bg-transparent dark:bg-transparent text-blue-500 dark:text-blue-300 font-bold py-3 px-6 rounded-lg border-2 border-blue-500 dark:border-blue-400 transition duration-300 transform hover:scale-105 hover:bg-blue-50 dark:hover:bg-blue-900/30 flex items-center justify-center">
                      <span>Daftar Akun</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </Link>
                </div>
              </div>
              <div className="md:w-1/2 relative">
                <div className="h-64 md:h-full bg-gradient-to-r from-blue-200 to-blue-300 dark:from-blue-900 dark:to-blue-800 p-8 flex items-center justify-center transition-colors duration-300">
                  <div className="relative w-full h-full">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-32 h-32 mx-auto bg-white dark:bg-gray-700 rounded-full flex items-center justify-center shadow-lg transition-colors duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-blue-400 dark:text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                          </svg>
                        </div>
                        <h3 className="mt-6 text-xl font-semibold text-gray-800 dark:text-blue-300 leading-normal">Pengenalan Wajah</h3>
                        <p className="mt-2 text-gray-800 dark:text-blue-400 leading-relaxed">Teknologi modern untuk presensi yang aman</p>
                      </div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100 dark:bg-blue-900 rounded-full opacity-50"></div>
                    <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-50 dark:bg-blue-800 rounded-full opacity-50"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 dark:bg-gray-700 p-4 text-center text-gray-700 dark:text-blue-300 transition-colors duration-300">
              <p>© {new Date().getFullYear()} Sistem Presensi Modern. Semua hak dilindungi.</p>
            </div>
          </div>

          
        </div>
      )}
    </main>
  );
}