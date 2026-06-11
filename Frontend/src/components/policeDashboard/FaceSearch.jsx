// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, FaCalendarAlt, FaMapMarkerAlt, 
//   FaIdBadge, FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, FaBolt, 
//   FaEye, FaServer, FaSpinner, FaUpload, FaCamera
// } from "react-icons/fa";
// import { motion, useAnimation } from "framer-motion";

// // --- CONFIGURATION ---
// const ASSETS = {
//     BG: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771424254/face-bg_j8grqa.png",
//     LOGO_LEFT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1770304918/CrimeTrack_abbtdr.png",
//     LOGO_RIGHT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771074848/MH_POLICE_LOGO_WHITE_wmf9hd.png"
// };

// // --- REUSABLE GLASS PANEL ---
// const GlassPanel = ({ children, className = "" }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, ease: "easeOut" }}
//     className={`relative backdrop-blur-xl bg-[#0a192f]/70 border border-cyan-500/20 shadow-[0_0_25px_rgba(6,182,212,0.1)] rounded-[2.5rem] overflow-hidden ${className}`}
//   >
//     <div className="absolute inset-0 rounded-[2.5rem] border border-white/5 pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// const FaceSearch = () => {
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [scanning, setScanning] = useState(false);
//   const [results, setResults] = useState([]);
//   const [preview, setPreview] = useState(null);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null);
  
//   const fileInputRef = useRef(null);
//   const lensControls = useAnimation();

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       try { return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(); } 
//       catch { return "N/A"; }
//   };

//   const copyToClipboard = (text) => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success("CASE ID COPIED", {
//           style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '12px' },
//           icon: '📋',
//       });
//   };

//   // --- HANDLERS ---
//   const handleFileSelect = (e) => {
//       const file = e.target.files[0];
//       if (file) {
//           setPreview(URL.createObjectURL(file));
//           handleUploadAndScan(file);
//       }
//   };

//   const handleUploadAndScan = async (file) => {
//       setScanning(true);
//       setLogs(["INITIALIZING UPLOAD MODULE...", "ENCRYPTING IMAGE DATA..."]);
      
//       const formData = new FormData();
//       formData.append("image", file);

//       try {
//           const config = { headers: { Authorization: `Bearer ${userInfo.token}`, "Content-Type": "multipart/form-data" } };
          
//           // Artificial delay for animation feel
//           setTimeout(() => setLogs(prev => [...prev, "UPLOAD COMPLETE", "INITIATING NEURAL SCAN..."]), 1500);
          
//           const { data } = await axios.post("http://localhost:5000/api/crime/search-face", formData, config);
          
//           setTimeout(() => {
//               setResults(data);
//               setScanning(false);
//               setLogs(prev => [...prev, "DATABASE CROSS-REFERENCE COMPLETE", `MATCHES FOUND: ${data.length}`]);
//           }, 4500); // 4.5s total scan time

//       } catch (error) {
//           console.error(error);
//           setScanning(false);
//           toast.error("Search Failed");
//           setLogs(prev => [...prev, "ERROR: SEARCH FAILED"]);
//       }
//   };

//   // --- LOGIC: LOGS ---
//   useEffect(() => {
//       if (scanning) {
//           const sequence = [
//               "EXTRACTING FACIAL VECTORS...",
//               "MAPPING 128-POINT NODES...",
//               "CONNECTING TO NCRB SERVER...",
//               "COMPARING AGAINST CRIMINAL RECORDS...",
//               "ANALYZING SIMILARITY SCORE..."
//           ];
//           let i = 0;
//           const interval = setInterval(() => {
//               if (i < sequence.length) {
//                   setLogs(prev => [...prev, sequence[i]]);
//                   i++;
//               }
//           }, 800);
//           return () => clearInterval(interval);
//       }
//   }, [scanning]);

//   // --- LOGIC: ANIMATION ---
//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- RENDER: SCANNING ANIMATION OVERLAY ---
//   const ScanningOverlay = () => (
//     <div className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center font-mono">
//         <div className="relative w-[380px] h-[380px] flex items-center justify-center">
//             <div className="absolute inset-0 rounded-full border border-cyan-500/20"></div>
//             <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
//             <div className="absolute inset-4 rounded-full border-b-2 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
            
//             <div className="relative w-60 h-60 rounded-full overflow-hidden border-4 border-cyan-900/50 shadow-[0_0_60px_rgba(6,182,212,0.3)] bg-black">
//                 <img src={preview} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
//                 <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                     style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                      <img src={preview} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />
//                      <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
//                 </motion.div>
//                 <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
//             </div>
//         </div>
//         <h2 className="mt-8 text-3xl text-cyan-400 font-black tracking-[0.3em] animate-pulse">SEARCHING DATABASE</h2>
//     </div>
//   );

//   return (
//     <div className="h-screen w-full bg-[#050b14] text-slate-200 font-sans overflow-hidden flex flex-col relative">
//         {scanning && <ScanningOverlay />}
        
//         {/* Background */}
//         <div className="fixed inset-0 z-0">
//             <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-15 filter contrast-125 saturate-50" />
//             <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/90 via-[#0a192f]/80 to-[#050b14]/95"></div>
//             <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
//         </div>

//         {/* --- HEADER --- */}
//         <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/90 backdrop-blur-xl border-b border-cyan-500/30 shadow-2xl">
//             <div className="flex items-center gap-8">
//                 <button onClick={() => navigate('/police')} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
//                     <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
//                 </button>
//                 <div className="flex items-center gap-5 border-l-2 border-cyan-500/30 pl-8 h-16">
//                     <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
//                     <div className="flex flex-col justify-center">
//                         <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none">
//                             Face <span className="text-cyan-400">Search</span>
//                         </h1>
//                         <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Image Recognition Unit</span>
//                     </div>
//                 </div>
//             </div>
//             <div className="flex items-center gap-8">
//                 <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${scanning ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
//                     <div className={`w-3 h-3 rounded-full ${scanning ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse`}></div>
//                     <span className="text-sm font-black uppercase tracking-widest">{scanning ? 'SYSTEM BUSY' : 'READY TO SCAN'}</span>
//                 </div>
//                 <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
//             </div>
//         </header>

//         {/* --- MAIN GRID --- */}
//         <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
            
