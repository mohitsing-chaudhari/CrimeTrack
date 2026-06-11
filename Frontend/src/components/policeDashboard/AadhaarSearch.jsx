// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaArrowLeft, FaSearch, FaCalendarAlt, FaMapMarkerAlt, 
//   FaIdBadge, FaFingerprint, FaCopy, FaDatabase, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaIdCard
// } from "react-icons/fa";
// import { motion } from "framer-motion";

// const ASSETS = {
//   BG: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771424254/face-bg_j8grqa.png",
//   LOGO_LEFT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1770304918/CrimeTrack_abbtdr.png",
//   LOGO_RIGHT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771074848/MH_POLICE_LOGO_WHITE_wmf9hd.png"
// };

// const GlassPanel = ({ children, className = "", delay = 0 }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
//     className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-amber-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
//   >
//     <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-500/50 rounded-tl-2xl pointer-events-none"></div>
//     <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-500/50 rounded-br-2xl pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// const AadhaarSearch = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
  
//   const targetApp = location.state?.targetApp || null;

//   const [searchInput, setSearchInput] = useState("");
//   const [scanning, setScanning] = useState(false);
//   const [scanned, setScanned] = useState(false);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [logs, setLogs] = useState([]);

//   useEffect(() => {
//       if (targetApp) {
//           toast.success("Ready to scan Aadhaar against FIR Database");
//       }
//   }, [targetApp]);

//   const handleScan = async (e) => {
//       e.preventDefault();
//       if (!searchInput || searchInput.length < 12) {
//           return toast.error("Enter a valid 12-digit Aadhaar Number.");
//       }

//       setScanning(true);
//       setScanned(false);
//       setLinkedHistory([]);

//       // Start Log Animation
//       let i = 0;
//       setLogs([]);
//       const sequence = [
//           `> SYSTEM INITIALIZED...`,
//           `> OFFICER: ${userInfo.name?.toUpperCase()}`,
//           `> TARGET AADHAAR: ${searchInput}`,
//           `> CONNECTING TO FIR SECURE DATABASE...`,
//           `> SCANNING OFFICIAL RECORDS...`,
//           `> CROSS-REFERENCING ID PROOFS...`,
//           `> RETRIEVING MATCHES...`
//       ];
      
//       const logInterval = setInterval(() => {
//           if(i < sequence.length) {
//               setLogs(prev => [...prev, sequence[i]]);
//               i++;
//           } else {
//               clearInterval(logInterval);
//           }
//       }, 500);

//       try {
//           const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//           // Fetch all crimes and filter on frontend for strict FIR matches
//           const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
          
//           if (Array.isArray(data)) {
//               const history = data.filter(c => {
//                   // STRICT LOGIC: Must be an official FIR/NCR record
//                   if (!c.officialRecord || !c.officialRecord.recordNumber) return false;
                  
//                   const accusedAadhar = c.officialRecord.accused?.idProofNumber || c.suspectAadhar;
//                   return accusedAadhar === searchInput;
//               });
              
//               setTimeout(() => {
//                   setLinkedHistory(history);
//                   setLogs(prev => [...prev, `> RESULT: ${history.length > 0 ? "CRITICAL FIR MATCH DETECTED" : "NO FIR RECORDS FOUND"}`]);
//                   setScanning(false);
//                   setScanned(true);
//               }, 3500); // Simulate processing time
//           }
//       } catch (err) {
//           console.error(err);
//           setScanning(false);
//           toast.error("Failed to query database.");
//       }
//   };

//   const copyToClipboard = (text) => {
//       navigator.clipboard.writeText(text);
//       toast.success(`COPIED`, { style: { background: '#0a192f', color: '#fbbf24', border: '1px solid #d97706' } });
//   };

//   return (
//     <div className="h-screen w-full bg-black p-[2px] overflow-hidden">
//         <div className="h-full w-full bg-[#050b14] text-slate-200 font-sans relative overflow-hidden flex flex-col rounded-[20px] border border-amber-900/30">
            
//             {/* Background Layer */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-30 filter sepia saturate-150 hue-rotate-15" />
//                 <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/90 via-[#1a0f00]/85 to-[#050b14]/95"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
//             </div>

//             {/* --- HEADER --- */}
//             <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#1a0f00]/80 backdrop-blur-md border-b border-amber-500/20 shadow-2xl">
//                 <div className="flex items-center gap-8">
//                     <button onClick={() => navigate(-1)} className="p-3 bg-amber-950/40 hover:bg-amber-500/30 border border-amber-500/40 rounded-2xl transition-all text-amber-400 hover:text-white">
//                         <FaArrowLeft className="text-xl" />
//                     </button>
//                     <div className="flex items-center gap-4 border-l-2 border-amber-500/30 pl-8 h-16">
//                         <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
//                         <div className="flex flex-col justify-center">
//                             <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                                 UID <span className="text-amber-400">Verification</span>
//                             </h1>
//                             <span className="text-xs font-mono text-amber-200/70 uppercase tracking-[0.3em] font-bold mt-1">Official FIR Database</span>
//                         </div>
//                     </div>
//                 </div>

