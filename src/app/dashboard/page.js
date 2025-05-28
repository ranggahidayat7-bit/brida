'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { motion } from 'framer-motion';
import DashboardNavbar from './components/Navbar';
import DashboardSidebar from './components/Sidebar';

// Komponen StatusCard dengan animasi hover
const StatusCard = ({ title, value, icon, status }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center mb-2">
        <div className={cn(
          "p-2 rounded-full mr-3",
          status === 'present' ? "bg-green-100 text-green-600" :
          status === 'late' ? "bg-yellow-100 text-yellow-600" :
          title === "Check-in" ? "bg-blue-100 text-blue-600" :
          title === "Check-out" ? "bg-purple-100 text-purple-600" :
          "bg-gray-100 text-gray-600"
        )}>
          {icon}
        </div>
        <h4 className="text-sm font-medium text-gray-700">{title}</h4>
      </div>
      <p className={cn(
        "text-xl font-bold",
        status === 'present' ? "text-green-600" :
        status === 'late' ? "text-yellow-600" :
        status === 'absent' ? "text-red-600" :
        "text-gray-800"
      )}>{value}</p>
    </motion.div>
  );
};

// Komponen QuickLinkCard dengan efek hover 3D
const QuickLinkCard = ({ title, description, href, icon }) => {
  return (
    <Link href={href}>
      <motion.div 
        className="group relative bg-white rounded-2xl p-6 shadow-lg overflow-hidden border border-gray-100 h-full"
        whileHover={{ 
          scale: 1.02,
          rotateY: 5,
          rotateX: -5,
          transition: { duration: 0.2 }
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Sparkle effects */}
        <div className="absolute top-0 right-0 -mt-3 -mr-3 w-24 h-24 bg-primary-100 rounded-full opacity-0 group-hover:opacity-20 transition-all duration-300 transform group-hover:scale-150"></div>
        
        <div className="relative z-10">
          <div className="flex items-center mb-3">
            <div className="p-2 bg-primary-100 text-primary-600 rounded-lg mr-3">
              {icon}
            </div>
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          </div>
          <p className="text-gray-600">{description}</p>
          
          <div className="mt-4 flex items-center text-primary-500 font-medium">
            <span>Lihat detail</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default function Dashboard() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Menentukan status check-in dan check-out berdasarkan data presensi hari ini
  const isCheckedIn = todayAttendance?.checkInTime ? true : false;
  const isCheckedOut = todayAttendance?.checkOutTime ? true : false;

  // Update waktu setiap detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Ambil data presensi hari ini
  useEffect(() => {
    if (session) {
      fetchTodayAttendance();
      setLoading(false);
    }
  }, [session]);

  const fetchTodayAttendance = async () => {
    try {
      const response = await fetch('/api/attendance/today');
      if (response.ok) {
        const data = await response.json();
        setTodayAttendance(data.attendance);
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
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
    <>
      <DashboardNavbar />
      <div className="pt-24 pb-10 px-4 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">
          {/* Sidebar hanya ditampilkan pada tampilan mobile */}
          <div className="lg:hidden">
            <DashboardSidebar />
          </div>
          
          <div className="flex-1">
            {/* Welcome Card with Meteor Effect */}
            <motion.div 
              className="relative overflow-hidden bg-white rounded-2xl shadow-xl mb-8 card-hover-effect"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="meteor-effect">
                {[...Array(5)].map((_, i) => (
                  <div 
                    key={i} 
                    className="meteor" 
                    style={{
                      top: `${Math.random() * 80}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 5}s`,
                    }}
                  />
                ))}
              </div>
              <div className="relative z-10 p-8">
                <motion.h1 
                  className="text-3xl font-bold mb-2 text-gradient"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  Selamat Datang!
                </motion.h1>
                <motion.p 
                  className="text-xl mb-2 text-gray-800"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  {session?.user?.name || 'User'}
                </motion.p>
                <motion.p 
                  className="text-gray-600 mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  {currentTime.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </motion.p>
                <motion.div 
                  className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-700"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {currentTime.toLocaleTimeString('id-ID')}
                </motion.div>
              </div>
            </motion.div>

            {/* Attendance Card */}
            <motion.div 
              className="bg-white rounded-2xl shadow-lg p-8 mb-8 card-hover-effect"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Presensi Hari Ini
              </h2>

              {/* Check-in/Check-out Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* Check-in Button */}
                {!isCheckedIn && (
                  <Link href="/check-in" className="w-full">
                    <motion.div
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-md border border-blue-400 shadow-sm flex items-center justify-center space-x-3 transition-all duration-300"
                      whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(59, 130, 246, 0.3)" }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                        <polyline points="10 17 15 12 10 7" />
                        <line x1="15" y1="12" x2="3" y2="12" />
                      </svg>
                      <span>Check-in</span>
                    </motion.div>
                  </Link>
                )}

                {/* Check-out Button */}
                {isCheckedIn && !isCheckedOut && (
                  <Link href="/check-out" className="w-full">
                    <motion.div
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
                    </motion.div>
                  </Link>
                )}
              </div>

              {todayAttendance && (
                <motion.div 
                  className="border-t border-gray-100 pt-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Detail Presensi:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <StatusCard 
                      title="Check-in" 
                      value={todayAttendance.checkInTime 
                        ? new Date(todayAttendance.checkInTime).toLocaleTimeString('id-ID') 
                        : '-'}
                      icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      }
                    />
                    <StatusCard 
                      title="Check-out" 
                      value={todayAttendance.checkOutTime 
                        ? new Date(todayAttendance.checkOutTime).toLocaleTimeString('id-ID') 
                        : '-'}
                      icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      }
                    />
                    <StatusCard 
                      title="Status" 
                      value={
                        todayAttendance.status === 'present' ? 'Hadir' : 
                        todayAttendance.status === 'late' ? 'Terlambat' : 'Tidak Hadir'
                      }
                      icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      }
                      status={todayAttendance.status}
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}