//             {/* LEFT COLUMN (Upload & Logs) */}
//             <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                
//                 {/* 1. UPLOAD PANEL */}
//                 <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
//                     <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-6 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
//                         <FaCamera className="text-xl" /> Upload Suspect
//                     </h3>

//                     <div className="flex-1 w-full flex flex-col items-center justify-center">
//                         <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
                        
//                         <div 
//                             onClick={() => !scanning && fileInputRef.current.click()}
//                             className={`w-56 h-56 rounded-full border-4 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group
//                             ${preview ? 'border-cyan-500 p-1' : 'border-slate-600 hover:border-cyan-400 hover:bg-white/5'}
//                             `}
//                         >
//                             {preview ? (
//                                 <div className="w-full h-full rounded-full overflow-hidden bg-black relative">
//                                     <img src={preview} alt="Upload" className="w-full h-full object-cover" />
//                                     <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
//                                         <FaCamera className="text-3xl text-white" />
//                                     </div>
//                                 </div>
//                             ) : (
//                                 <>
//                                     <FaUpload className="text-4xl text-slate-500 group-hover:text-cyan-400 mb-3 transition-colors" />
//                                     <span className="text-xs font-bold text-slate-400 group-hover:text-white uppercase tracking-widest">Select Image</span>
//                                 </>
//                             )}
//                         </div>
                        
//                         <p className="mt-6 text-center text-xs text-slate-400 font-mono max-w-[200px]">
//                             {preview ? "Click image to change" : "Upload clear face image to search global database."}
//                         </p>
//                     </div>
//                 </GlassPanel>

//                 {/* 2. LOGS PANEL */}
//                 <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-inner relative overflow-hidden flex flex-col">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
//                     <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
//                         <span>Scan_Log.exe</span>
//                         <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
//                     </div>
//                     <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                         {logs.map((log, i) => (
//                             <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
//                                 {log}
//                             </motion.div>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             {/* RIGHT COLUMN (Results) */}
//             <div className="col-span-8 h-full flex flex-col min-h-0">
//                 <GlassPanel className="h-full flex flex-col border-l-4 border-l-cyan-500 shadow-2xl">
//                     <div className="flex-none p-8 border-b border-cyan-500/20 flex justify-between items-center bg-[#0a192f]/60">
//                         <div className="flex items-center gap-5">
//                             <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/30">
//                                 <FaDatabase className="text-cyan-400 text-2xl" />
//                             </div>
//                             <div>
//                                 <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
//                                     Search Results
//                                 </h3>
//                                 <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">
//                                     {results.length > 0 ? `${results.length} MATCHING PROFILES FOUND` : "WAITING FOR INPUT"}
//                                 </p>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
//                         {results.length > 0 ? (
//                             results.map((historyCase, idx) => (
//                                 <motion.div 
//                                     key={historyCase._id}
//                                     initial={{ opacity: 0, x: 20 }}
//                                     animate={{ opacity: 1, x: 0 }}
//                                     transition={{ delay: idx * 0.1 }}
//                                     className="group relative bg-[#050b14]/90 border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-1 overflow-hidden"
//                                 >
//                                     <div className="w-28 h-28 shrink-0 bg-black rounded-3xl overflow-hidden border-2 border-cyan-900/60 relative shadow-inner">
//                                         {historyCase.suspectIdPhoto ? (
//                                             <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
//                                         ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-4xl text-cyan-800" /></div>}
//                                         <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">MATCH</div>
//                                     </div>

//                                     <div className="flex-1 flex flex-col justify-between">
//                                         <div className="flex justify-between items-start">
//                                             <div>
//                                                 <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                                 <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                     <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
//                                                     <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
//                                             <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
//                                                 <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
//                                                     CASE ID <FaCopy className="text-zinc-500 group-hover:text-cyan-400 transition"/>
//                                                 </span>
//                                                 <div className="flex items-center gap-3 cursor-pointer group/id bg-[#0a192f] px-4 py-2 rounded-xl border border-cyan-900/40 hover:border-cyan-500/50 transition shadow-inner">
//                                                     <span className="text-sm font-mono text-cyan-100 font-bold truncate">{historyCase._id}</span>
//                                                 </div>
//                                             </div>

//                                             <button 
//                                                 onClick={() => { setViewingId(historyCase._id); setTimeout(() => navigate(`/case-review/${historyCase._id}`), 1000); }}
//                                                 className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-black uppercase px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:scale-105 active:scale-95"
//                                             >
//                                                 {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW REPORT <FaExternalLinkAlt className="text-sm" /></>}
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))
//                         ) : (
//                             <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                 <FaDatabase className="text-8xl mb-6 text-cyan-900" />
//                                 <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">Ready to Search</p>
//                                 <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">Upload an image to begin global scan.</p>
//                             </div>
//                         )}
//                     </div>
//                 </GlassPanel>
//             </div>
//         </div>

//         <style>{`
//             .custom-scrollbar::-webkit-scrollbar { width: 8px; }
//             .custom-scrollbar::-webkit-scrollbar-track { background: rgba(6,182,212,0.05); }
//             .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
//             .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #06b6d4; }
//         `}</style>
//     </div>
//   );
// };

// export default FaceSearch;













// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, FaCloudUploadAlt,
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
//   FaBolt, FaCamera, FaSpinner, FaServer
// } from "react-icons/fa";
// import { motion, useAnimation } from "framer-motion";

// // --- CONFIGURATION ---
// const ASSETS = {
//     BG: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771424254/face-bg_j8grqa.png",
//     LOGO_LEFT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1770304918/CrimeTrack_abbtdr.png",
//     LOGO_RIGHT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771074848/MH_POLICE_LOGO_WHITE_wmf9hd.png"
// };

// // --- REUSABLE GLASS PANEL ---
// const GlassPanel = ({ children, className = "", delay = 0 }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
//     className={`relative backdrop-blur-xl bg-[#0a192f]/70 border border-cyan-500/20 shadow-[0_0_25px_rgba(6,182,212,0.1)] rounded-[2.5rem] overflow-hidden ${className}`}
//   >
//     {/* Floating Border Glow */}
//     <div className="absolute inset-0 rounded-[2.5rem] border border-white/5 pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// const FaceSearch = () => {
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(null);
//   const [scanning, setScanning] = useState(false);
//   const [searchResults, setSearchResults] = useState([]);
//   const [hasSearched, setHasSearched] = useState(false);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null);