//                 {targetApp && (
//                     <div className="flex items-center gap-4 bg-amber-500/10 px-6 py-2 rounded-xl border border-amber-500/30">
//                         <img src={targetApp.applicantPhoto} alt="Target" className="w-10 h-10 rounded-full object-cover border border-amber-400" />
//                         <div>
//                             <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Target Applicant</p>
//                             <p className="text-sm font-black text-white">{targetApp.fullName}</p>
//                         </div>
//                     </div>
//                 )}
//             </header>

//             {/* --- MAIN LAYOUT --- */}
//             <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
                
//                 {/* --- LEFT COLUMN --- */}
//                 <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                    
//                     {/* Scanner Input Panel */}
//                     <GlassPanel className="h-[60%] flex flex-col p-6 border-t-4 border-t-amber-500 shadow-2xl">
//                         <h3 className="text-amber-400 font-bold text-sm uppercase tracking-[0.2em] mb-4 flex items-center gap-2 border-b border-amber-500/20 pb-3">
//                             <FaIdCard className="text-xl" /> Enter Aadhaar Number
//                         </h3>
                        
//                         <form onSubmit={handleScan} className="flex flex-col flex-1 mt-4">
//                             <div className="flex items-center bg-black/50 rounded-xl border border-amber-500/40 p-4 focus-within:border-amber-400 transition-colors shadow-inner mb-6">
//                                 <FaFingerprint className="text-amber-500 text-2xl mr-4" />
//                                 <input 
//                                     type="text" 
//                                     maxLength="12"
//                                     value={searchInput}
//                                     onChange={(e) => setSearchInput(e.target.value)}
//                                     placeholder="XXXX XXXX XXXX" 
//                                     className="bg-transparent outline-none text-white font-mono text-2xl tracking-[0.2em] w-full placeholder-slate-700" 
//                                     required
//                                 />
//                             </div>

//                             {/* SCANNED CARD VISUAL */}
//                             <div className="flex-1 flex items-center justify-center relative mb-6">
//                                 <div className={`w-64 h-40 rounded-xl border-2 ${scanning ? 'border-amber-400' : 'border-slate-700'} bg-slate-900 shadow-xl overflow-hidden relative flex flex-col justify-between p-4`}>
//                                     <div className="flex justify-between items-start">
//                                         <FaIdCard className={`text-4xl ${scanning ? 'text-amber-500 animate-pulse' : 'text-slate-600'}`} />
//                                         <div className="w-10 h-10 bg-slate-800 rounded border border-slate-700"></div>
//                                     </div>
//                                     <div className="space-y-2 mt-4">
//                                         <div className="h-2 w-3/4 bg-slate-800 rounded"></div>
//                                         <div className="h-2 w-1/2 bg-slate-800 rounded"></div>
//                                     </div>
                                    
//                                     {/* Scanning Laser */}
//                                     {scanning && (
//                                         <motion.div 
//                                             animate={{ top: ["0%", "100%", "0%"] }} 
//                                             transition={{ duration: 2, repeat: Infinity, ease: "linear" }} 
//                                             className="absolute left-0 right-0 h-1 bg-amber-400 shadow-[0_0_15px_#f59e0b] z-20" 
//                                         />
//                                     )}
//                                 </div>
//                             </div>

//                             <button 
//                                 type="submit" 
//                                 disabled={scanning}
//                                 className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-black uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
//                             >
//                                 {scanning ? <FaFingerprint className="animate-pulse text-xl" /> : <FaSearch className="text-xl" />}
//                                 {scanning ? 'SCANNING FIR DATABASE...' : 'INITIATE RECORD SCAN'}
//                             </button>
//                         </form>
//                     </GlassPanel>

//                     {/* LIVE LOGS PANEL */}
//                     <div className="h-[40%] bg-black/80 border border-amber-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                         <div className="absolute top-0 left-0 w-full h-1 bg-amber-500 shadow-[0_0_15px_#f59e0b]"></div>
//                         <div className="flex items-center justify-between mb-4 text-amber-500 text-xs uppercase tracking-widest border-b border-amber-900/50 pb-2 font-bold">
//                             <span>UID_Search.exe</span>
//                         </div>
//                         <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                             {logs.map((log, i) => (
//                                 <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-amber-300 font-medium border-l-2 border-amber-500/30 pl-3">
//                                     {log}
//                                 </motion.div>
//                             ))}
//                             {scanning && <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-amber-500 ml-1 align-middle"></motion.div>}
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- RIGHT COLUMN: HISTORY --- */}
//                 <div className="col-span-8 h-full flex flex-col min-h-0">
//                     <GlassPanel className="h-full flex flex-col border-l-4 border-l-amber-500 shadow-2xl">
//                         <div className="flex-none p-8 border-b border-amber-500/20 flex justify-between items-center bg-[#1a0f00]/60">
//                             <div className="flex items-center gap-5">
//                                 <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
//                                     <FaDatabase className="text-amber-400 text-2xl" />
//                                 </div>
//                                 <div>
//                                     <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
//                                         FIR RECORD <span className="text-amber-400 font-light">MATCHES</span>
//                                     </h3>
//                                     <p className="text-xs text-amber-200/60 uppercase tracking-widest mt-1 font-bold">Strict FIR/NCR Database Scan</p>
//                                 </div>
//                             </div>
//                             <FaGlobeAmericas className="text-amber-500/20 text-5xl" />
//                         </div>

