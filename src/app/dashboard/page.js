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
      <>
        <DashboardNavbar />
        <div className="flex items-center justify-center h-screen bg-gray-50 pt-24">
          <div className="flex flex-col items-center">
            <div className="relative h-16 w-16">
              <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-rose-500 animate-spin"></div>
            </div>
            <p className="mt-4 text-lg font-medium text-gray-600">Memuat dashboard...</p>
          </div>
        </div>
      </>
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

              {/* Check-in/Check-out Buttons with Detail - Side by Side Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
                {/* Check-in Card - Compact */}
                {!isCheckedIn && (
                  <Link href="/check-in" className="group lg:col-span-4">
                    <motion.div
                      className="relative overflow-hidden rounded-3xl shadow-2xl aspect-[3/4] lg:aspect-square"
                      whileHover={{ 
                        scale: 1.05,
                        rotate: -2,
                        transition: { type: "spring", stiffness: 300, damping: 15 }
                      }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, type: "spring" }}
                    >
                      {/* Background Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-rose-400 via-red-500 to-rose-600" />
                      
                      {/* Animated Mesh Gradient */}
                      <motion.div 
                        className="absolute inset-0 opacity-30"
                        style={{
                          background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                        }}
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                      
                      {/* Decorative Elements */}
                      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-rose-300/20 rounded-full blur-3xl" />
                      
                      {/* Content */}
                      <div className="relative h-full p-8 flex flex-col justify-between">
                        {/* Top Section - Icon */}
                        <div className="flex justify-between items-start">
                          <motion.div 
                            className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.8, type: "spring" }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                            </svg>
                          </motion.div>
                          
                          {/* Pulse Indicator */}
                          <motion.div 
                            className="w-3 h-3 bg-white rounded-full"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [1, 0.5, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          />
                        </div>
                        
                        {/* Bottom Section - Text */}
                        <div>
                          <motion.h3 
                            className="text-white font-bold text-2xl mb-2 tracking-tight"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            Check-in
                          </motion.h3>
                          <motion.p 
                            className="text-white/90 text-sm font-medium mb-4"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            Mulai Kehadiran Anda
                          </motion.p>
                          
                          {/* Arrow Button */}
                          <motion.div 
                            className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl group-hover:bg-white/30 transition-colors"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </motion.div>
                        </div>
                      </div>
                      
                      {/* Bottom Glow */}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                    </motion.div>
                  </Link>
                )}

                {/* Check-out Card - Compact */}
                {isCheckedIn && !isCheckedOut && (
                  <Link href="/check-out" className="group lg:col-span-4">
                    <motion.div
                      className="relative overflow-hidden rounded-3xl shadow-2xl aspect-[3/4] lg:aspect-square"
                      whileHover={{ 
                        scale: 1.05,
                        rotate: 2,
                        transition: { type: "spring", stiffness: 300, damping: 15 }
                      }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, type: "spring", delay: 0.1 }}
                    >
                      {/* Background Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-rose-500 to-red-600" />
                      
                      {/* Animated Mesh Gradient */}
                      <motion.div 
                        className="absolute inset-0 opacity-30"
                        style={{
                          background: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                        }}
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1
                        }}
                      />
                      
                      {/* Decorative Elements */}
                      <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-300/20 rounded-full blur-3xl" />
                      
                      {/* Content */}
                      <div className="relative h-full p-8 flex flex-col justify-between">
                        {/* Top Section - Icon */}
                        <div className="flex justify-between items-start">
                          <motion.div 
                            className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl"
                            whileHover={{ rotate: -360 }}
                            transition={{ duration: 0.8, type: "spring" }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                          </motion.div>
                          
                          {/* Pulse Indicator */}
                          <motion.div 
                            className="w-3 h-3 bg-white rounded-full"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [1, 0.5, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: 0.5
                            }}
                          />
                        </div>
                        
                        {/* Bottom Section - Text */}
                        <div>
                          <motion.h3 
                            className="text-white font-bold text-2xl mb-2 tracking-tight"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            Check-out
                          </motion.h3>
                          <motion.p 
                            className="text-white/90 text-sm font-medium mb-4"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                          >
                            Akhiri Kehadiran Anda
                          </motion.p>
                          
                          {/* Arrow Button */}
                          <motion.div 
                            className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl group-hover:bg-white/30 transition-colors"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                          >
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </motion.div>
                        </div>
                      </div>
                      
                      {/* Bottom Glow */}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                    </motion.div>
                  </Link>
                )}

                {/* Detail Presensi - Side by Side */}
                <motion.div 
                  className="lg:col-span-8"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <div className="bg-white rounded-3xl shadow-xl p-6 h-full border-2 border-gray-100">
                    <div className="flex items-center space-x-2 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">Detail Presensi</h3>
                    </div>
                    
                    {todayAttendance ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                    ) : (
                      <div className="flex flex-col items-center justify-center py-8 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <p className="text-gray-500 text-sm">Belum ada data presensi hari ini</p>
                        <p className="text-gray-400 text-xs mt-1">Silakan check-in untuk memulai</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Quick Links Section */}
            <motion.div 
              className="bg-white rounded-2xl shadow-lg p-8 card-hover-effect"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Akses Cepat
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <QuickLinkCard 
                  title="Upload Tugas" 
                  description="Upload tugas baru untuk direview admin"
                  href="/dashboard/tasks"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  }
                />
                <QuickLinkCard 
                  title="Lihat Tugas Saya" 
                  description="Lihat status dan komentar tugas yang sudah diupload"
                  href="/dashboard/tasks"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                />
                <QuickLinkCard 
                  title="Riwayat Presensi" 
                  description="Lihat riwayat presensi Anda"
                  href="/dashboard/history"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                />
                <QuickLinkCard 
                  title="Profil Saya" 
                  description="Kelola informasi profil Anda"
                  href="/dashboard/profile"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}