//   const lensControls = useAnimation();
//   const fileInputRef = useRef(null);

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       try { return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(); } 
//       catch { return "N/A"; }
//   };

//   const copyToClipboard = (text, label = "CASE ID") => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success(`${label} COPIED`, {
//           style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '12px', fontWeight: 'bold' },
//           icon: '📋',
//       });
//   };

//   const handleViewCase = (caseId) => {
//       setViewingId(caseId);
//       setTimeout(() => navigate(`/case-review/${caseId}`), 1000);
//   };

//   const handleFileSelect = (e) => {
//       const file = e.target.files[0];
//       if (file) {
//           setSelectedFile(file);
//           setPreviewUrl(URL.createObjectURL(file));
//           setHasSearched(false); // Reset search state
//           setSearchResults([]);
//           setLogs([]);
//       }
//   };

//   // --- API CALL & SCAN LOGIC ---
//   const startSearch = async () => {
//       if (!selectedFile) return toast.error("Please upload an image first");

//       setScanning(true);
//       setHasSearched(true);
//       setLogs(["INITIALIZING UPLOAD MODULE...", "ENCRYPTING IMAGE DATA..."]);

//       // 1. Simulate Upload Delay & Animation Start
//       setTimeout(() => {
//           setLogs(prev => [...prev, "UPLOAD SUCCESSFUL", "INITIATING NEURAL SCAN...", "CONNECTING TO NCRB DATABASE..."]);
//       }, 1500);

//       try {
//           const formData = new FormData();
//           formData.append("image", selectedFile);

//           const config = { headers: { Authorization: `Bearer ${userInfo.token}`, "Content-Type": "multipart/form-data" } };
          
//           // Actual API Call
//           const { data } = await axios.post("http://localhost:5000/api/crime/search-face", formData, config);

//           // 2. Simulate Processing Time (to allow animation to play)
//           setTimeout(() => {
//               setSearchResults(data);
//               setScanning(false);
//               setLogs(prev => [
//                   ...prev, 
//                   "BIOMETRIC ANALYSIS COMPLETE", 
//                   `DATABASE SCAN FINISHED`,
//                   `> IDENTITY VERIFIED: ${data.length > 0 ? "MATCH FOUND" : "NEGATIVE"}`
//               ]);
              
//               if(data.length > 0) toast.success(`${data.length} Matches Found!`);
//               else toast.error("No matches found in database.");
              
//           }, 4500); // 4.5s Total Animation Time

//       } catch (error) {
//           console.error(error);
//           setScanning(false);
//           toast.error("Search Failed");
//           setLogs(prev => [...prev, "ERROR: SEARCH FAILED", "CONNECTION TERMINATED"]);
//       }
//   };

//   // --- ANIMATION CONTROLS ---
//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- RENDER: SCANNING OVERLAY ---
//   if (scanning) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
//             {/* Background */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-30 filter grayscale contrast-125" />
//                 <div className="absolute inset-0 bg-[#0a192f]/90"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center">
//                 <div className="relative w-[380px] h-[380px] flex items-center justify-center">
//                     <div className="absolute inset-0 rounded-full border border-cyan-500/20"></div>
//                     <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
//                     <div className="absolute inset-4 rounded-full border-b-2 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
//                     <div className="relative w-60 h-60 rounded-full overflow-hidden border-4 border-cyan-900/50 shadow-[0_0_60px_rgba(6,182,212,0.3)] bg-black">
//                         <img src={previewUrl} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
//                         <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                             style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                              <img src={previewUrl} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />
//                              <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
//                         </motion.div>
//                         <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
//                     </div>
//                 </div>
//                 <h2 className="mt-8 text-3xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg">SEARCHING DATABASE</h2>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: MAIN DASHBOARD ---
//   return (
//     <div className="h-screen w-full bg-black text-slate-200 font-sans overflow-hidden flex flex-col relative">
        
//         {/* Background Layer */}
//         <div className="fixed inset-0 z-0">
//             <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-60 blur-[3px]" />
//             <div className="absolute inset-0 bg-black/60"></div>
//         </div>

//         {/* --- HEADER --- */}
//         <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/90 backdrop-blur-xl border-b border-cyan-500/30 shadow-2xl">
//             <div className="flex items-center gap-8">
//                 <button onClick={() => navigate('/police')} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
//                     <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
//                 </button>
//                 <div className="flex items-center gap-5 border-l-2 border-cyan-500/30 pl-8 h-16">
//                     <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
//                     <div className="flex flex-col justify-center">
//                         <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                             CrimeTrack <span className="text-cyan-400">Search</span>
//                         </h1>
//                         <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Global Face Recognition</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Siren Effect */}
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
//                 <div className="relative w-8 h-8">
//                     <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
//                     <div className="relative w-8 h-8 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_20px_#ef4444]"></div>
//                 </div>
//                 <span className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Search Mode</span>
//             </div>

//             <div className="flex items-center gap-8">
//                 <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${hasSearched && searchResults.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
//                     <div className={`w-3 h-3 rounded-full ${hasSearched && searchResults.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
//                     <span className="text-sm font-black uppercase tracking-widest">
//                         {hasSearched ? (searchResults.length > 0 ? `${searchResults.length} MATCHES FOUND` : 'NO MATCHES') : 'WAITING FOR INPUT'}
//                     </span>
//                 </div>
//                 <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
//             </div>
//         </header>

//         {/* --- MAIN LAYOUT --- */}
//         <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
            
//             {/* --- LEFT COLUMN (Upload & Logs) --- */}
//             <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                
//                 {/* 1. UPLOAD PANEL (Upper Half) */}
//                 <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
//                     <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
//                         <FaCamera className="text-xl" /> Upload Suspect
//                     </h3>

//                     <div className="flex-1 w-full flex flex-col items-center justify-center">
//                         <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
                        