//                         <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
//                             {!scanned ? (
//                                 <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60">
//                                     <FaIdBadge className="text-8xl mb-6 text-amber-900/50" />
//                                     <p className="text-xl font-black uppercase tracking-widest text-amber-800/70">Awaiting Input</p>
//                                 </div>
//                             ) : linkedHistory.length > 0 ? (
//                                 linkedHistory.map((historyCase, idx) => (
//                                     <motion.div 
//                                         key={historyCase._id}
//                                         initial={{ opacity: 0, x: 20 }}
//                                         animate={{ opacity: 1, x: 0 }}
//                                         transition={{ delay: idx * 0.1 }}
//                                         className="group relative bg-[#050b14]/90 border border-red-900/40 hover:border-red-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl overflow-hidden"
//                                     >
//                                         <div className="absolute left-0 top-0 bottom-0 w-2 bg-red-800 group-hover:bg-red-500 transition-colors"></div>
//                                         <div className="flex-1">
//                                             <h4 className="text-2xl font-black text-white uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                             <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                 <span className="text-xs bg-red-900/30 text-red-400 px-3 py-1 rounded-lg border border-red-800/40 uppercase tracking-wide font-bold">{historyCase.officialRecord?.recordType} - {historyCase.crimeType}</span>
//                                                 <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-red-500"/> {historyCase.selectedStation}</span>
//                                             </div>
//                                             <div className="mt-4 pt-4 border-t border-red-900/30">
//                                                 <span className="text-xs font-bold text-zinc-400 uppercase flex items-center gap-2 mb-2">OFFICIAL RECORD NO.</span>
//                                                 <span className="text-lg font-mono text-red-100 font-bold">{historyCase.officialRecord?.recordNumber}</span>
//                                             </div>
//                                             <button 
//                                                 onClick={() => navigate(`/case-review/${historyCase._id}`)}
//                                                 className="mt-4 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase px-6 py-3 rounded-xl border border-slate-600 transition-all"
//                                             >
//                                                 View FIR File <FaExternalLinkAlt />
//                                             </button>
//                                         </div>
//                                     </motion.div>
//                                 ))
//                             ) : (
//                                 <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                     <FaCheckCircle className="text-8xl mb-6 text-green-900" />
//                                     <p className="text-2xl font-black uppercase tracking-widest text-green-600">CLEAN RECORD</p>
//                                     <p className="text-sm font-mono mt-2 text-green-700/60 font-bold">No registered FIRs found for this Aadhaar.</p>
//                                 </div>
//                             )}
//                         </div>
//                     </GlassPanel>
//                 </div>
//             </div>

//             <style>{`
//                 .custom-scrollbar::-webkit-scrollbar { width: 8px; }
//                 .custom-scrollbar::-webkit-scrollbar-track { background: rgba(245,158,11,0.05); }
//                 .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(245,158,11,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
//                 .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #f59e0b; }
//             `}</style>
//         </div>
//     </div>
//   );
// };

// export default AadhaarSearch;












// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaArrowLeft, FaSearch, FaCalendarAlt, FaMapMarkerAlt, 
//   FaIdBadge, FaFingerprint, FaCopy, FaDatabase, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaIdCard, FaCheckCircle // ✅ Added FaCheckCircle
// } from "react-icons/fa";
// import { motion } from "framer-motion";

// const ASSETS = {
//   BG: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771424254/face-bg_j8grqa.png",
//   LOGO_LEFT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1770304918/CrimeTrack_abbtdr.png",
//   LOGO_RIGHT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771074848/MH_POLICE_LOGO_WHITE_wmf9hd.png"
// };

// const GlassPanel = ({ children, className = "", delay = 0 }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
//     className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-amber-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
//   >
//     <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-500/50 rounded-tl-2xl pointer-events-none"></div>
//     <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-500/50 rounded-br-2xl pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// const AadhaarSearch = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
  
//   const targetApp = location.state?.targetApp || null;

//   const [searchInput, setSearchInput] = useState("");
//   const [scanning, setScanning] = useState(false);
//   const [scanned, setScanned] = useState(false);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [logs, setLogs] = useState([]);

//   useEffect(() => {
//       if (targetApp) {
//           toast.success("Ready to scan Aadhaar against FIR Database");
//       }
//   }, [targetApp]);

