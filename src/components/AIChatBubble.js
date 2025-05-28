'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

// Helper function for random values (for particle effects)
const random = (min, max) => Math.random() * (max - min) + min;

// Sparkle component for cute effects
const Sparkle = () => {
  const [style, setStyle] = useState({});

  useEffect(() => {
    // Generate styles only on the client-side after mount
    setStyle({
      left: `${random(0, 100)}%`,
      top: `${random(0, 100)}%`,
      width: `${random(4, 8)}px`,
      height: `${random(4, 8)}px`,
      backgroundColor: ['#FFC0CB', '#FFB6C1', '#FF69B4', '#DB7093', '#FFA5D8'][Math.floor(random(0,5))],
      borderRadius: '50%',
      boxShadow: `0 0 ${random(2,5)}px ${['#FFC0CB', '#FFB6C1', '#FFFFFF'][Math.floor(random(0,3))]}`,
      position: 'absolute', // Ensure position is explicitly set if not in className
    });
  }, []);

  // Render nothing or a placeholder until styles are ready to prevent hydration mismatch
  if (Object.keys(style).length === 0) {
    return null; 
  }

  return (
    <motion.div
      style={style} // Apply client-side generated style
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1, 0.8, 1, 0], opacity: [0, 1, 0.8, 1, 0] }}
      transition={{ 
        duration: random(0.8, 1.5), 
        repeat: Infinity, 
        repeatDelay: random(0.5, 2.5), 
        ease: "circInOut" 
      }}
    />
  );
};

