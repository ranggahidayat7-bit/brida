'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function FaceRecognition({ onSuccess, mode = 'verify', purpose = 'check-in' }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDetecting, setIsDetecting] = useState(false);
  const [message, setMessage] = useState('Memuat model pengenalan wajah...');
  const [faceMatcher, setFaceMatcher] = useState(null);
  const [detectionStatus, setDetectionStatus] = useState('idle'); // idle, success, error
  const [confidence, setConfidence] = useState(0);
  const [faceapi, setFaceapi] = useState(null);

  // Load model face-api.js
  useEffect(() => {
    // Pastikan kode hanya dijalankan di browser
    if (typeof window === 'undefined') return;

    const loadModels = async () => {
      setIsLoading(true);
      setMessage('Memuat model pengenalan wajah...');

      try {
        // Import face-api.js secara dinamis
        const faceapiModule = await import('face-api.js');
        setFaceapi(faceapiModule);

        // Tentukan path ke model
        const MODEL_URL = '/models';

        // Load model yang diperlukan
        await Promise.all([
          faceapiModule.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
          faceapiModule.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapiModule.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
        ]);

        // Jika mode verifikasi, load data wajah pengguna
        if (mode === 'verify') {
          await loadFaceData(faceapiModule);
        }

        setMessage('Model berhasil dimuat. Siap mendeteksi wajah.');
      } catch (error) {
        console.error('Error loading models:', error);
        setMessage('Gagal memuat model. Silakan refresh halaman.');
        setDetectionStatus('error');
      } finally {
        setIsLoading(false);
      }
    };

    loadModels();

    // Cleanup
    return () => {
      stopCamera();
    };
  }, [mode]);

  // Load data wajah pengguna dari server
  const loadFaceData = async (faceapiInstance) => {
    try {
      const response = await fetch('/api/face/get-data');

      if (!response.ok) {
        console.error('Response not OK:', await response.text());
        throw new Error('Gagal mengambil data wajah');
      }

      const data = await response.json();

      if (!data.faceData) {
        setMessage('Data wajah tidak ditemukan. Silakan daftar wajah terlebih dahulu.');
        return;
      }

      // Buat face matcher dari data yang disimpan
      const labeledDescriptors = new faceapiInstance.LabeledFaceDescriptors(
        'user',
        [new Float32Array(data.faceData)]
      );

      // Gunakan threshold 0.3 untuk 70% confidence (karena confidence = 1 - distance)
      const matcher = new faceapiInstance.FaceMatcher(labeledDescriptors, 0.3);
      setFaceMatcher(matcher);

    } catch (error) {
      console.error('Error loading face data:', error);
      setMessage('Gagal memuat data wajah. Silakan refresh halaman.');
      setDetectionStatus('error');
    }
  };

  // Detect face - simplified without blink detection
  const detectFace = async () => {
    if (!videoRef.current || !canvasRef.current || !videoRef.current.readyState === 4 || !faceapi) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    // Set dimensi canvas sesuai video
    const displaySize = { width: video.width, height: video.height };
    faceapi.matchDimensions(canvas, displaySize);

    try {
      // Ubah parameter deteksi untuk meningkatkan sensitivitas dan keamanan
      const detectionOptions = new faceapi.SsdMobilenetv1Options({
        minConfidence: 0.9, // Tingkatkan minimal confidence dari 0.3 ke 0.5
        maxResults: 1 // Batasi hasil deteksi
      });

      // Deteksi wajah dengan parameter yang diubah
      const detections = await faceapi.detectAllFaces(video, detectionOptions)
        .withFaceLandmarks()
        .withFaceDescriptors();

      // Resize hasil deteksi ke ukuran tampilan
      const resizedDetections = faceapi.resizeResults(detections, displaySize);

      // Clear canvas
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Gambar hasil deteksi dengan warna yang lebih menarik
      if (resizedDetections.length > 0) {
        // Kustomisasi tampilan deteksi
        ctx.strokeStyle = '#0073f5';
        ctx.lineWidth = 3;

        resizedDetections.forEach(detection => {
          const box = detection.detection.box;
          ctx.beginPath();
          ctx.rect(box.x, box.y, box.width, box.height);
          ctx.stroke();

          // Tambahkan efek glow
          ctx.shadowColor = '#0073f5';
          ctx.shadowBlur = 15;
          ctx.strokeStyle = 'rgba(0, 115, 245, 0.7)';
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      }

      // Proses berdasarkan mode - langsung proses tanpa liveness check
      if (mode === 'register' && detections.length > 0) {
        // Mode registrasi: simpan data wajah
        handleRegisterFace(detections[0].descriptor);
      } else if (mode === 'verify' && detections.length > 0 && faceMatcher) {
        // Mode verifikasi: verifikasi wajah
        handleVerifyFace(detections[0], faceMatcher);
      } else if (detections.length === 0) {
        setMessage('Tidak ada wajah terdeteksi. Posisikan wajah Anda di tengah frame.');
        setConfidence(0); // Reset confidence when no face is detected
      } else if (detections.length > 1) {
        setMessage('Terdeteksi lebih dari satu wajah. Pastikan hanya wajah Anda yang terlihat.');
      } else if (mode === 'verify') {
        setMessage(`Posisikan wajah Anda di tengah frame untuk ${purpose === 'check-in' ? 'check-in' : 'check-out'}`);
      }

    } catch (error) {
      console.error('Error during face detection:', error);
    }

    // Lanjutkan deteksi jika masih dalam mode deteksi
    if (isDetecting) {
      requestAnimationFrame(detectFace);
    }
  };

  // Handle registrasi wajah
  const handleRegisterFace = async (descriptor) => {
    try {
      setIsDetecting(false);
      setMessage('Menyimpan data wajah...');

      // Tambahkan indikator loading yang lebih jelas
      setDetectionStatus('loading'); // Tambahkan status loading baru

      // Konversi descriptor ke array biasa untuk dikirim ke server
      const descriptorArray = Array.from(descriptor);

      const response = await fetch('/api/face/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ faceData: descriptorArray }),
      });

      if (!response.ok) {
        throw new Error('Gagal menyimpan data wajah');
      }

      setMessage('Data wajah berhasil disimpan!');
      setDetectionStatus('success');

      // Explicitly stop the camera
      stopCamera();

      // Panggil callback onSuccess dengan sedikit delay untuk memastikan pesan ditampilkan
      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        }
      }, 1500);

    } catch (error) {
      console.error('Error saving face data:', error);
      setMessage('Gagal menyimpan data wajah. Silakan coba lagi.');
      setDetectionStatus('error');
    }
  };

  // Handle verifikasi wajah dengan threshold yang lebih ketat
  const handleVerifyFace = async (detection, matcher) => {
    // Match wajah yang terdeteksi dengan data yang tersimpan
    const match = matcher.findBestMatch(detection.descriptor);
    const confidenceScore = (1 - match.distance).toFixed(2);
    setConfidence(parseFloat(confidenceScore));

    // Ubah threshold menjadi lebih ketat (dari 0.7 menjadi 0.3)
    // Nilai threshold ini = minimal 70% confidence
    if (match.label === 'user' && match.distance <= 0.3) {
      // Wajah terverifikasi
      setIsDetecting(false);
      setMessage('Wajah terverifikasi!');
      setDetectionStatus('success');

      // Explicitly stop the camera
      stopCamera();

      // Panggil callback onSuccess
      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        }
      }, 1500);
    } else {
      // Wajah tidak cocok - tambahkan pesan yang lebih jelas
      if (match.distance > 0.3 && match.distance < 0.6) {
        setMessage(`Verifikasi gagal. Kemiripan wajah terlalu rendah. Pastikan pencahayaan baik dan posisi wajah tepat. (Confidence: ${confidenceScore}%)`);
      } else {
        setMessage(`Verifikasi gagal. Wajah tidak cocok dengan data yang terdaftar. (Confidence: ${confidenceScore}%)`);
      }
      setDetectionStatus('error');
    }
  };

  // Event handler saat video siap
  const handleVideoPlay = () => {
    requestAnimationFrame(detectFace);
  };

  // Add a dedicated function to stop the camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      console.log('Camera stopped');
    }
  };

  // Reset state when starting camera
  const startVideo = async () => {
    setIsDetecting(true);
    setMessage('Memulai kamera...');
    setDetectionStatus('idle');

    try {
      // Periksa apakah navigator.mediaDevices tersedia
      if (typeof navigator !== 'undefined' && navigator.mediaDevices) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setMessage(mode === 'register' ? 'Posisikan wajah Anda di tengah frame' : 'Mendeteksi wajah...');
        }
      } else {
        throw new Error('Browser tidak mendukung akses kamera atau diakses melalui HTTP (bukan HTTPS)');
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      let errMsg = 'Gagal mengakses kamera. Pastikan kamera terhubung dan izin diberikan.';
      if (error.name === 'NotAllowedError') {
        errMsg = 'Akses kamera ditolak. Silakan izinkan akses kamera di browser.';
      } else if (error.name === 'NotFoundError') {
        errMsg = 'Tidak ada kamera yang terdeteksi. Pastikan kamera terhubung.';
      } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError' || error.message?.toLowerCase().includes('device in use')) {
        errMsg = 'Kamera sedang digunakan aplikasi lain. Tutup aplikasi lain yang menggunakan kamera, lalu coba lagi.';
      }
      setMessage(errMsg);
      setIsDetecting(false);
      setDetectionStatus('error');
    }
  };

  // Di bagian return
  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      {typeof navigator === 'undefined' || (typeof navigator !== 'undefined' && !navigator.mediaDevices) ? (
        <div className="p-6 bg-red-50 text-red-700 rounded-lg text-center">
          <h3 className="text-xl font-bold mb-2">Browser Tidak Didukung</h3>
          <p>Fitur ini memerlukan browser modern dengan akses kamera. Pastikan Anda menggunakan browser terbaru dan mengakses melalui HTTPS.</p>
        </div>
      ) : (
        // Komponen utama yang sudah ada
        <motion.div
          className="relative w-full bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header - always light theme */}
          <div className="relative z-10 bg-gradient-to-b from-blue-50 to-white p-6 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {mode === 'register' ? 'Pendaftaran Wajah' :
                purpose === 'check-in' ? 'Verifikasi Check-in' : 'Verifikasi Check-out'}
            </h2>
            <p className="text-gray-600">
              {mode === 'register'
                ? 'Posisikan wajah Anda di tengah frame untuk mendaftarkan wajah Anda'
                : purpose === 'check-in'
                  ? 'Posisikan wajah Anda di tengah frame untuk check-in'
                  : 'Posisikan wajah Anda di tengah frame untuk check-out'}
            </p>
          </div>

          {/* Video Container with Brighter Background */}
          <div className="relative p-6 bg-white">
            {/* Loading Overlay */}
            {isLoading && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/80 rounded-lg">
                <div className="flex flex-col items-center">
                  <div className="relative h-16 w-16">
                    <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 animate-spin"></div>
                  </div>
                  <p className="mt-4 text-lg font-medium text-gray-600">{message}</p>
                </div>
              </div>
            )}

            {/* Camera Controls - Add a button to start camera */}
            {!isDetecting && !isLoading && detectionStatus !== 'success' && (
              <div className="flex flex-col items-center space-y-4">
                {/* Brightness Warning */}
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 w-full mb-4 rounded-md">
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
                      <div className="mt-2 flex items-center">
                        <svg className="h-4 w-4 text-yellow-500 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                        </svg>
                        <span className="text-xs text-yellow-600">Tip: Atur kecerahan di pengaturan perangkat Anda</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <motion.button
                  onClick={startVideo}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors duration-200 shadow-md w-full justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                    <path d="M14 6a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
                  </svg>
                  <span>Mulai Kamera</span>
                </motion.button>
              </div>
            )}

            {/* Video Frame with Animated Border */}
            <div className="relative mx-auto overflow-hidden rounded-xl">
              <div className={cn(
                "absolute inset-0 z-10 rounded-xl border-4 transition-colors duration-300",
                detectionStatus === 'success' ? "border-green-500 shadow-lg shadow-green-500/20" :
                  detectionStatus === 'error' ? "border-red-500 shadow-lg shadow-red-500/20" :
                    "border-blue-400 shadow-lg shadow-blue-500/20"
              )}></div>

              {/* Animated Corner Accents */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 rounded-tl-sm border-blue-500 z-20"></div>
              <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 rounded-tr-sm border-blue-500 z-20"></div>
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 rounded-bl-sm border-blue-500 z-20"></div>
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 rounded-br-sm border-blue-500 z-20"></div>

              {/* Video Element */}
              <video
                ref={videoRef}
                width="500"
                height="375"
                autoPlay
                muted
                onPlay={handleVideoPlay}
                className="rounded-lg bg-gray-100"
              />
              <canvas
                ref={canvasRef}
                width="500"
                height="375"
                className="absolute top-0 left-0 z-10"
              />
            </div>

            {/* Status Message with Animation */}
            <motion.div
              className={cn(
                "mt-6 p-4 rounded-lg text-center",
                detectionStatus === 'success' ? "bg-green-50 text-green-700" :
                  detectionStatus === 'error' ? "bg-red-50 text-red-700" :
                    "bg-gray-50 text-gray-700"
              )}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="font-medium">
                {confidence >= 0.7 && detectionStatus !== 'success' && detectionStatus !== 'error' 
                  ? "Wajah terdeteksi dengan baik! Melanjutkan verifikasi..." 
                  : message}
              </p>

              {/* Confidence Meter for Verification */}
              {mode === 'verify' && confidence > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Confidence</span>
                    <span>{(confidence * 100).toFixed(0)}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full transition-all duration-500",
                        confidence >= 0.7 ? "bg-green-500" :
                          confidence >= 0.5 ? "bg-yellow-500" :
                            "bg-red-500"
                      )}
                      style={{ width: `${confidence * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Action Button */}
          <div className="relative p-6 pt-0 flex justify-center">
            {!isDetecting && !isLoading && (
              <motion.button
                onClick={startVideo}
                className={cn(
                  "relative overflow-hidden group rounded-xl px-8 py-3 text-lg font-medium text-white",
                  detectionStatus === 'success' ? "bg-green-500 hover:bg-green-600" :
                    detectionStatus === 'error' ? "bg-red-500 hover:bg-red-600" :
                      "bg-primary-500 hover:bg-primary-600"
                )}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Button Background Effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>

                {/* Button Text with Icon */}
                <span className="relative z-10 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {mode === 'register' ? 'Daftarkan Wajah' : 'Verifikasi Wajah'}
                </span>

                {/* Animated Particles */}
                <span className="absolute top-0 right-0 -mt-3 -mr-3 w-24 h-24 bg-white rounded-full opacity-0 group-hover:opacity-20 transition-all duration-300 transform group-hover:scale-150"></span>
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