//   const handleScan = async (e) => {
//       e.preventDefault();
//       if (!searchInput || searchInput.length < 12) {
//           return toast.error("Enter a valid 12-digit Aadhaar Number.");
//       }

//       setScanning(true);
//       setScanned(false);
//       setLinkedHistory([]);

//       // Start Log Animation
//       let i = 0;
//       setLogs([]);
//       const sequence = [
//           `> SYSTEM INITIALIZED...`,
//           `> OFFICER: ${userInfo.name?.toUpperCase()}`,
//           `> TARGET AADHAAR: ${searchInput}`,
//           `> CONNECTING TO FIR SECURE DATABASE...`,
//           `> SCANNING OFFICIAL RECORDS...`,
//           `> CROSS-REFERENCING ID PROOFS...`,
//           `> RETRIEVING MATCHES...`
//       ];
      
//       const logInterval = setInterval(() => {
//           if(i < sequence.length) {
//               setLogs(prev => [...prev, sequence[i]]);
//               i++;
//           } else {
//               clearInterval(logInterval);
//           }
//       }, 500);

//       try {
//           const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//           // Fetch all crimes and filter on frontend for strict FIR matches
//           const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
          
//           if (Array.isArray(data)) {
//               const history = data.filter(c => {
//                   // STRICT LOGIC: Must be an official FIR/NCR record
//                   if (!c.officialRecord || !c.officialRecord.recordNumber) return false;
                  
//                   const accusedAadhar = c.officialRecord.accused?.idProofNumber || c.suspectAadhar;
//                   return accusedAadhar === searchInput;
//               });
              
//               setTimeout(() => {
//                   setLinkedHistory(history);
//                   setLogs(prev => [...prev, `> RESULT: ${history.length > 0 ? "CRITICAL FIR MATCH DETECTED" : "NO FIR RECORDS FOUND"}`]);
//                   setScanning(false);
//                   setScanned(true);
//               }, 3500); // Simulate processing time
//           }
//       } catch (err) {
//           console.error(err);
//           setScanning(false);
//           toast.error("Failed to query database.");
//       }
//   };

//   const copyToClipboard = (text) => {
//       navigator.clipboard.writeText(text);
//       toast.success(`COPIED`, { style: { background: '#0a192f', color: '#fbbf24', border: '1px solid #d97706' } });
//   };

//   return (
//     <div className="h-screen w-full bg-black p-[2px] overflow-hidden">
//         <div className="h-full w-full bg-[#050b14] text-slate-200 font-sans relative overflow-hidden flex flex-col rounded-[20px] border border-amber-900/30">
            
//             {/* Background Layer */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-30 filter sepia saturate-150 hue-rotate-15" />
//                 <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/90 via-[#1a0f00]/85 to-[#050b14]/95"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
//             </div>

//             {/* --- HEADER --- */}
//             <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#1a0f00]/80 backdrop-blur-md border-b border-amber-500/20 shadow-2xl">
//                 <div className="flex items-center gap-8">
//                     <button onClick={() => navigate(-1)} className="p-3 bg-amber-950/40 hover:bg-amber-500/30 border border-amber-500/40 rounded-2xl transition-all text-amber-400 hover:text-white">
//                         <FaArrowLeft className="text-xl" />
//                     </button>
//                     <div className="flex items-center gap-4 border-l-2 border-amber-500/30 pl-8 h-16">
//                         <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
//                         <div className="flex flex-col justify-center">
//                             <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                                 UID <span className="text-amber-400">Verification</span>
//                             </h1>
//                             <span className="text-xs font-mono text-amber-200/70 uppercase tracking-[0.3em] font-bold mt-1">Official FIR Database</span>
//                         </div>
//                     </div>
//                 </div>

//                 {targetApp && (
//                     <div className="flex items-center gap-4 bg-amber-500/10 px-6 py-2 rounded-xl border border-amber-500/30">
//                         <img src={targetApp.applicantPhoto} alt="Target" className="w-10 h-10 rounded-full object-cover border border-amber-400" />
//                         <div>
//                             <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Target Applicant</p>
//                             <p className="text-sm font-black text-white">{targetApp.fullName}</p>
//                         </div>
//                     </div>
//                 )}
//             </header>

//             {/* --- MAIN LAYOUT --- */}
//             <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
                
//                 {/* --- LEFT COLUMN --- */}
//                 <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                    
//                     {/* Scanner Input Panel */}
//                     <GlassPanel className="h-[60%] flex flex-col p-6 border-t-4 border-t-amber-500 shadow-2xl">
//                         <h3 className="text-amber-400 font-bold text-sm uppercase tracking-[0.2em] mb-4 flex items-center gap-2 border-b border-amber-500/20 pb-3">
//                             <FaIdCard className="text-xl" /> Enter Aadhaar Number
//                         </h3>
                        