//                         <div className="relative mb-6">
//                             <div className="w-48 h-48 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_30px_rgba(6,182,212,0.3)]">
//                                 <div 
//                                     onClick={() => fileInputRef.current.click()}
//                                     className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-900 relative cursor-pointer hover:border-cyan-500 transition-colors group flex items-center justify-center"
//                                 >
//                                     {previewUrl ? (
//                                         <img src={previewUrl} alt="Upload" className="w-full h-full object-cover filter contrast-125" />
//                                     ) : (
//                                         <div className="text-center p-4">
//                                             <FaCloudUploadAlt className="text-4xl text-slate-500 group-hover:text-cyan-400 mx-auto mb-2 transition-colors" />
//                                             <span className="text-[10px] text-slate-400 group-hover:text-white uppercase font-bold">Click to Upload</span>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         </div>

//                         {previewUrl && !scanning && (
//                             <button 
//                                 onClick={startSearch}
//                                 className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3"
//                             >
//                                 <FaSearch /> Start Face Scan
//                             </button>
//                         )}
                        
//                         {!previewUrl && (
//                             <p className="text-xs text-slate-500 font-mono text-center px-4">
//                                 Upload a clear frontal face image to search the entire criminal database.
//                             </p>
//                         )}
//                     </div>
//                 </GlassPanel>

//                 {/* 2. LIVE LOGS PANEL (Lower Half) */}
//                 <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
//                     <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
//                         <span>Search_Log.exe</span>
//                         <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
//                     </div>
//                     <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                         {logs.length === 0 && <div className="text-slate-600 italic text-xs">Waiting for initialization...</div>}
//                         {logs.map((log, i) => (
//                             <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
//                                 {log}
//                             </motion.div>
//                         ))}
//                         {scanning && <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>}
//                     </div>
//                 </div>
//             </div>

//             {/* --- RIGHT COLUMN: HISTORY (Scrollable) --- */}
//             <div className="col-span-8 h-full flex flex-col min-h-0">
//                 <GlassPanel className="h-full flex flex-col border-l-4 border-l-cyan-500 shadow-2xl">
//                     {/* Panel Header */}
//                     <div className="flex-none p-8 border-b border-cyan-500/20 flex justify-between items-center bg-[#0a192f]/60">
//                         <div className="flex items-center gap-5">
//                             <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
//                                 <FaDatabase className="text-cyan-400 text-2xl" />
//                             </div>
//                             <div>
//                                 <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
//                                     Search <span className="text-cyan-400 font-light">Results</span>
//                                 </h3>
//                                 <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">
//                                     {hasSearched ? "Detection Complete" : "Waiting for Upload"}
//                                 </p>
//                             </div>
//                         </div>
//                         <motion.div 
//                             animate={{ rotate: [0, 360] }} 
//                             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//                             className="text-cyan-500/30 text-5xl"
//                         >
//                             <FaGlobeAmericas />
//                         </motion.div>
//                     </div>

//                     {/* Scrollable Content */}
//                     <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
//                         {searchResults.length > 0 ? (
//                             searchResults.map((historyCase, idx) => (
//                                 <motion.div 
//                                     key={historyCase._id}
//                                     initial={{ opacity: 0, x: 20 }}
//                                     animate={{ opacity: 1, x: 0 }}
//                                     transition={{ delay: idx * 0.1 }}
//                                     className="group relative bg-[#050b14]/90 border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-1 overflow-hidden"
//                                 >
//                                     {/* Left Border Accent */}
//                                     <div className="absolute left-0 top-0 bottom-0 w-2 bg-cyan-800 group-hover:bg-cyan-400 transition-colors"></div>

//                                     {/* Photo & Index */}
//                                     <div className="w-28 h-28 shrink-0 bg-black rounded-3xl overflow-hidden border-2 border-cyan-900/60 relative shadow-inner group-hover:border-cyan-500/50 transition-colors">
//                                         {historyCase.suspectIdPhoto ? (
//                                             <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
//                                         ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-4xl text-cyan-800" /></div>}
//                                         <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">MATCH</div>
//                                     </div>

//                                     {/* Details */}
//                                     <div className="flex-1 flex flex-col justify-between">
//                                         <div className="flex justify-between items-start">
//                                             <div>
//                                                 <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                                 <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                     <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
//                                                     <span className="text-xs font-bold text-zinc-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
//                                                     <span className="text-xs font-bold text-zinc-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaCalendarAlt className="text-cyan-600"/> {formatDate(historyCase.createdAt)}</span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
//                                             <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
//                                                 {/* Zinc/Grey Label */}
//                                                 <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
//                                                     CASE ID <FaCopy className="text-zinc-500 group-hover:text-cyan-400 transition"/>
//                                                 </span>
//                                                 <div className="flex items-center gap-3 cursor-pointer group/id bg-[#0a192f] px-4 py-2 rounded-xl border border-cyan-900/40 hover:border-cyan-500/50 transition shadow-inner">
//                                                     <span className="text-sm font-mono text-cyan-100 font-bold truncate">{historyCase._id}</span>
//                                                 </div>
//                                             </div>

//                                             <button 
//                                                 onClick={() => handleViewCase(historyCase._id)}
//                                                 className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-black uppercase px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:scale-105 active:scale-95"
//                                             >
//                                                 {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW REPORT <FaExternalLinkAlt className="text-sm" /></>}
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))
//                         ) : (
//                             <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                 <FaDatabase className="text-8xl mb-6 text-cyan-900" />
//                                 <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">{hasSearched ? "No Matches Found" : "Awaiting Input"}</p>
//                                 <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">{hasSearched ? "Try another image." : "Upload an image to start."}</p>
//                             </div>
//                         )}
//                     </div>
//                 </GlassPanel>
//             </div>

//         </div>

//         <style>{`
//             .custom-scrollbar::-webkit-scrollbar { width: 8px; }
//             .custom-scrollbar::-webkit-scrollbar-track { background: rgba(6,182,212,0.05); }
//             .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
//             .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #06b6d4; }
//         `}</style>
//     </div>
//   );
// };

// export default FaceSearch;









// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, FaCloudUploadAlt,
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
//   FaBolt, FaCamera, FaSpinner, FaServer
// } from "react-icons/fa";
// import { motion, useAnimation } from "framer-motion";

// // --- CONFIGURATION ---
// const ASSETS = {
//     BG: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771424254/face-bg_j8grqa.png",
//     LOGO_LEFT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1770304918/CrimeTrack_abbtdr.png",
//     LOGO_RIGHT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771074848/MH_POLICE_LOGO_WHITE_wmf9hd.png"
// };

