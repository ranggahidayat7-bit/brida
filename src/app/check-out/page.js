'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import FaceRecognition from '@/components/FaceRecognition';
import Link from 'next/link';

export default function CheckOut() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [showFaceRecognition, setShowFaceRecognition] = useState(false);
  
  useEffect(() => {
    if (session) {
      setLoading(false);
    }
  }, [session]);

  // Handle check-out
  const handleCheckOut = async () => {
    try {
      const response = await fetch('/api/attendance/check-out', {
        method: 'POST',
      });

      if (response.ok) {
        const data = await response.json();
        alert('Check-out berhasil!');
        router.push('/dashboard');
      } else {
        const error = await response.json();
        alert(error.message || 'Gagal melakukan check-out');
      }
    } catch (error) {
      console.error('Error during check-out:', error);
      alert('Terjadi kesalahan saat check-out');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <div className="flex flex-col items-center">
          <div className="relative h-16 w-16">
            <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-primary-500 animate-spin"></div>
          </div>
          <p className="mt-4 text-lg font-medium text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href="/dashboard">
            <div className="flex items-center space-x-2 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-gray-800 font-medium">Kembali ke Dashboard</span>
            </div>
          </Link>
          <div className="text-gray-800 font-medium">
            {session?.user?.name || 'User'}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="max-w-lg w-full">
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Check-out Kehadiran</h1>
            
            {showFaceRecognition ? (
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-center text-gray-800">
                  Check-out dengan Face Recognition
                </h3>
                
                {/* Brightness Warning */}
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-md">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-yellow-700 font-medium">
                        Penting: Pastikan kecerahan layar Anda diatur maksimal untuk hasil pengenalan wajah yang optimal.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <FaceRecognition 
                    mode="verify" 
                    purpose="check-out"
                    onSuccess={handleCheckOut} 
                  />
                </div>
                
                <div className="mt-6 flex justify-center">
                  <motion.button
                    onClick={() => setShowFaceRecognition(false)}
                    className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-md border border-gray-200 hover:bg-gray-200 transition-colors flex items-center space-x-2 shadow-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    <span>Batal</span>
                  </motion.button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <p className="text-gray-600 mb-8 text-center">
                  Silakan lakukan check-out untuk mencatat waktu pulang Anda hari ini.
                </p>
                
                <motion.button
                  onClick={() => setShowFaceRecognition(true)}
                  className="w-full bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-6 rounded-md border border-purple-400 shadow-sm flex items-center justify-center space-x-3 transition-all duration-300"
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(139, 92, 246, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  <span>Check-out</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}