//                         <form onSubmit={handleScan} className="flex flex-col flex-1 mt-4">
//                             <div className="flex items-center bg-black/50 rounded-xl border border-amber-500/40 p-4 focus-within:border-amber-400 transition-colors shadow-inner mb-6">
//                                 <FaFingerprint className="text-amber-500 text-2xl mr-4" />
//                                 <input 
//                                     type="text" 
//                                     maxLength="12"
//                                     value={searchInput}
//                                     onChange={(e) => setSearchInput(e.target.value)}
//                                     placeholder="XXXX XXXX XXXX" 
//                                     className="bg-transparent outline-none text-white font-mono text-2xl tracking-[0.2em] w-full placeholder-slate-700" 
//                                     required
//                                 />
//                             </div>

//                             {/* SCANNED CARD VISUAL */}
//                             <div className="flex-1 flex items-center justify-center relative mb-6">
//                                 <div className={`w-64 h-40 rounded-xl border-2 ${scanning ? 'border-amber-400' : 'border-slate-700'} bg-slate-900 shadow-xl overflow-hidden relative flex flex-col justify-between p-4`}>
//                                     <div className="flex justify-between items-start">
//                                         <FaIdCard className={`text-4xl ${scanning ? 'text-amber-500 animate-pulse' : 'text-slate-600'}`} />
//                                         <div className="w-10 h-10 bg-slate-800 rounded border border-slate-700"></div>
//                                     </div>
//                                     <div className="space-y-2 mt-4">
//                                         <div className="h-2 w-3/4 bg-slate-800 rounded"></div>
//                                         <div className="h-2 w-1/2 bg-slate-800 rounded"></div>
//                                     </div>
                                    
//                                     {/* Scanning Laser */}
//                                     {scanning && (
//                                         <motion.div 
//                                             animate={{ top: ["0%", "100%", "0%"] }} 
//                                             transition={{ duration: 2, repeat: Infinity, ease: "linear" }} 
//                                             className="absolute left-0 right-0 h-1 bg-amber-400 shadow-[0_0_15px_#f59e0b] z-20" 
//                                         />
//                                     )}
//                                 </div>
//                             </div>

//                             <button 
//                                 type="submit" 
//                                 disabled={scanning}
//                                 className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-black uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
//                             >
//                                 {scanning ? <FaFingerprint className="animate-pulse text-xl" /> : <FaSearch className="text-xl" />}
//                                 {scanning ? 'SCANNING FIR DATABASE...' : 'INITIATE RECORD SCAN'}
//                             </button>
//                         </form>
//                     </GlassPanel>

//                     {/* LIVE LOGS PANEL */}
//                     <div className="h-[40%] bg-black/80 border border-amber-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                         <div className="absolute top-0 left-0 w-full h-1 bg-amber-500 shadow-[0_0_15px_#f59e0b]"></div>
//                         <div className="flex items-center justify-between mb-4 text-amber-500 text-xs uppercase tracking-widest border-b border-amber-900/50 pb-2 font-bold">
//                             <span>UID_Search.exe</span>
//                         </div>
//                         <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                             {logs.map((log, i) => (
//                                 <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-amber-300 font-medium border-l-2 border-amber-500/30 pl-3">
//                                     {log}
//                                 </motion.div>
//                             ))}
//                             {scanning && <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-amber-500 ml-1 align-middle"></motion.div>}
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- RIGHT COLUMN: HISTORY --- */}
//                 <div className="col-span-8 h-full flex flex-col min-h-0">
//                     <GlassPanel className="h-full flex flex-col border-l-4 border-l-amber-500 shadow-2xl">
//                         <div className="flex-none p-8 border-b border-amber-500/20 flex justify-between items-center bg-[#1a0f00]/60">
//                             <div className="flex items-center gap-5">
//                                 <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
//                                     <FaDatabase className="text-amber-400 text-2xl" />
//                                 </div>
//                                 <div>
//                                     <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
//                                         FIR RECORD <span className="text-amber-400 font-light">MATCHES</span>
//                                     </h3>
//                                     <p className="text-xs text-amber-200/60 uppercase tracking-widest mt-1 font-bold">Strict FIR/NCR Database Scan</p>
//                                 </div>
//                             </div>
//                             <FaGlobeAmericas className="text-amber-500/20 text-5xl" />
//                         </div>