// // --- REUSABLE GLASS PANEL ---
// const GlassPanel = ({ children, className = "", delay = 0 }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
//     className={`relative backdrop-blur-xl bg-[#0a192f]/70 border border-cyan-500/20 shadow-[0_0_25px_rgba(6,182,212,0.1)] rounded-[2.5rem] overflow-hidden ${className}`}
//   >
//     {/* Floating Border Glow */}
//     <div className="absolute inset-0 rounded-[2.5rem] border border-white/5 pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// const FaceSearch = () => {
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState(null);
//   const [scanning, setScanning] = useState(false);
//   const [searchResults, setSearchResults] = useState([]);
//   const [hasSearched, setHasSearched] = useState(false);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null);

//   const lensControls = useAnimation();
//   const fileInputRef = useRef(null);

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       try { return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(); } 
//       catch { return "N/A"; }
//   };

//   const copyToClipboard = (text, label = "CASE ID") => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success(`${label} COPIED`, {
//           style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '12px', fontWeight: 'bold' },
//           icon: '📋',
//       });
//   };

//   const handleViewCase = (caseId) => {
//       setViewingId(caseId);
//       setTimeout(() => navigate(`/case-review/${caseId}`), 1000);
//   };

//   // ✅ NEW: Dynamic Back Navigation Logic
//   const handleBack = () => {
//       if (userInfo.role === 'senior') {
//           navigate('/senior');
//       } else {
//           navigate('/police');
//       }
//   };

//   const handleFileSelect = (e) => {
//       const file = e.target.files[0];
//       if (file) {
//           setSelectedFile(file);
//           setPreviewUrl(URL.createObjectURL(file));
//           setHasSearched(false); // Reset search state
//           setSearchResults([]);
//           setLogs([]);
//       }
//   };

//   // --- API CALL & SCAN LOGIC ---
//   const startSearch = async () => {
//       if (!selectedFile) return toast.error("Please upload an image first");

//       setScanning(true);
//       setHasSearched(true);
//       setLogs(["INITIALIZING UPLOAD MODULE...", "ENCRYPTING IMAGE DATA..."]);

//       // 1. Simulate Upload Delay & Animation Start
//       setTimeout(() => {
//           setLogs(prev => [...prev, "UPLOAD SUCCESSFUL", "INITIATING NEURAL SCAN...", "CONNECTING TO NCRB DATABASE..."]);
//       }, 1500);

//       try {
//           const formData = new FormData();
//           formData.append("image", selectedFile);

//           const config = { headers: { Authorization: `Bearer ${userInfo.token}`, "Content-Type": "multipart/form-data" } };
          
//           // Actual API Call
//           const { data } = await axios.post("http://localhost:5000/api/crime/search-face", formData, config);

//           // 2. Simulate Processing Time (to allow animation to play)
//           setTimeout(() => {
//               setSearchResults(data);
//               setScanning(false);
//               setLogs(prev => [
//                   ...prev, 
//                   "BIOMETRIC ANALYSIS COMPLETE", 
//                   `DATABASE SCAN FINISHED`,
//                   `> IDENTITY VERIFIED: ${data.length > 0 ? "MATCH FOUND" : "NEGATIVE"}`
//               ]);
              
//               if(data.length > 0) toast.success(`${data.length} Matches Found!`);
//               else toast.error("No matches found in database.");
              
//           }, 4500); // 4.5s Total Animation Time

//       } catch (error) {
//           console.error(error);
//           setScanning(false);
//           toast.error("Search Failed");
//           setLogs(prev => [...prev, "ERROR: SEARCH FAILED", "CONNECTION TERMINATED"]);
//       }
//   };

//   // --- ANIMATION CONTROLS ---
//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- RENDER: SCANNING OVERLAY ---
//   if (scanning) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
//             {/* Background */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-30 filter grayscale contrast-125" />
//                 <div className="absolute inset-0 bg-[#0a192f]/90"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center">
//                 <div className="relative w-[380px] h-[380px] flex items-center justify-center">
//                     <div className="absolute inset-0 rounded-full border border-cyan-500/20"></div>
//                     <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
//                     <div className="absolute inset-4 rounded-full border-b-2 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
//                     <div className="relative w-60 h-60 rounded-full overflow-hidden border-4 border-cyan-900/50 shadow-[0_0_60px_rgba(6,182,212,0.3)] bg-black">
//                         <img src={previewUrl} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
//                         <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                             style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                              <img src={previewUrl} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />
//                              <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
//                         </motion.div>
//                         <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
//                     </div>
//                 </div>
//                 <h2 className="mt-8 text-3xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg">SEARCHING DATABASE</h2>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: MAIN DASHBOARD ---
//   return (
//     <div className="h-screen w-full bg-black text-slate-200 font-sans overflow-hidden flex flex-col relative">
        
//         {/* Background Layer */}
//         <div className="fixed inset-0 z-0">
//             <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-60 blur-[3px]" />
//             <div className="absolute inset-0 bg-black/60"></div>
//         </div>

//         {/* --- HEADER --- */}
//         <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/90 backdrop-blur-xl border-b border-cyan-500/30 shadow-2xl">
//             <div className="flex items-center gap-8">
//                 {/* ✅ UPDATED: Back Button with Dynamic Logic */}
//                 <button onClick={handleBack} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
//                     <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
//                 </button>
//                 <div className="flex items-center gap-5 border-l-2 border-cyan-500/30 pl-8 h-16">
//                     <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
//                     <div className="flex flex-col justify-center">
//                         <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                             CrimeTrack <span className="text-cyan-400">Search</span>
//                         </h1>
//                         <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Global Face Recognition</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Siren Effect */}
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
//                 <div className="relative w-8 h-8">
//                     <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
//                     <div className="relative w-8 h-8 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_20px_#ef4444]"></div>
//                 </div>
//                 <span className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Search Mode</span>
//             </div>

//             <div className="flex items-center gap-8">
//                 <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${hasSearched && searchResults.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
//                     <div className={`w-3 h-3 rounded-full ${hasSearched && searchResults.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
//                     <span className="text-sm font-black uppercase tracking-widest">
//                         {hasSearched ? (searchResults.length > 0 ? `${searchResults.length} MATCHES FOUND` : 'NO MATCHES') : 'WAITING FOR INPUT'}
//                     </span>
//                 </div>
//                 <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
//             </div>
//         </header>