export default function AIChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(true); // For the bubble icon
  const messagesEndRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Component has mounted
    const savedMessages = localStorage.getItem('chatHistory');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (error) {
        console.error('Error parsing chat history:', error);
        localStorage.removeItem('chatHistory');
      }
    } else {
      setMessages([
        { 
          role: 'assistant', 
          content: 'Annyeong haseyooo~ 👋✨ Yeji imnidaa~! Aku di sini sebagai teman dekatmu! Kita bisa ngobrolin apa aja, loh! Curhat, tanya-tanya, atau dengerin ceritaku juga boleh! Fighting! 💖🌸' 
        }
      ]);
    }
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (messages.length > 0) {
      const messagesToStore = messages.slice(-30);
      localStorage.setItem('chatHistory', JSON.stringify(messagesToStore));
    }
  }, [messages]);

  const handleToggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
        setShowNotification(false); // Hide notification when chat opens
    }
  };

  const clearChatHistory = () => {
    setMessages([
      { 
        role: 'assistant', 
        content: 'Yeji sudah bersihin chatnyaa~ ✨ Sekarang kita bisa mulai obrolan baru! Mau cerita apa hari ini? 😊' 
      }
    ]);
    localStorage.removeItem('chatHistory');
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const currentInput = input;
    const userMessage = { role: 'user', content: currentInput };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000); // 45s timeout

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput, history: messages.slice(-10) }), // Send last 10 for context
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!response.ok) throw new Error(`API error: ${response.status}`);
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      clearTimeout(timeoutId);
      console.error('AI Chat Error:', error);
      const errMsg = error.name === 'AbortError' 
        ? 'Aigoo~ Yeji lagi mikir kelamaan nih! Timeout! 🥺 Coba tanya lagi yaa~ 💕'
        : 'Mianhae~ Kayaknya ada yang error deh. 😢 Yeji coba lagi nanti yaa~';
      setMessages(prev => [...prev, { role: 'assistant', content: errMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  const bubbleVariants = {
    hidden: { scale: 0.5, opacity: 0, y: 50 },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }
    },
    hover: { 
      scale: 1.1,
      transition: { type: 'spring', stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.9 }
  };

  const chatWindowVariants = {
    closed: { opacity: 0, y: 50, scale: 0.8, transition: { duration: 0.3, ease: "easeIn" } },
    open: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 25, when: "beforeChildren", staggerChildren: 0.05 } }
  };

  const itemVariants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } }
  };
  
  // Render null or a loader if not on client yet to prevent hydration issues from Sparkle
  if (!isClient) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[1000] font-sans">
      {/* Bubble Icon */} 
      <AnimatePresence>
        {!isOpen && (
          // Ubah ukuran bubble icon
          <motion.button
            onClick={handleToggleChat}
            className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-pink-400 via-pink-500 to-purple-500 rounded-full shadow-2xl flex items-center justify-center border-4 border-white focus:outline-none"
            variants={bubbleVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            whileHover="hover"
            whileTap="tap"
            aria-label="Buka Chat Yeji"
          >
            <div className="absolute inset-0 overflow-hidden rounded-full">
              {[...Array(isClient ? 7 : 0)].map((_, i) => <Sparkle key={i} />)}
            </div>
            <motion.div 
              animate={{ rotate: [0, -8, 8, -8, 0], scale: [1, 1.05, 1]}} 
              transition={{ duration: 2.5, repeat: Infinity, ease:"easeInOut", delay: 0.5}}
              className="z-10"
            >
              <Image 
                src="/images/yeji.png" 
                alt="Yeji ITZY" 
                width={48} 
                height={48} 
                className="rounded-full object-cover p-0.5 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" 
                priority
              />
            </motion.div>
            {showNotification && (
              <motion.div 
                className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 rounded-full border-2 border-white shadow-md z-20"
                initial={{ scale: 0 }}
                animate={{ scale: 1, transition: { type: "spring", stiffness: 500, damping: 15, delay: 0.8 } }}
              />
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */} 
      <AnimatePresence>
        {isOpen && (
          // Ubah ukuran chat window
          <motion.div 
            className="fixed inset-0 sm:inset-auto sm:bottom-20 sm:right-6 w-full h-full sm:w-[320px] md:w-[350px] sm:max-h-[calc(100vh-120px)] md:max-h-[550px] bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-none sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border-pink-300 sm:border-4"
            variants={chatWindowVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Header */} 
            <motion.div 
              className="bg-gradient-to-r from-pink-400 via-purple-500 to-fuchsia-500 text-white p-3 sm:p-4 flex justify-between items-center border-b-2 border-pink-300 shadow-md relative overflow-hidden"
              variants={itemVariants}
            >
              <div className="absolute inset-0 opacity-30">
                {[...Array(isClient ? 10 : 0)].map((_, i) => <Sparkle key={i} />)}
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 z-10">
                <motion.div 
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white shadow-lg"
                  initial={{scale:0.5, opacity:0}} animate={{scale:1, opacity:1, transition:{delay:0.1, type:'spring'}}}
                >
                  <Image src="/images/yeji.png" alt="Yeji" width={48} height={48} className="object-cover w-full h-full" />
                </motion.div>
                <div className="pt-1">
                  <motion.h3 className="font-bold text-lg sm:text-xl drop-shadow-sm" initial={{x:-20, opacity:0}} animate={{x:0, opacity:1, transition:{delay:0.2}}}>Yeji</motion.h3>
                  <motion.p className="text-xs text-pink-100 drop-shadow-sm" initial={{x:-20, opacity:0}} animate={{x:0, opacity:1, transition:{delay:0.3}}}>Your Bestie~ 💖✨</motion.p>
                </div>
              </div>
              <div className="flex items-center space-x-1 sm:space-x-1.5 md:space-x-2 z-10">
                <motion.button 
                  onClick={clearChatHistory} 
                  className="text-white hover:text-pink-200 p-1.5 sm:p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  title="Hapus Chat"
                  whileHover={{scale:1.1, rotate:10}} whileTap={{scale:0.9}}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </motion.button>
                <motion.button 
                  onClick={handleToggleChat} 
                  className="text-white hover:text-pink-200 p-1.5 sm:p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  title="Tutup Chat"
                  whileHover={{scale:1.1, rotate:-10}} whileTap={{scale:0.9}}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </motion.button>
              </div>
            </motion.div>

            {/* Messages Area */} 
            <div className="flex-1 p-2 sm:p-3 md:p-4 space-y-2 sm:space-y-3 md:space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-pink-400 scrollbar-track-pink-100 scrollbar-thumb-rounded-full bg-pink-50/30">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 15, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 22, delay: index * 0.05 + 0.1 }}
                >
                  {msg.role === 'assistant' && (
                    <motion.div 
                      className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full overflow-hidden mr-2 self-end flex-shrink-0 shadow-md border-2 border-pink-200/70"
                      initial={{scale:0}} animate={{scale:1, transition:{delay: index * 0.05 + 0.15}}}
                    >
                      <Image src="/images/yeji.png" alt="Yeji Avatar" width={40} height={40} className="object-cover w-full h-full" />
                    </motion.div>
                  )}
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] md:max-w-[78%] rounded-2xl p-2 sm:p-2.5 md:p-3 text-xs sm:text-sm md:text-base shadow-lg relative break-words ${ 
                      msg.role === 'user' 
                        ? 'bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-400 text-white rounded-br-lg sm:rounded-br-md' 
                        : 'bg-white text-gray-800 rounded-bl-lg sm:rounded-bl-md border border-pink-200/80'
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    <div className={`mt-1 sm:mt-1.5 text-[10px] sm:text-[11px] md:text-xs opacity-70 ${msg.role === 'user' ? 'text-right text-pink-100' : 'text-left text-gray-500'}`}>
                      {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div className="flex justify-start items-end space-x-2 p-2"
                  initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}}
                  transition={{delay:0.1}}
                >
                   <motion.div 
                      className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full overflow-hidden mr-2 flex-shrink-0 shadow-md border-2 border-pink-200/70"
                    >
                      <Image src="/images/yeji.png" alt="Yeji Avatar" width={40} height={40} className="object-cover w-full h-full" />
                    </motion.div>
                  <div className="bg-white text-gray-800 rounded-2xl p-2 sm:p-2.5 md:p-3 shadow-lg border border-pink-200/80 rounded-bl-lg sm:rounded-bl-md">
                    <div className="flex space-x-1.5 items-center h-[1rem] sm:h-[1.25rem]">
                      {[0, 0.15, 0.3].map(delay => (
                        <motion.div 
                          key={delay}
                          className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 rounded-full bg-pink-400"
                          animate={{ y: [0, -5, 0], scaleY: [1, 0.7, 1] }}
                          transition={{ repeat: Infinity, duration: 0.6, delay, ease: "easeInOut" }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */} 
            <motion.form 
              onSubmit={handleSendMessage} 
              className="p-2 sm:p-3 md:p-4 border-t-2 border-pink-200/70 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 relative"
              variants={itemVariants}
            >
              <div className="flex items-center space-x-1.5 sm:space-x-2 md:space-x-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ketik pesanmu di sini~ 💕✨"
                  className="flex-1 border-2 border-pink-300/80 rounded-xl px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white/80 text-gray-700 placeholder-pink-400/80 text-xs sm:text-sm md:text-base shadow-sm backdrop-blur-sm"
                  disabled={isLoading}
                />
                <motion.button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-600 text-white rounded-xl p-2 sm:p-2.5 md:p-3 focus:outline-none shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05, boxShadow: "0px 4px 12px rgba(236, 72, 153, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{type: 'spring', stiffness:400, damping:15}}
                >
                  {isLoading ? 
                    <svg className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg> : 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 transform rotate-[-15deg]" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                  }
                </motion.button>
              </div>
              <div className="text-[10px] sm:text-[11px] md:text-xs text-center mt-1.5 sm:mt-2 text-pink-500/90 px-2">Yeji siap dengerin ceritamu & kasih saran terbaiknya! 💖✨</div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
      <style jsx global>{`
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: #f472b6 #fbcfe8; /* thumb track - pink-400 pink-100 */
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px; /* Thinner scrollbar for mobile */
        }
        @media (min-width: 640px) {
          .scrollbar-thin::-webkit-scrollbar {
            width: 6px; /* Slightly thicker scrollbar for desktop */
          }
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #fce7f3; /* pink-50 or similar */
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background-color: #f472b6; /* pink-400 */
          border-radius: 10px;
          border: 1px solid #fce7f3; /* padding around thumb */
        }
        .whitespace-pre-wrap {
          white-space: pre-wrap;
        }
        .break-words {
            word-break: break-word;
            overflow-wrap: break-word;
        }
        /* Responsive adjustments for full-screen mobile */
        @media (max-width: 639.98px) { /* Target below sm (640px) */
          .sm\:bottom-24 { bottom: 1rem !important; } /* Beri jarak dari bawah */
          .sm\:right-6 { right: 1rem !important; } /* Beri jarak dari kanan */
          .sm\:rounded-3xl { border-radius: 1.5rem !important; } /* Tetap rounded di mobile */
          .sm\:border-4 { border-width: 2px !important; } /* Border lebih tipis di mobile */
          .sm\:w-\[350px\] { 
            width: calc(100vw - 2rem) !important; /* Lebar dikurangi margin kanan kiri */
            left: 1rem !important; /* Posisikan dengan margin kiri */
          }
          .sm\:max-h-\[calc\(100vh-120px\)\] { 
            max-height: calc(100vh - 8rem) !important; /* Tinggi disesuaikan, lebih banyak margin atas & bawah */
          }
          /* Ensure safe area for notch phones */
          .fixed.inset-0 {
            padding-top: env(safe-area-inset-top);
            /* padding-bottom: env(safe-area-inset-bottom); // Dihapus agar bisa menempel ke bawah dengan margin */
          }
        }
        /* Add support for landscape mode on mobile */
        @media (max-width: 639.98px) and (orientation: landscape) {
          .fixed.inset-0 > div:first-child { /* Target motion.div chat window */
            max-height: calc(100vh - 4rem) !important; /* Sesuaikan tinggi di landscape dengan lebih banyak margin */
            width: calc(100vw - 2rem) !important;
            bottom: 1rem !important;
            left: 1rem !important;
            right: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
}