//                         <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
//                             {!scanned ? (
//                                 <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60">
//                                     <FaIdBadge className="text-8xl mb-6 text-amber-900/50" />
//                                     <p className="text-xl font-black uppercase tracking-widest text-amber-800/70">Awaiting Input</p>
//                                 </div>
//                             ) : linkedHistory.length > 0 ? (
//                                 linkedHistory.map((historyCase, idx) => (
//                                     <motion.div 
//                                         key={historyCase._id}
//                                         initial={{ opacity: 0, x: 20 }}
//                                         animate={{ opacity: 1, x: 0 }}
//                                         transition={{ delay: idx * 0.1 }}
//                                         className="group relative bg-[#050b14]/90 border border-red-900/40 hover:border-red-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl overflow-hidden"
//                                     >
//                                         <div className="absolute left-0 top-0 bottom-0 w-2 bg-red-800 group-hover:bg-red-500 transition-colors"></div>
//                                         <div className="flex-1">
//                                             <h4 className="text-2xl font-black text-white uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                             <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                 <span className="text-xs bg-red-900/30 text-red-400 px-3 py-1 rounded-lg border border-red-800/40 uppercase tracking-wide font-bold">{historyCase.officialRecord?.recordType} - {historyCase.crimeType}</span>
//                                                 <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-red-500"/> {historyCase.selectedStation}</span>
//                                             </div>
//                                             <div className="mt-4 pt-4 border-t border-red-900/30">
//                                                 <span className="text-xs font-bold text-zinc-400 uppercase flex items-center gap-2 mb-2">OFFICIAL RECORD NO.</span>
//                                                 <span className="text-lg font-mono text-red-100 font-bold">{historyCase.officialRecord?.recordNumber}</span>
//                                             </div>
//                                             <button 
//                                                 onClick={() => navigate(`/case-review/${historyCase._id}`)}
//                                                 className="mt-4 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase px-6 py-3 rounded-xl border border-slate-600 transition-all"
//                                             >
//                                                 View FIR File <FaExternalLinkAlt />
//                                             </button>
//                                         </div>
//                                     </motion.div>
//                                 ))
//                             ) : (
//                                 <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                     <FaCheckCircle className="text-8xl mb-6 text-green-900" />
//                                     <p className="text-2xl font-black uppercase tracking-widest text-green-600">CLEAN RECORD</p>
//                                     <p className="text-sm font-mono mt-2 text-green-700/60 font-bold">No registered FIRs found for this Aadhaar.</p>
//                                 </div>
//                             )}
//                         </div>
//                     </GlassPanel>
//                 </div>
//             </div>

//             <style>{`
//                 .custom-scrollbar::-webkit-scrollbar { width: 8px; }
//                 .custom-scrollbar::-webkit-scrollbar-track { background: rgba(245,158,11,0.05); }
//                 .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(245,158,11,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
//                 .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #f59e0b; }
//             `}</style>
//         </div>
//     </div>
//   );
// };

// export default AadhaarSearch;






import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { 
  FaArrowLeft, FaSearch, FaCalendarAlt, FaMapMarkerAlt, 
  FaIdBadge, FaFingerprint, FaCopy, FaDatabase, 
  FaGlobeAmericas, FaExternalLinkAlt, FaIdCard, FaCheckCircle 
} from "react-icons/fa";
import { motion } from "framer-motion";

const ASSETS = {
  BG: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771424254/face-bg_j8grqa.png",
  LOGO_LEFT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1770304918/CrimeTrack_abbtdr.png",
  LOGO_RIGHT: "https://res.cloudinary.com/dukrcgv8s/image/upload/v1771074848/MH_POLICE_LOGO_WHITE_wmf9hd.png"
};

const GlassPanel = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
    className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-amber-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
  >
    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-500/50 rounded-tl-2xl pointer-events-none"></div>
    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-500/50 rounded-br-2xl pointer-events-none"></div>
    {children}
  </motion.div>
);