//         {/* --- MAIN LAYOUT --- */}
//         <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
            
//             {/* --- LEFT COLUMN (Upload & Logs) --- */}
//             <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                
//                 {/* 1. UPLOAD PANEL (Upper Half) */}
//                 <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
//                     <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
//                         <FaCamera className="text-xl" /> Upload Suspect
//                     </h3>

//                     <div className="flex-1 w-full flex flex-col items-center justify-center">
//                         <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
                        
//                         <div className="relative mb-6">
//                             <div className="w-48 h-48 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_30px_rgba(6,182,212,0.3)]">
//                                 <div 
//                                     onClick={() => fileInputRef.current.click()}
//                                     className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-900 relative cursor-pointer hover:border-cyan-500 transition-colors group flex items-center justify-center"
//                                 >
//                                     {previewUrl ? (
//                                         <img src={previewUrl} alt="Upload" className="w-full h-full object-cover filter contrast-125" />
//                                     ) : (
//                                         <div className="text-center p-4">
//                                             <FaCloudUploadAlt className="text-4xl text-slate-500 group-hover:text-cyan-400 mx-auto mb-2 transition-colors" />
//                                             <span className="text-[10px] text-slate-400 group-hover:text-white uppercase font-bold">Click to Upload</span>
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         </div>

//                         {previewUrl && !scanning && (
//                             <button 
//                                 onClick={startSearch}
//                                 className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3"
//                             >
//                                 <FaSearch /> Start Face Scan
//                             </button>
//                         )}
                        
//                         {!previewUrl && (
//                             <p className="text-xs text-slate-500 font-mono text-center px-4">
//                                 Upload a clear frontal face image to search the entire criminal database.
//                             </p>
//                         )}
//                     </div>
//                 </GlassPanel>

//                 {/* 2. LIVE LOGS PANEL (Lower Half) */}
//                 <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
//                     <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
//                         <span>Search_Log.exe</span>
//                         <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
//                     </div>
//                     <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                         {logs.length === 0 && <div className="text-slate-600 italic text-xs">Waiting for initialization...</div>}
//                         {logs.map((log, i) => (
//                             <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
//                                 {log}
//                             </motion.div>
//                         ))}
//                         {scanning && <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>}
//                     </div>
//                 </div>
//             </div>

//             {/* --- RIGHT COLUMN: HISTORY (Scrollable) --- */}
//             <div className="col-span-8 h-full flex flex-col min-h-0">
//                 <GlassPanel className="h-full flex flex-col border-l-4 border-l-cyan-500 shadow-2xl">
//                     {/* Panel Header */}
//                     <div className="flex-none p-8 border-b border-cyan-500/20 flex justify-between items-center bg-[#0a192f]/60">
//                         <div className="flex items-center gap-5">
//                             <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
//                                 <FaDatabase className="text-cyan-400 text-2xl" />
//                             </div>
//                             <div>
//                                 <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
//                                     Search <span className="text-cyan-400 font-light">Results</span>
//                                 </h3>
//                                 <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">
//                                     {hasSearched ? "Detection Complete" : "Waiting for Upload"}
//                                 </p>
//                             </div>
//                         </div>
//                         <motion.div 
//                             animate={{ rotate: [0, 360] }} 
//                             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//                             className="text-cyan-500/30 text-5xl"
//                         >
//                             <FaGlobeAmericas />
//                         </motion.div>
//                     </div>

//                     {/* Scrollable Content */}
//                     <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
//                         {searchResults.length > 0 ? (
//                             searchResults.map((historyCase, idx) => (
//                                 <motion.div 
//                                     key={historyCase._id}
//                                     initial={{ opacity: 0, x: 20 }}
//                                     animate={{ opacity: 1, x: 0 }}
//                                     transition={{ delay: idx * 0.1 }}
//                                     className="group relative bg-[#050b14]/90 border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-1 overflow-hidden"
//                                 >
//                                     {/* Left Border Accent */}
//                                     <div className="absolute left-0 top-0 bottom-0 w-2 bg-cyan-800 group-hover:bg-cyan-400 transition-colors"></div>

//                                     {/* Photo & Index */}
//                                     <div className="w-28 h-28 shrink-0 bg-black rounded-3xl overflow-hidden border-2 border-cyan-900/60 relative shadow-inner group-hover:border-cyan-500/50 transition-colors">
//                                         {historyCase.suspectIdPhoto ? (
//                                             <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
//                                         ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-4xl text-cyan-800" /></div>}
//                                         <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">MATCH</div>
//                                     </div>

//                                     {/* Details */}
//                                     <div className="flex-1 flex flex-col justify-between">
//                                         <div className="flex justify-between items-start">
//                                             <div>
//                                                 <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                                 <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                     <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
//                                                     <span className="text-xs font-bold text-zinc-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
//                                                     <span className="text-xs font-bold text-zinc-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaCalendarAlt className="text-cyan-600"/> {formatDate(historyCase.createdAt)}</span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
//                                             <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
//                                                 <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
//                                                     CASE ID <FaCopy className="text-zinc-500 group-hover:text-cyan-400 transition"/>
//                                                 </span>
//                                                 <div className="flex items-center gap-3 cursor-pointer group/id bg-[#0a192f] px-4 py-2 rounded-xl border border-cyan-900/40 hover:border-cyan-500/50 transition shadow-inner">
//                                                     <span className="text-sm font-mono text-cyan-100 font-bold truncate">{historyCase._id}</span>
//                                                 </div>
//                                             </div>

//                                             <button 
//                                                 onClick={() => handleViewCase(historyCase._id)}
//                                                 className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-black uppercase px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:scale-105 active:scale-95"
//                                             >
//                                                 {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW REPORT <FaExternalLinkAlt className="text-sm" /></>}
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))
//                         ) : (
//                             <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                 <FaDatabase className="text-8xl mb-6 text-cyan-900" />
//                                 <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">{hasSearched ? "No Matches Found" : "Awaiting Input"}</p>
//                                 <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">{hasSearched ? "Try another image." : "Upload an image to start."}</p>
//                             </div>
//                         )}
//                     </div>
//                 </GlassPanel>
//             </div>
//         </div>