const AadhaarSearch = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
  
  const targetApp = location.state?.targetApp || null;

  const [searchInput, setSearchInput] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [linkedHistory, setLinkedHistory] = useState([]);
  const [logs, setLogs] = useState([]);

  // Auto-fill Aadhaar if coming from PCC Verification
  useEffect(() => {
      if (targetApp && targetApp.aadhar) {
          toast.success("Ready to scan Target Aadhaar");
          setSearchInput(targetApp.aadhar);
      }
  }, [targetApp]);

  const handleScan = async (e) => {
      e.preventDefault();
      // Remove spaces if any
      const cleanInput = searchInput.replace(/\s+/g, '');

      if (!cleanInput || cleanInput.length !== 12) {
          return toast.error("Enter a valid 12-digit Aadhaar Number.");
      }

      setScanning(true);
      setScanned(false);
      setLinkedHistory([]);

      let i = 0;
      setLogs([]);
      const sequence = [
          `> SYSTEM INITIALIZED...`,
          `> OFFICER: ${userInfo.name?.toUpperCase()}`,
          `> TARGET AADHAAR: ${cleanInput}`,
          `> BYPASSING STATION LIMITS...`,
          `> CONNECTING TO GLOBAL DATABASE...`,
          `> SCANNING SUSPECT RECORDS...`,
          `> MATCHING AADHAAR VECTORS...`
      ];
      
      const logInterval = setInterval(() => {
          if(i < sequence.length) {
              setLogs(prev => [...prev, sequence[i]]);
              i++;
          } else {
              clearInterval(logInterval);
          }
      }, 500);

      try {
          const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
          
          // ✅ FIX: Added ?bypassStation=true so backend sends ALL records, not just the officer's station
          const { data } = await axios.get("http://localhost:5000/api/crime/all?bypassStation=true", config);
          
          if (Array.isArray(data)) {
              
              // ✅ "SIDHI BAAT" SCHEMA MATCHING
              const history = data.filter(c => {
                  // Check Citizen input suspect aadhar
                  const basicAadhar = c.suspectAadhar ? String(c.suspectAadhar).trim() : "";
                  // Check Official FIR accused aadhar
                  const officialAadhar = c.officialRecord?.accused?.idProofNumber ? String(c.officialRecord.accused.idProofNumber).trim() : "";
                  
                  return basicAadhar === cleanInput || officialAadhar === cleanInput;
              });
              
              setTimeout(() => {
                  setLinkedHistory(history);
                  setLogs(prev => [...prev, `> RESULT: ${history.length > 0 ? "CRIMINAL RECORD FOUND" : "CLEAN RECORD"}`]);
                  setScanning(false);
                  setScanned(true);
              }, 3000); 
          }
      } catch (err) {
          console.error("Database Query Error:", err);
          setScanning(false);
          toast.error("Failed to query database.");
      }
  };

  return (
    <div className="h-screen w-full bg-black p-[2px] overflow-hidden">
        <div className="h-full w-full bg-[#050b14] text-slate-200 font-sans relative overflow-hidden flex flex-col rounded-[20px] border border-amber-900/30">
            
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-30 filter sepia saturate-150 hue-rotate-15" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/90 via-[#1a0f00]/85 to-[#050b14]/95"></div>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
            </div>

            {/* --- HEADER --- */}
            <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#1a0f00]/80 backdrop-blur-md border-b border-amber-500/20 shadow-2xl">
                <div className="flex items-center gap-8">
                    <button onClick={() => navigate(-1)} className="p-3 bg-amber-950/40 hover:bg-amber-500/30 border border-amber-500/40 rounded-2xl transition-all text-amber-400 hover:text-white">
                        <FaArrowLeft className="text-xl" />
                    </button>
                    <div className="flex items-center gap-4 border-l-2 border-amber-500/30 pl-8 h-16">
                        <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                        <div className="flex flex-col justify-center">
                            <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
                                UID <span className="text-amber-400">Verification</span>
                            </h1>
                            <span className="text-xs font-mono text-amber-200/70 uppercase tracking-[0.3em] font-bold mt-1">Suspect Database Scan</span>
                        </div>
                    </div>
                </div>

                {targetApp && (
                    <div className="flex items-center gap-4 bg-amber-500/10 px-6 py-2 rounded-xl border border-amber-500/30 shadow-inner">
                        <img src={targetApp.applicantPhoto} alt="Target" className="w-10 h-10 rounded-full object-cover border-2 border-amber-400" />
                        <div>
                            <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">PCC Target</p>
                            <p className="text-sm font-black text-white">{targetApp.fullName}</p>
                        </div>
                    </div>
                )}
            </header>

            {/* --- MAIN LAYOUT --- */}
            <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
                
                {/* --- LEFT COLUMN --- */}
                <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                    
                    {/* Scanner Input Panel */}
                    <GlassPanel className="h-[60%] flex flex-col p-6 border-t-4 border-t-amber-500 shadow-2xl">
                        <h3 className="text-amber-400 font-bold text-sm uppercase tracking-[0.2em] mb-4 flex items-center gap-2 border-b border-amber-500/20 pb-3">
                            <FaIdCard className="text-xl" /> Enter Aadhaar Number
                        </h3>
                        
                        <form onSubmit={handleScan} className="flex flex-col flex-1 mt-4">
                            <div className="flex items-center bg-black/50 rounded-xl border border-amber-500/40 p-4 focus-within:border-amber-400 transition-colors shadow-inner mb-6">
                                <FaFingerprint className="text-amber-500 text-2xl mr-4" />
                                <input 
                                    type="text" 
                                    maxLength="12"
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    placeholder="XXXX XXXX XXXX" 
                                    className="bg-transparent outline-none text-white font-mono text-2xl tracking-[0.2em] w-full placeholder-slate-700" 
                                    required
                                />
                            </div>

                            {/* SCANNED CARD VISUAL */}
                            <div className="flex-1 flex items-center justify-center relative mb-6">
                                <div className={`w-64 h-40 rounded-xl border-2 ${scanning ? 'border-amber-400' : 'border-slate-700'} bg-slate-900 shadow-xl overflow-hidden relative flex flex-col justify-between p-4`}>
                                    <div className="flex justify-between items-start">
                                        <FaIdCard className={`text-4xl ${scanning ? 'text-amber-500 animate-pulse' : 'text-slate-600'}`} />
                                        <div className="w-10 h-10 bg-slate-800 rounded border border-slate-700"></div>
                                    </div>
                                    <div className="space-y-2 mt-4">
                                        <div className="h-2 w-3/4 bg-slate-800 rounded"></div>
                                        <div className="h-2 w-1/2 bg-slate-800 rounded"></div>
                                    </div>
                                    
                                    {/* Scanning Laser */}
                                    {scanning && (
                                        <motion.div 
                                            animate={{ top: ["0%", "100%", "0%"] }} 
                                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }} 
                                            className="absolute left-0 right-0 h-1 bg-amber-400 shadow-[0_0_15px_#f59e0b] z-20" 
                                        />
                                    )}
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={scanning}
                                className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-black uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
                            >
                                {scanning ? <FaFingerprint className="animate-pulse text-xl" /> : <FaSearch className="text-xl" />}
                                {scanning ? 'SCANNING DATABASE...' : 'INITIATE RECORD SCAN'}
                            </button>
                        </form>
                    </GlassPanel>

                    {/* LIVE LOGS PANEL */}
                    <div className="h-[40%] bg-black/80 border border-amber-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 left-0 w-full h-1 bg-amber-500 shadow-[0_0_15px_#f59e0b]"></div>
                        <div className="flex items-center justify-between mb-4 text-amber-500 text-xs uppercase tracking-widest border-b border-amber-900/50 pb-2 font-bold">
                            <span>UID_Search.exe</span>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
                            {logs.map((log, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-amber-300 font-medium border-l-2 border-amber-500/30 pl-3">
                                    {log}
                                </motion.div>
                            ))}
                            {scanning && <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-amber-500 ml-1 align-middle"></motion.div>}
                        </div>
                    </div>
                </div>

                {/* --- RIGHT COLUMN: HISTORY --- */}
                <div className="col-span-8 h-full flex flex-col min-h-0">
                    <GlassPanel className="h-full flex flex-col border-l-4 border-l-amber-500 shadow-2xl">
                        <div className="flex-none p-8 border-b border-amber-500/20 flex justify-between items-center bg-[#1a0f00]/60">
                            <div className="flex items-center gap-5">
                                <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                                    <FaDatabase className="text-amber-400 text-2xl" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
                                        RECORD <span className="text-amber-400 font-light">MATCHES</span>
                                    </h3>
                                    <p className="text-xs text-amber-200/60 uppercase tracking-widest mt-1 font-bold">Global Database Check</p>
                                </div>
                            </div>
                            <FaGlobeAmericas className="text-amber-500/20 text-5xl" />
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
                            {!scanned ? (
                                <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60">
                                    <FaIdBadge className="text-8xl mb-6 text-amber-900/50" />
                                    <p className="text-xl font-black uppercase tracking-widest text-amber-800/70">Awaiting Input</p>
                                </div>
                            ) : linkedHistory.length > 0 ? (
                                linkedHistory.map((historyCase, idx) => (
                                    <motion.div 
                                        key={historyCase._id}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="group relative bg-[#050b14]/90 border border-red-900/40 hover:border-red-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl overflow-hidden"
                                    >
                                        <div className="absolute left-0 top-0 bottom-0 w-2 bg-red-800 group-hover:bg-red-500 transition-colors"></div>
                                        <div className="flex-1">
                                            <h4 className="text-2xl font-black text-white uppercase tracking-wide">{historyCase.suspectName || "UNKNOWN SUSPECT"}</h4>
                                            <div className="flex flex-wrap items-center gap-4 mt-3">
                                                <span className="text-xs bg-red-900/30 text-red-400 px-3 py-1 rounded-lg border border-red-800/40 uppercase tracking-wide font-bold">{historyCase.officialRecord?.recordType || "COMPLAINT"} - {historyCase.crimeType}</span>
                                                <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-red-500"/> {historyCase.selectedStation || "N/A"}</span>
                                            </div>
                                            <div className="mt-4 pt-4 border-t border-red-900/30">
                                                <span className="text-xs font-bold text-zinc-400 uppercase flex items-center gap-2 mb-2">CASE/RECORD NO.</span>
                                                <span className="text-lg font-mono text-red-100 font-bold">{historyCase.officialRecord?.recordNumber || historyCase._id}</span>
                                            </div>
                                            <button 
                                                onClick={() => navigate(`/case-review/${historyCase._id}`)}
                                                className="mt-4 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold uppercase px-6 py-3 rounded-xl border border-slate-600 transition-all"
                                            >
                                                View Case File <FaExternalLinkAlt />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
                                    <FaCheckCircle className="text-8xl mb-6 text-green-900" />
                                    <p className="text-2xl font-black uppercase tracking-widest text-green-600">CLEAN RECORD</p>
                                    <p className="text-sm font-mono mt-2 text-green-700/60 font-bold">No registered cases found for this Aadhaar.</p>
                                </div>
                            )}
                        </div>
                    </GlassPanel>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 8px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(245,158,11,0.05); }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(245,158,11,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #f59e0b; }
            `}</style>
        </div>
    </div>
  );
};

export default AadhaarSearch;