//         <style>{`
//             .custom-scrollbar::-webkit-scrollbar { width: 8px; }
//             .custom-scrollbar::-webkit-scrollbar-track { background: rgba(6,182,212,0.05); }
//             .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
//             .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #06b6d4; }
//         `}</style>
//     </div>
//   );
// };

// export default FaceSearch;









import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { 
  FaUserSecret, FaArrowLeft, FaSearch, FaCloudUploadAlt,
  FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
  FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
  FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
  FaBolt, FaCamera, FaSpinner, FaServer
} from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";

// --- CONFIGURATION ---
const ASSETS = {
    BG: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771424254/face-bg_j8grqa.png",
    LOGO_LEFT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1770304918/CrimeTrack_abbtdr.png",
    LOGO_RIGHT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771074848/MH_POLICE_LOGO_WHITE_wmf9hd.png"
};

// --- REUSABLE GLASS PANEL ---
const GlassPanel = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
    className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
  >
    {/* Glowing Corner Accents */}
    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-500/50 rounded-tl-2xl pointer-events-none"></div>
    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-500/50 rounded-br-2xl pointer-events-none"></div>
    {children}
  </motion.div>
);

const FaceSearch = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

  // --- STATE ---
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [logs, setLogs] = useState([]);
  const [viewingId, setViewingId] = useState(null);

  const lensControls = useAnimation();
  const fileInputRef = useRef(null);
  const timerRef = useRef(null);

  // --- UTILS ---
  const formatDate = (dateString) => {
      try { return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(); } 
      catch { return "N/A"; }
  };

  const copyToClipboard = (text, label = "CASE ID") => {
      if (!text) return;
      navigator.clipboard.writeText(text);
      toast.success(`${label} COPIED`, {
          style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '8px', fontWeight: 'bold' },
          icon: '📋',
      });
  };

  // ✅ BUG FIX 1: ROLE BASED BACK NAVIGATION
  const handleBack = () => {
      if (userInfo.role === 'senior') {
          navigate('/senior');
      } else {
          navigate('/police'); // Default for police/admin
      }
  };

  // ✅ BUG FIX 2: ROLE BASED VIEW REPORT NAVIGATION
  const handleViewCase = (caseId) => {
      setViewingId(caseId);
      if (timerRef.current) clearTimeout(timerRef.current);
      
      timerRef.current = setTimeout(() => {
          if (userInfo.role === 'senior') {
              // Senior Route
              navigate(`/senior/case-file/${caseId}`);
          } else {
              // Police Route
              navigate(`/case-review/${caseId}`);
          }
      }, 1000);
  };

  const handleFileSelect = (e) => {
      const file = e.target.files[0];
      if (file) {
          setSelectedFile(file);
          setPreviewUrl(URL.createObjectURL(file));
          setHasSearched(false); // Reset search state
          setSearchResults([]);
          setLogs([]);
      }
  };

  // --- API CALL & SCAN LOGIC ---
  const startSearch = async () => {
      if (!selectedFile) return toast.error("Please upload an image first");

      setScanning(true);
      setHasSearched(true);
      setLogs(["INITIALIZING UPLOAD MODULE...", "ENCRYPTING IMAGE DATA..."]);

      // 1. Simulate Upload Delay & Animation Start
      setTimeout(() => {
          setLogs(prev => [...prev, "UPLOAD SUCCESSFUL", "INITIATING NEURAL SCAN...", "CONNECTING TO NCRB DATABASE..."]);
      }, 1500);

      try {
          const formData = new FormData();
          formData.append("image", selectedFile);

          const config = { headers: { Authorization: `Bearer ${userInfo.token}`, "Content-Type": "multipart/form-data" } };
          
          // Actual API Call
          const { data } = await axios.post("http://localhost:5000/api/crime/search-face", formData, config);

          // 2. Simulate Processing Time (to allow animation to play)
          setTimeout(() => {
              setSearchResults(data);
              setScanning(false);
              setLogs(prev => [
                  ...prev, 
                  "BIOMETRIC ANALYSIS COMPLETE", 
                  `DATABASE SCAN FINISHED`,
                  `> IDENTITY VERIFIED: ${data.length > 0 ? "MATCH FOUND" : "NEGATIVE"}`
              ]);
              
              if(data.length > 0) toast.success(`${data.length} Matches Found!`);
              else toast.error("No matches found in database.");
              
          }, 4500); // 4.5s Total Animation Time

      } catch (error) {
          console.error(error);
          setScanning(false);
          toast.error("Search Failed");
          setLogs(prev => [...prev, "ERROR: SEARCH FAILED", "CONNECTION TERMINATED"]);
      }
  };

  // --- ANIMATION CONTROLS ---
  useEffect(() => {
    if (scanning) {
        lensControls.start({
            x: [0, 60, -60, 30, -30, 0],
            y: [0, -30, 30, -20, 20, 0],
            transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
        });
    }
  }, [scanning, lensControls]);

  // --- RENDER: SCANNING OVERLAY ---
  if (scanning) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-50 blur-[3px]" />
                <div className="absolute inset-0 bg-[#0a192f]/80"></div>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-cyan-500/20"></div>
                    <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
                    <div className="absolute inset-4 rounded-full border-b-4 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
                    <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-cyan-900/50 shadow-[0_0_80px_rgba(6,182,212,0.5)] bg-black">
                        <img src={previewUrl} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
                        <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
                            style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
                             <img src={previewUrl} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />
                             <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
                        </motion.div>
                        <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-2 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
                    </div>
                </div>
                <h2 className="mt-10 text-4xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg">SEARCHING DATABASE</h2>
            </div>
        </div>
      );
  }

  // --- RENDER: MAIN DASHBOARD ---
  return (
    <div className="h-screen w-full bg-black text-slate-200 font-sans overflow-hidden flex flex-col relative">
        
        {/* Background Layer */}
        <div className="fixed inset-0 z-0">
            <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-60 blur-[3px]" />
            <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* --- HEADER --- */}
        <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/90 backdrop-blur-xl border-b border-cyan-500/30 shadow-2xl">
            <div className="flex items-center gap-8">
                <button onClick={handleBack} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
                    <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-5 border-l-2 border-cyan-500/30 pl-8 h-16">
                    <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                    <div className="flex flex-col justify-center">
                        <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
                            CrimeTrack <span className="text-cyan-400">Search</span>
                        </h1>
                        <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Global Face Recognition</span>
                    </div>
                </div>
            </div>

            {/* Siren Effect */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
                <div className="relative w-8 h-8">
                    <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-8 h-8 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_20px_#ef4444]"></div>
                </div>
                <span className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Search Mode</span>
            </div>

            <div className="flex items-center gap-8">
                <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${hasSearched && searchResults.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
                    <div className={`w-3 h-3 rounded-full ${hasSearched && searchResults.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
                    <span className="text-sm font-black uppercase tracking-widest">
                        {hasSearched ? (searchResults.length > 0 ? `${searchResults.length} MATCHES FOUND` : 'NO MATCHES') : 'WAITING FOR INPUT'}
                    </span>
                </div>
                <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
            </div>
        </header>

        {/* --- MAIN LAYOUT --- */}
        <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
            
            {/* --- LEFT COLUMN (Upload & Logs) --- */}
            <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                
                {/* 1. UPLOAD PANEL (Upper Half) */}
                <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
                    <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
                        <FaCamera className="text-xl" /> Upload Suspect
                    </h3>

                    <div className="flex-1 w-full flex flex-col items-center justify-center">
                        <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
                        
                        <div className="relative mb-6">
                            <div className="w-48 h-48 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                                <div 
                                    onClick={() => fileInputRef.current.click()}
                                    className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-900 relative cursor-pointer hover:border-cyan-500 transition-colors group flex items-center justify-center"
                                >
                                    {previewUrl ? (
                                        <img src={previewUrl} alt="Upload" className="w-full h-full object-cover filter contrast-125" />
                                    ) : (
                                        <div className="text-center p-4">
                                            <FaCloudUploadAlt className="text-4xl text-slate-500 group-hover:text-cyan-400 mx-auto mb-2 transition-colors" />
                                            <span className="text-[10px] text-slate-400 group-hover:text-white uppercase font-bold">Click to Upload</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {previewUrl && !scanning && (
                            <button 
                                onClick={startSearch}
                                className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3"
                            >
                                <FaSearch /> Start Face Scan
                            </button>
                        )}
                        
                        {!previewUrl && (
                            <p className="text-xs text-slate-500 font-mono text-center px-4">
                                Upload a clear frontal face image to search the entire criminal database.
                            </p>
                        )}
                    </div>
                </GlassPanel>

                {/* 2. LIVE LOGS PANEL (Lower Half) */}
                <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
                    <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
                    <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
                        <span>Search_Log.exe</span>
                        <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
                    </div>
                    <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
                        {logs.length === 0 && <div className="text-slate-600 italic text-xs">Waiting for initialization...</div>}
                        {logs.map((log, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
                                {log}
                            </motion.div>
                        ))}
                        {scanning && <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>}
                    </div>
                </div>
            </div>

            {/* --- RIGHT COLUMN: HISTORY (Scrollable) --- */}
            <div className="col-span-8 h-full flex flex-col min-h-0">
                <GlassPanel className="h-full flex flex-col border-l-4 border-l-cyan-500 shadow-2xl">
                    {/* Panel Header */}
                    <div className="flex-none p-8 border-b border-cyan-500/20 flex justify-between items-center bg-[#0a192f]/60">
                        <div className="flex items-center gap-5">
                            <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                                <FaDatabase className="text-cyan-400 text-2xl" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
                                    Search <span className="text-cyan-400 font-light">Results</span>
                                </h3>
                                <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">
                                    {hasSearched ? "Detection Complete" : "Waiting for Upload"}
                                </p>
                            </div>
                        </div>
                        <motion.div 
                            animate={{ rotate: [0, 360] }} 
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="text-cyan-500/30 text-5xl"
                        >
                            <FaGlobeAmericas />
                        </motion.div>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
                        {searchResults.length > 0 ? (
                            searchResults.map((historyCase, idx) => (
                                <motion.div 
                                    key={historyCase._id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group relative bg-[#050b14]/90 border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-1 overflow-hidden"
                                >
                                    {/* Left Border Accent */}
                                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-cyan-800 group-hover:bg-cyan-400 transition-colors"></div>

                                    {/* Photo & Index */}
                                    <div className="w-28 h-28 shrink-0 bg-black rounded-3xl overflow-hidden border-2 border-cyan-900/60 relative shadow-inner group-hover:border-cyan-500/50 transition-colors">
                                        {historyCase.suspectIdPhoto ? (
                                            <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
                                        ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-4xl text-cyan-800" /></div>}
                                        <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">MATCH</div>
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
                                                <div className="flex flex-wrap items-center gap-4 mt-3">
                                                    <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
                                                    <span className="text-xs font-bold text-zinc-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
                                                    <span className="text-xs font-bold text-zinc-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaCalendarAlt className="text-cyan-600"/> {formatDate(historyCase.createdAt)}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
                                            <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
                                                {/* Zinc/Grey Label */}
                                                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                                                    CASE ID <FaCopy className="text-zinc-500 group-hover:text-cyan-400 transition"/>
                                                </span>
                                                <div className="flex items-center gap-3 cursor-pointer group/id bg-[#0a192f] px-4 py-2 rounded-xl border border-cyan-900/40 hover:border-cyan-500/50 transition shadow-inner">
                                                    <span className="text-sm font-mono text-cyan-100 font-bold truncate">{historyCase._id}</span>
                                                </div>
                                            </div>

                                            <button 
                                                onClick={() => handleViewCase(historyCase._id)}
                                                className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-black uppercase px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:scale-105 active:scale-95"
                                            >
                                                {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW REPORT <FaExternalLinkAlt className="text-sm" /></>}
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
                                <FaDatabase className="text-8xl mb-6 text-cyan-900" />
                                <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">{hasSearched ? "No Matches Found" : "Awaiting Input"}</p>
                                <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">{hasSearched ? "Try another image." : "Upload an image to start."}</p>
                            </div>
                        )}
                    </div>
                </GlassPanel>
            </div>
        </div>

        <style>{`
            .custom-scrollbar::-webkit-scrollbar { width: 8px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: rgba(6,182,212,0.05); }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #06b6d4; }
        `}</style>
    </div>
  );
};

export default FaceSearch;