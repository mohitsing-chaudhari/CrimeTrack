// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, FaBolt, FaFileContract
// } from "react-icons/fa";
// import { motion, useAnimation } from "framer-motion";

// // --- ASSETS & CONFIGURATION ---
// // Using a reliable, high-res texture from Unsplash to ensure no crashes
// const REMOTE_BG_URL = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop";

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- COMPONENT STATE ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [typingText, setTypingText] = useState("");
//   const [fullText, setFullText] = useState("");
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const typingTimeoutRef = useRef(null);

//   // --- ANIMATION CONTROLLERS ---
//   const lensControls = useAnimation();

//   // --- UTILITIES ---
//   const formatDate = (dateString) => {
//       if (!dateString) return "N/A";
//       try {
//           return new Date(dateString).toLocaleDateString('en-GB', {
//               day: '2-digit', month: 'short', year: 'numeric'
//           }).toUpperCase();
//       } catch (e) { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text) => {
//       if (!text) return;
//       if (navigator.clipboard && navigator.clipboard.writeText) {
//           navigator.clipboard.writeText(text);
//           toast.success("SYSTEM ID COPIED", {
//               style: { background: '#0f172a', color: '#f59e0b', border: '1px solid #78350f', fontFamily: 'monospace', borderRadius: '0px' },
//               icon: '📋',
//           });
//       }
//   };

//   // --- 1. DATA FETCHING & LOGIC ---
//   useEffect(() => {
//     if (!id || id === "menu_access") {
//         setLoading(false);
//         setScanning(false);
//         return;
//     }

//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
            
//             if (foundCase) {
//                 setCurrentCase(foundCase);
                
//                 // BI-DIRECTIONAL LINKING LOGIC
//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false;
//                     const forwardLink = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//                     const backwardLink = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
//                     return forwardLink || backwardLink;
//                 });

//                 setLinkedHistory(history);
                
//                 // CONSOLE MESSAGE GENERATION
//                 const officerName = userInfo.name || "OFFICER";
//                 const matchCount = history.length;
                
//                 let msg = `> INITIALIZING CRIMETRACK v4.0...\n`;
//                 msg += `> AUTH_USER: ${officerName.toUpperCase()}\n`;
//                 msg += `> CONNECTING TO SECURE BIOMETRIC SERVER...\n`;
//                 msg += `> ACCESSING CASE FILE: [ ${foundCase._id} ]\n`;
//                 msg += `> MAPPING FACIAL NODES... DONE.\n`;
//                 msg += `> CROSS-REFERENCING NCRB DATABASE...\n`;
                
//                 if (matchCount > 0) {
//                     msg += `\n> [ALERT] BIOMETRIC MATCH CONFIRMED.\n`;
//                     msg += `> ${matchCount} LINKED RECORDS RETRIEVED.\n`;
//                     msg += `> SUSPECT STATUS: FLAGGED.`;
//                 } else {
//                     msg += `\n> [RESULT] SCAN COMPLETE.\n`;
//                     msg += `> NO LINKED RECORDS FOUND.`;
//                 }
                
//                 setFullText(msg);
//             }
//         }
//       } catch (err) {
//         console.error("System Error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [id]);

//   // --- 2. SEQUENCING ---
  
//   // Scanning Timer
//   useEffect(() => {
//     if (loading || !id || id === "menu_access") return;
//     const timer = setTimeout(() => setScanning(false), 5500); // 5.5s investigation sequence
//     return () => clearTimeout(timer);
//   }, [loading, id]);

//   // Typewriter Effect
//   useEffect(() => {
//     if (scanning || !fullText) return;
//     setTypingText(""); 
//     let index = 0;
//     const type = () => {
//       if (index < fullText.length) {
//         setTypingText((prev) => prev + fullText.charAt(index));
//         index++;
//         typingTimeoutRef.current = setTimeout(type, 15);
//       }
//     };
//     typingTimeoutRef.current = setTimeout(type, 15); 
//     return () => { if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current); };
//   }, [scanning, fullText]);

//   // Forensic Lens Animation Loop
//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 50, -50, 20, -20, 0],
//             y: [0, -30, 30, -10, 10, 0],
//             transition: { duration: 5, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- ANIMATION VARIANTS ---
//   const panelVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
//   };

//   // --- BACKGROUND COMPONENT (High-Performance) ---
//   const BackgroundLayer = () => (
//       <div className="fixed inset-0 z-0 bg-[#0b1121]">
//           {/* Base Image */}
//           <img 
//             src={REMOTE_BG_URL}
//             alt="Secure Environment" 
//             className="w-full h-full object-cover opacity-10 mix-blend-luminosity filter grayscale contrast-125" 
//           />
          
//           {/* Overlays for depth */}
//           <div className="absolute inset-0 bg-gradient-to-b from-[#0b1121] via-[#0f172a]/90 to-[#0b1121]"></div>
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0b1121_90%)]"></div>
          
//           {/* Technical Grid Pattern */}
//           <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
//       </div>
//   );

//   // --- RENDER START ---

//   // 1. MENU ACCESS (Idle State)
//   if (!id || id === "menu_access") {
//       return (
//         <div className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center font-sans overflow-hidden bg-[#0b1121]">
//             <BackgroundLayer />
//             <motion.div 
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 className="relative z-10 w-full max-w-lg border border-slate-800 bg-[#0f172a]/90 p-12 rounded-sm shadow-2xl backdrop-blur-md"
//             >
//                 {/* Decorative UI elements */}
//                 <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-amber-500"></div>
//                 <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-amber-500"></div>
//                 <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-amber-500"></div>
//                 <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-amber-500"></div>

//                 <div className="w-20 h-20 mx-auto border border-amber-900/50 rounded-full flex items-center justify-center mb-8 relative">
//                     <div className="absolute inset-0 border-t-2 border-amber-600 rounded-full animate-spin" style={{animationDuration: '3s'}}></div>
//                     <FaFingerprint className="text-4xl text-amber-600" />
//                 </div>
                
//                 <h2 className="text-2xl font-black tracking-[0.25em] text-white uppercase mb-2">CRIMETRACK</h2>
//                 <div className="text-[10px] text-amber-600 font-mono tracking-widest mb-8">SECURE INVESTIGATION TERMINAL</div>
                
//                 <p className="text-slate-500 text-xs font-mono mb-8 border-y border-slate-800 py-4">
//                     SYSTEM STANDBY. AUTHENTICATION VERIFIED.<br/>SELECT A CASE TO INITIATE INVESTIGATION.
//                 </p>
                
//                 <button 
//                     onClick={() => navigate('/police/complaints')} 
//                     className="w-full py-4 bg-amber-900/20 hover:bg-amber-900/30 border border-amber-700/50 text-amber-500 hover:text-amber-400 font-bold uppercase text-xs tracking-[0.2em] transition-all flex items-center justify-center gap-3 group"
//                 >
//                     <FaDatabase /> ACCESS DATABASE <FaArrowLeft className="rotate-180 group-hover:translate-x-1 transition-transform" />
//                 </button>
//             </motion.div>
//         </div>
//       );
//   }

//   // 2. SCANNING SEQUENCE (Hero Animation)
//   if (scanning) {
//       return (
//         <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden font-mono bg-black">
//             <BackgroundLayer />
            
//             <div className="relative z-10 flex flex-col items-center">
//                 {/* Main Scanning Frame */}
//                 <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                    
//                     {/* Rotating Radar Rings */}
//                     <div className="absolute inset-0 rounded-full border border-amber-900/30"></div>
//                     <div className="absolute inset-0 rounded-full border border-t-amber-500/50 border-r-transparent border-b-transparent border-l-transparent animate-spin" style={{ animationDuration: '3s' }}></div>
//                     <div className="absolute inset-8 rounded-full border border-b-amber-500/30 border-t-transparent border-l-transparent border-r-transparent animate-spin" style={{ animationDuration: '5s', animationDirection: 'reverse' }}></div>
                    
//                     {/* Fixed Crosshairs */}
//                     <div className="absolute top-0 inset-x-0 h-full w-px bg-amber-500/10 mx-auto"></div>
//                     <div className="absolute left-0 inset-y-0 w-full h-px bg-amber-500/10 my-auto"></div>

//                     {/* Image Container with Lens Mask */}
//                     <div className="relative w-64 h-64 overflow-hidden border border-amber-900/50 bg-[#050b14]">
                        
//                         {/* Layer 1: Base Image (Grayscale, Dim, Gritty) */}
//                         {currentCase?.suspectIdPhoto ? (
//                             <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-[0.3] contrast-125" alt="base" />
//                         ) : <FaUserSecret className="w-full h-full p-16 text-slate-800" />}

//                         {/* Layer 2: Forensic Lens (Revealed by Mask) */}
//                         <motion.div 
//                             animate={lensControls}
//                             className="absolute inset-0 pointer-events-none"
//                             style={{
//                                 // This creates the "Hole" effect
//                                 maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)',
//                                 WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', 
//                                 maskRepeat: 'no-repeat',
//                                 WebkitMaskRepeat: 'no-repeat',
//                             }}
//                         >
//                              {/* Enhanced Image: High Contrast, Sepia tint for forensic look */}
//                              {currentCase?.suspectIdPhoto && (
//                                 <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-110 sepia-[0.4]" alt="enhanced" />
//                              )}
                             
//                              {/* Lens UI Overlay */}
//                              <div className="absolute inset-0 flex items-center justify-center">
//                                 <div className="w-[140px] h-[140px] rounded-full border border-amber-500/40 bg-amber-500/5 shadow-[0_0_30px_rgba(245,158,11,0.2)] backdrop-brightness-125"></div>
//                              </div>
//                         </motion.div>

//                         {/* Layer 3: Scanning Beam */}
//                         <motion.div 
//                             animate={{ top: ["-10%", "110%", "-10%"] }} 
//                             transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }} 
//                             className="absolute left-0 right-0 h-0.5 bg-amber-500/80 shadow-[0_0_15px_#f59e0b] z-20" 
//                         />
                        
//                         {/* Corner Brackets */}
//                         <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-amber-600"></div>
//                         <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-amber-600"></div>
//                     </div>
//                 </div>

//                 {/* Status Text */}
//                 <div className="mt-8 text-center space-y-2">
//                     <h2 className="text-2xl text-amber-500 font-black tracking-[0.25em] animate-pulse">
//                         ANALYZING
//                     </h2>
//                     <div className="flex justify-center gap-6 text-amber-700/80 font-mono text-[10px] tracking-widest font-bold">
//                         <span>[ BIOMETRICS_ACTV ]</span>
//                         <span>[ DB_HANDSHAKE ]</span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//       );
//   }

//   // 3. INVESTIGATION WORKSTATION (Main UI)
//   return (
//     <div className="min-h-screen text-slate-300 font-sans relative overflow-y-auto overflow-x-hidden bg-[#0b1121]">
        
//         <BackgroundLayer />

//         <div className="relative z-10 max-w-[95rem] mx-auto p-4 md:p-6 pt-6">
            
//             {/* --- TOP NAV BAR --- */}
//             <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 bg-[#0f172a]/90 p-4 border-b border-slate-800 backdrop-blur-md">
//                 <div className="flex items-center gap-6">
//                     <button 
//                         onClick={() => navigate(-1)} 
//                         className="p-3 border border-slate-700 bg-slate-800/50 hover:border-amber-600 hover:text-amber-500 text-slate-400 transition-all rounded-sm group"
//                     >
//                         <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
//                     </button>
//                     <div>
//                         <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-[0.1em] flex items-center gap-3">
//                             <FaShieldAlt className="text-amber-600" />
//                             CrimeTrack <span className="text-slate-600 font-thin">|</span> Investigation Unit
//                         </h1>
//                         <div className="flex gap-6 mt-1 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
//                             <span className="flex items-center gap-1 text-amber-600/80"><FaFingerprint /> REF: {id.slice(-8)}</span>
//                             <span>OFFICER: {userInfo.name?.toUpperCase() || "UNKNOWN"}</span>
//                         </div>
//                     </div>
//                 </div>
                
//                 {/* Global Status */}
//                 <div className={`px-5 py-2 border-l-2 bg-[#0b1121] flex items-center gap-3 shadow-lg ${linkedHistory.length > 0 ? 'border-amber-500' : 'border-green-600'}`}>
//                     <div className={`w-2 h-2 rounded-full ${linkedHistory.length > 0 ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`}></div>
//                     <span className={`text-xs font-black uppercase tracking-wider ${linkedHistory.length > 0 ? 'text-amber-500' : 'text-green-500'}`}>
//                         {linkedHistory.length > 0 ? 'CRIMINAL HISTORY FOUND' : 'CLEAN RECORD'}
//                     </span>
//                 </div>
//             </header>

//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                
//                 {/* --- LEFT PANEL: SUSPECT DOSSIER --- */}
//                 <motion.div 
//                     initial="hidden" animate="visible" variants={panelVariants}
//                     className="lg:col-span-4 flex flex-col gap-6"
//                 >
//                     {/* Digital File Container */}
//                     <div className="relative bg-[#0f172a] border border-slate-700 p-1 shadow-2xl">
//                         {/* Confidential Stamp */}
//                         <div className="absolute top-3 right-3 border-2 border-red-900/30 text-red-900/30 text-[10px] font-black px-2 py-0.5 rotate-[-5deg] uppercase tracking-widest select-none z-10">
//                             Confidential
//                         </div>

//                         <div className="bg-[#0b1121] p-6 relative overflow-hidden">
//                             {/* Subtle Texture */}
//                             <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:4px_4px]"></div>
                            
//                             <h3 className="text-amber-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-6 flex items-center gap-2 border-b border-slate-800 pb-2">
//                                 <FaIdBadge /> Primary Suspect Dossier
//                             </h3>

//                             <div className="flex flex-col items-center mb-6">
//                                 <div className="relative w-48 h-48 group cursor-pointer border border-slate-700 bg-black p-1">
//                                     <div className="w-full h-full overflow-hidden relative">
//                                         {currentCase?.suspectIdPhoto ? (
//                                             <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-110 grayscale group-hover:grayscale-0 transition-all duration-500" />
//                                         ) : <FaUserSecret className="w-full h-full p-12 text-slate-800" />}
                                        
//                                         {/* Scanner Line Overlay */}
//                                         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/10 to-transparent h-1/3 opacity-20 animate-pulse pointer-events-none"></div>
//                                     </div>
//                                     {/* Tech Corners */}
//                                     <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-amber-600"></div>
//                                     <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-amber-600"></div>
//                                 </div>
//                                 <h2 className="text-xl font-black text-white uppercase tracking-wide mt-4 text-center">{currentCase?.suspectName || "UNKNOWN SUBJECT"}</h2>
//                                 <p className="text-[10px] text-amber-500/60 font-mono tracking-widest mt-1">STATUS: UNDER INVESTIGATION</p>
//                             </div>

//                             <div className="space-y-3 font-mono text-xs text-slate-400">
//                                 <div className="flex justify-between border-b border-slate-800 pb-2 border-dashed">
//                                     <span className="text-slate-600 uppercase">Age / Gender</span>
//                                     <span className="text-slate-200 font-bold">{currentCase?.suspectAge || "N/A"} / {currentCase?.suspectGender || "N/A"}</span>
//                                 </div>
//                                 <div className="flex justify-between border-b border-slate-800 pb-2 border-dashed">
//                                     <span className="text-slate-600 uppercase">Registered Station</span>
//                                     <span className="text-amber-500">{currentCase?.selectedStation}</span>
//                                 </div>
//                                 <div className="flex justify-between border-b border-slate-800 pb-2 border-dashed">
//                                     <span className="text-slate-600 uppercase">Crime Class</span>
//                                     <span className="text-slate-200">{currentCase?.crimeType}</span>
//                                 </div>
                                
//                                 <div 
//                                     onClick={() => copyToClipboard(currentCase?._id)}
//                                     className="mt-4 bg-[#050910] border border-slate-800 p-3 flex justify-between items-center cursor-pointer hover:border-amber-700/50 transition group"
//                                 >
//                                     <div className="flex flex-col">
//                                         <span className="text-[8px] text-slate-600 uppercase tracking-wider">System Object ID</span>
//                                         <span className="text-[10px] font-mono text-amber-600 truncate w-32">{currentCase?._id}</span>
//                                     </div>
//                                     <FaCopy className="text-slate-700 group-hover:text-amber-500 transition" />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </motion.div>

//                 {/* --- CENTER PANEL: SYSTEM CONSOLE --- */}
//                 <div className="lg:col-span-4 flex flex-col gap-6">
//                      <div className="bg-[#020408] border border-slate-700 h-full min-h-[300px] overflow-hidden font-mono text-[11px] relative shadow-inner flex flex-col">
//                         <div className="h-8 bg-[#0f172a] border-b border-slate-700 flex items-center px-4 justify-between shrink-0">
//                             <span className="text-[9px] font-bold text-slate-500 flex items-center gap-2 tracking-widest"><FaMicrochip/> SYSTEM_CONSOLE.LOG</span>
//                             <div className="flex gap-1.5">
//                                 <div className="w-2 h-2 bg-red-900 rounded-full"></div>
//                                 <div className="w-2 h-2 bg-amber-900 rounded-full"></div>
//                                 <div className="w-2 h-2 bg-green-900 rounded-full"></div>
//                             </div>
//                         </div>
//                         <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
//                             <p className="text-amber-500/80 whitespace-pre-wrap leading-relaxed tracking-wide">
//                                 {typingText}<span className="animate-pulse inline-block w-2 h-4 bg-amber-600 ml-1 align-middle">_</span>
//                             </p>
//                         </div>
//                         <div className="h-6 bg-[#0f172a] border-t border-slate-800 flex items-center px-4 justify-between text-[9px] text-slate-600 uppercase tracking-widest shrink-0">
//                             <span>MEM: 64MB</span>
//                             <span>NET: ENCRYPTED</span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- RIGHT PANEL: LINKED HISTORY --- */}
//                 <motion.div 
//                     initial="hidden" animate="visible" variants={staggerContainer}
//                     className="lg:col-span-4 flex flex-col h-full"
//                 >
//                     <div className="flex items-center gap-3 mb-4 pb-2 border-b border-slate-700">
//                         <FaDatabase className="text-amber-600" />
//                         <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
//                             Linked Records
//                         </h3>
//                     </div>

//                     <div className="flex-1 space-y-4 overflow-y-auto max-h-[600px] custom-scrollbar pr-2">
//                         {linkedHistory.length > 0 ? (
//                             linkedHistory.map((historyCase, idx) => (
//                                 <motion.div 
//                                     key={idx}
//                                     variants={panelVariants}
//                                     className="group relative bg-[#0f172a] border border-slate-800 hover:border-amber-600/50 transition-all duration-300 p-3 flex gap-4 shadow-lg overflow-hidden"
//                                 >
//                                     {/* Status Bar */}
//                                     <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-800 group-hover:bg-amber-600 transition-colors"></div>

//                                     {/* Thumbnail */}
//                                     <div className="w-20 h-20 shrink-0 bg-black border border-slate-700 relative overflow-hidden">
//                                         {historyCase.suspectIdPhoto ? (
//                                             <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-500" alt="record" />
//                                         ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-2xl text-slate-700" /></div>}
//                                     </div>

//                                     {/* Data */}
//                                     <div className="flex-1 flex flex-col justify-between min-w-0">
//                                         <div className="flex justify-between items-start">
//                                             <div>
//                                                 <h4 className="text-sm font-bold text-slate-200 group-hover:text-amber-500 transition-colors truncate uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                                 <span className="text-[9px] bg-slate-900 text-slate-500 px-1.5 py-0.5 border border-slate-800 uppercase tracking-wider">{historyCase.crimeType}</span>
//                                             </div>
//                                             <div 
//                                                 className="text-[9px] font-mono text-slate-600 group-hover:text-amber-500 cursor-pointer flex items-center gap-1 transition"
//                                                 onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id); }}
//                                             >
//                                                 #{historyCase._id.slice(-6)}
//                                             </div>
//                                         </div>

//                                         <div className="flex justify-between items-end mt-2 pt-2 border-t border-slate-800/50">
//                                             <div className="text-[9px] text-slate-500 font-mono space-y-0.5">
//                                                 <div className="flex items-center gap-1"><FaCalendarAlt className="text-slate-700" /> {formatDate(historyCase.createdAt)}</div>
//                                                 <div className="flex items-center gap-1"><FaMapMarkerAlt className="text-slate-700" /> {historyCase.selectedStation}</div>
//                                             </div>
//                                             <button 
//                                                 onClick={() => navigate(`/case-review/${historyCase._id}`)}
//                                                 className="px-3 py-1 bg-slate-800 hover:bg-amber-900/40 text-slate-300 hover:text-amber-500 border border-slate-700 hover:border-amber-700 text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1"
//                                             >
//                                                 View File <FaExternalLinkAlt size={8} />
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))
//                         ) : (
//                             <div className="h-64 flex flex-col items-center justify-center bg-[#0f172a]/50 border border-dashed border-slate-800 rounded-sm opacity-60">
//                                 <FaGlobeAmericas className="text-4xl text-slate-800 mb-3 animate-pulse" />
//                                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">No Linked Records</p>
//                                 <p className="text-[10px] text-slate-600 font-mono mt-1">Cross-reference returned zero matches.</p>
//                             </div>
//                         )}
//                     </div>
//                 </motion.div>
//             </div>
//         </div>
//     </div>
//   );
// };

// export default FaceDetection;











// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, FaBolt, FaFileContract
// } from "react-icons/fa";
// import { motion, useAnimation, AnimatePresence } from "framer-motion";

// // --- CONFIGURATION ---
// // High-performance remote background (No local file needed = No Crashes)
// const BACKGROUND_IMAGE_URL = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop";

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE MANAGEMENT ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [typingText, setTypingText] = useState("");
//   const [fullText, setFullText] = useState("");
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const typingTimeoutRef = useRef(null);

//   // --- ANIMATION CONTROLS ---
//   const lensControls = useAnimation();

//   // --- UTILITY FUNCTIONS ---
//   const formatDate = (dateString) => {
//       if (!dateString) return "N/A";
//       try {
//           return new Date(dateString).toLocaleDateString('en-GB', {
//               day: '2-digit', month: 'short', year: 'numeric'
//           }).toUpperCase();
//       } catch (e) { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text, label = "DATA") => {
//       if (!text) return;
//       // Fallback for browsers
//       if (navigator.clipboard && navigator.clipboard.writeText) {
//           navigator.clipboard.writeText(text);
//           toast.success(`${label} COPIED`, {
//               style: { 
//                   background: '#0f172a', 
//                   color: '#f59e0b', 
//                   border: '1px solid #78350f', 
//                   fontFamily: 'monospace', 
//                   fontSize: '12px',
//                   fontWeight: 'bold',
//                   boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
//               },
//               icon: '📋',
//               duration: 2000
//           });
//       }
//   };

//   // --- 1. CORE LOGIC ---
//   useEffect(() => {
//     // Handle Menu Access (No ID)
//     if (!id || id === "menu_access") {
//         setLoading(false);
//         setScanning(false);
//         return;
//     }

//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
            
//             if (foundCase) {
//                 setCurrentCase(foundCase);
                
//                 // BI-DIRECTIONAL SEARCH ALGORITHM
//                 // Checks if Current Case points to History OR History points to Current
//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false;
//                     const forwardLink = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//                     const backwardLink = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
//                     return forwardLink || backwardLink;
//                 });

//                 setLinkedHistory(history);
                
//                 // SYSTEM CONSOLE LOGS
//                 const officerName = userInfo.name || "OFFICER";
//                 const matchCount = history.length;
                
//                 let msg = `> INITIALIZING CRIMETRACK v4.2...\n`;
//                 msg += `> OPERATOR_ID: ${officerName.toUpperCase()}\n`;
//                 msg += `> SECURE CONNECTION ESTABLISHED (TLS 1.3).\n`;
//                 msg += `> LOADING CASE FILE: [ ${foundCase._id} ]\n`;
//                 msg += `> GENERATING BIOMETRIC HASH... DONE.\n`;
//                 msg += `> QUERYING NATIONAL DATABASE...\n`;
                
//                 if (matchCount > 0) {
//                     msg += `\n> [ALERT] CRITICAL MATCH FOUND.\n`;
//                     msg += `> ${matchCount} LINKED RECORD(S) IDENTIFIED.\n`;
//                     msg += `> SUSPECT FLAGGED FOR REVIEW.`;
//                 } else {
//                     msg += `\n> [RESULT] SCAN COMPLETE.\n`;
//                     msg += `> NO LINKED RECORDS FOUND.`;
//                 }
                
//                 setFullText(msg);
//             }
//         }
//       } catch (err) {
//         console.error("System Error:", err);
//     } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [id]);

//   // --- 2. SEQUENCE CONTROLLERS ---
  
//   // Investigation Sequence Timer
//   useEffect(() => {
//     if (loading || !id || id === "menu_access") return;
//     const timer = setTimeout(() => setScanning(false), 5000); // 5 Seconds scan
//     return () => clearTimeout(timer);
//   }, [loading, id]);

//   // Typewriter Animation
//   useEffect(() => {
//     if (scanning || !fullText) return;
//     setTypingText(""); 
//     let index = 0;
//     const type = () => {
//       if (index < fullText.length) {
//         setTypingText((prev) => prev + fullText.charAt(index));
//         index++;
//         typingTimeoutRef.current = setTimeout(type, 15);
//       }
//     };
//     typingTimeoutRef.current = setTimeout(type, 15); 
//     return () => { if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current); };
//   }, [scanning, fullText]);

//   // Forensic Lens Loop
//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- ANIMATION VARIANTS ---
//   const fadeIn = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 0.8 } }
//   };

//   const slideUp = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
//   };

//   const staggerList = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
//   };

//   // --- COMPONENT: BACKGROUND ---
//   const BackgroundLayer = () => (
//       <div className="fixed inset-0 z-0 bg-[#0b1121]">
//           {/* Robust Image Loading with Fallback */}
//           <img 
//             src={BACKGROUND_IMAGE_URL}
//             alt="Secure Environment" 
//             className="w-full h-full object-cover opacity-10 mix-blend-luminosity filter contrast-125 grayscale" 
//           />
//           <div className="absolute inset-0 bg-gradient-to-b from-[#0b1121] via-[#0f172a]/90 to-[#0b1121]"></div>
//           {/* Tactical Grid */}
//           <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
//       </div>
//   );

//   // --- RENDER ---

//   // 1. STANDBY SCREEN (Menu Access)
//   if (!id || id === "menu_access") {
//       return (
//         <div className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center font-sans overflow-hidden bg-[#0b1121]">
//             <BackgroundLayer />
//             <motion.div 
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5 }}
//                 className="relative z-10 w-full max-w-lg border border-slate-800 bg-[#0f172a]/90 p-12 rounded-2xl shadow-2xl backdrop-blur-md"
//             >
//                 <div className="w-24 h-24 mx-auto border border-amber-900/50 rounded-full flex items-center justify-center mb-8 relative">
//                     <div className="absolute inset-0 border-t-2 border-amber-600 rounded-full animate-spin" style={{animationDuration: '3s'}}></div>
//                     <FaFingerprint className="text-5xl text-amber-600" />
//                 </div>
                
//                 <h2 className="text-2xl font-black tracking-[0.25em] text-white uppercase mb-2">CRIMETRACK</h2>
//                 <div className="text-[10px] text-amber-600 font-mono tracking-widest mb-8">SECURE INVESTIGATION WORKSTATION</div>
                
//                 <button 
//                     onClick={() => navigate('/police/complaints')} 
//                     className="w-full py-4 bg-amber-900/20 hover:bg-amber-900/30 border border-amber-700/50 text-amber-500 hover:text-amber-400 font-bold uppercase text-xs tracking-[0.2em] transition-all flex items-center justify-center gap-3 group rounded-sm"
//                 >
//                     <FaDatabase /> ACCESS DATABASE <FaArrowLeft className="rotate-180 group-hover:translate-x-1 transition-transform" />
//                 </button>
//             </motion.div>
//         </div>
//       );
//   }

//   // 2. INVESTIGATION ANIMATION (Hero)
//   if (scanning) {
//       return (
//         <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden font-mono bg-black">
//             <BackgroundLayer />
            
//             <div className="relative z-10 flex flex-col items-center scale-90 md:scale-100">
//                 {/* Main Scanning Frame */}
//                 <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                    
//                     {/* Rotating Radar Rings */}
//                     <div className="absolute inset-0 rounded-full border border-amber-900/30"></div>
//                     <div className="absolute inset-0 rounded-full border border-t-amber-500/50 border-r-transparent border-b-transparent border-l-transparent animate-spin" style={{ animationDuration: '3s' }}></div>
//                     <div className="absolute inset-8 rounded-full border border-b-amber-500/30 border-t-transparent border-l-transparent border-r-transparent animate-spin" style={{ animationDuration: '5s', animationDirection: 'reverse' }}></div>
                    
//                     {/* Crosshairs */}
//                     <div className="absolute top-0 inset-x-0 h-full w-px bg-amber-500/10 mx-auto"></div>
//                     <div className="absolute left-0 inset-y-0 w-full h-px bg-amber-500/10 my-auto"></div>

//                     {/* Image Container with Lens Mask */}
//                     <div className="relative w-64 h-64 overflow-hidden border border-amber-900/50 bg-[#050b14]">
                        
//                         {/* Layer 1: Base Image (Dim) */}
//                         {currentCase?.suspectIdPhoto ? (
//                             <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-[0.3] contrast-125" alt="base" />
//                         ) : <FaUserSecret className="w-full h-full p-16 text-slate-800" />}

//                         {/* Layer 2: Forensic Lens (Revealed by Mask) */}
//                         <motion.div 
//                             animate={lensControls}
//                             className="absolute inset-0 pointer-events-none"
//                             style={{
//                                 maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)',
//                                 WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', 
//                                 maskRepeat: 'no-repeat',
//                                 WebkitMaskRepeat: 'no-repeat',
//                             }}
//                         >
//                              {/* Enhanced Image */}
//                              {currentCase?.suspectIdPhoto && (
//                                 <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-110 sepia-[0.4]" alt="enhanced" />
//                              )}
                             
//                              {/* Lens UI Overlay */}
//                              <div className="absolute inset-0 flex items-center justify-center">
//                                 <div className="w-[140px] h-[140px] rounded-full border border-amber-500/40 bg-amber-500/5 shadow-[0_0_30px_rgba(245,158,11,0.2)] backdrop-brightness-125"></div>
//                              </div>
//                         </motion.div>

//                         {/* Layer 3: Scanning Beam */}
//                         <motion.div 
//                             animate={{ top: ["-10%", "110%", "-10%"] }} 
//                             transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }} 
//                             className="absolute left-0 right-0 h-0.5 bg-amber-500/80 shadow-[0_0_15px_#f59e0b] z-20" 
//                         />
//                     </div>
//                 </div>

//                 {/* Status Text */}
//                 <div className="mt-8 text-center space-y-2">
//                     <h2 className="text-2xl text-amber-500 font-black tracking-[0.25em] animate-pulse">
//                         ANALYZING
//                     </h2>
//                     <div className="flex justify-center gap-6 text-amber-700/80 font-mono text-[10px] tracking-widest font-bold">
//                         <span>BIOMETRICS_ACTV</span>
//                         <span>DB_HANDSHAKE</span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//       );
//   }

//   // 3. MAIN DASHBOARD UI
//   return (
//     <div className="min-h-screen text-slate-300 font-sans relative overflow-y-auto overflow-x-hidden bg-[#0b1121]">
        
//         <BackgroundLayer />

//         <div className="relative z-10 max-w-[95rem] mx-auto p-4 md:p-8 pt-6">
            
//             {/* --- HEADER --- */}
//             <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 bg-[#0f172a]/90 p-5 rounded-2xl border border-slate-800 backdrop-blur-md shadow-xl">
//                 <div className="flex items-center gap-6">
//                     <button 
//                         onClick={() => navigate(-1)} 
//                         className="p-3 bg-slate-900/50 hover:bg-slate-800 border border-slate-700 hover:border-amber-600/50 rounded-xl transition-all text-slate-400 hover:text-amber-500 group shadow-lg"
//                     >
//                         <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
//                     </button>
//                     <div>
//                         <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-[0.1em] flex items-center gap-3">
//                             <FaShieldAlt className="text-amber-600" />
//                             Criminal Identification Report
//                         </h1>
//                         <div className="flex gap-6 mt-1.5 text-[10px] md:text-xs font-mono text-slate-500 uppercase tracking-wider">
//                             <span className="flex items-center gap-2"><FaFingerprint className="text-amber-700"/> REF: {id.slice(-8)}</span>
//                             <span>OFFICER: {userInfo.name?.toUpperCase() || "UNKNOWN"}</span>
//                         </div>
//                     </div>
//                 </div>
                
//                 {/* Status Badge */}
//                 <div className={`px-5 py-2.5 rounded-xl border flex items-center gap-3 bg-[#0b1121] shadow-inner ${linkedHistory.length > 0 ? 'border-amber-500/50 text-amber-500' : 'border-green-600/50 text-green-500'}`}>
//                     <div className={`w-2 h-2 rounded-full ${linkedHistory.length > 0 ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`}></div>
//                     <span className="text-xs font-black uppercase tracking-wider">
//                         {linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES DETECTED` : 'NO RECORDS FOUND'}
//                     </span>
//                 </div>
//             </header>

//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
//                 {/* --- LEFT: SUSPECT DOSSIER --- */}
//                 <motion.div 
//                     initial="hidden" animate="visible" variants={fadeIn}
//                     className="lg:col-span-4 flex flex-col gap-6"
//                 >
//                     <div className="relative bg-[#0f172a] border border-slate-700/60 rounded-xl p-1 shadow-2xl">
//                         {/* Dossier Content */}
//                         <div className="bg-[#0b1121] p-6 rounded-lg relative overflow-hidden">
//                             <div className="absolute top-0 right-0 p-3 opacity-50"><FaFileContract className="text-6xl text-slate-800" /></div>
                            
//                             <h3 className="text-amber-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-6 flex items-center gap-2 border-b border-slate-800 pb-3">
//                                 <FaIdBadge /> Primary Suspect Dossier
//                             </h3>

//                             <div className="flex flex-col items-center mb-6">
//                                 <div className="relative w-48 h-48 group cursor-pointer border-2 border-slate-700 bg-black p-1 rounded-sm shadow-2xl hover:border-amber-500/50 transition-colors duration-300">
//                                     <div className="w-full h-full overflow-hidden relative">
//                                         {currentCase?.suspectIdPhoto ? (
//                                             <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-110 grayscale group-hover:grayscale-0 transition-all duration-500" />
//                                         ) : <FaUserSecret className="w-full h-full p-12 text-slate-800" />}
//                                     </div>
//                                     {/* Status Label */}
//                                     <div className="absolute bottom-0 inset-x-0 bg-amber-900/80 backdrop-blur-sm text-amber-100 text-[9px] font-bold text-center py-1 uppercase tracking-widest">
//                                         Subject Under Investigation
//                                     </div>
//                                 </div>
//                                 <h2 className="text-xl font-black text-white uppercase tracking-wide mt-5 text-center">{currentCase?.suspectName || "UNKNOWN SUBJECT"}</h2>
//                             </div>

//                             <div className="space-y-4 font-mono text-xs text-slate-400">
//                                 <div className="grid grid-cols-2 gap-4">
//                                     <div className="bg-[#0f172a] p-3 rounded border border-slate-800">
//                                         <span className="text-[9px] text-slate-600 uppercase block mb-1">Age</span>
//                                         <span className="text-sm text-slate-200 font-bold">{currentCase?.suspectAge || "N/A"}</span>
//                                     </div>
//                                     <div className="bg-[#0f172a] p-3 rounded border border-slate-800">
//                                         <span className="text-[9px] text-slate-600 uppercase block mb-1">Gender</span>
//                                         <span className="text-sm text-slate-200 font-bold flex items-center gap-2">
//                                             <FaVenusMars className="text-slate-600"/> {currentCase?.suspectGender || "N/A"}
//                                         </span>
//                                     </div>
//                                 </div>
                                
//                                 <div className="bg-[#0f172a] p-3 rounded border border-slate-800 flex justify-between items-center">
//                                     <span className="text-[9px] text-slate-600 uppercase">Station</span>
//                                     <span className="text-sm text-amber-500 font-bold">{currentCase?.selectedStation}</span>
//                                 </div>

//                                 <div 
//                                     onClick={() => copyToClipboard(currentCase?._id, "SYSTEM ID")}
//                                     className="mt-4 bg-[#050910] border border-amber-900/30 hover:border-amber-600/50 p-3 flex justify-between items-center cursor-pointer transition-all group rounded"
//                                 >
//                                     <div className="flex flex-col">
//                                         <span className="text-[8px] text-amber-700 font-bold uppercase tracking-wider mb-0.5">System Object ID</span>
//                                         <span className="text-[10px] font-mono text-amber-500/90 tracking-wide">{currentCase?._id}</span>
//                                     </div>
//                                     <FaCopy className="text-slate-700 group-hover:text-amber-500 transition" />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </motion.div>

//                 {/* --- CENTER: CONSOLE --- */}
//                 <div className="lg:col-span-4 flex flex-col gap-6">
//                      <div className="bg-[#020408] border border-slate-700 rounded-xl h-full min-h-[300px] overflow-hidden font-mono text-[11px] relative shadow-inner flex flex-col">
//                         <div className="h-9 bg-[#0f172a] border-b border-slate-800 flex items-center px-4 justify-between shrink-0">
//                             <span className="text-[9px] font-bold text-slate-500 flex items-center gap-2 tracking-widest"><FaMicrochip/> SYSTEM_CONSOLE.LOG</span>
//                             <div className="flex gap-1.5 opacity-50">
//                                 <div className="w-2 h-2 bg-red-500 rounded-full"></div>
//                                 <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
//                                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//                             </div>
//                         </div>
//                         <div className="flex-1 p-5 overflow-y-auto custom-scrollbar">
//                             <p className="text-amber-500/90 whitespace-pre-wrap leading-relaxed tracking-wide">
//                                 {typingText}<span className="animate-pulse inline-block w-2 h-4 bg-amber-600 ml-1 align-middle">_</span>
//                             </p>
//                         </div>
//                         <div className="h-7 bg-[#0f172a] border-t border-slate-800 flex items-center px-4 justify-between text-[9px] text-slate-600 uppercase tracking-widest shrink-0">
//                             <span>MEM: 64MB</span>
//                             <span>NET: ENCRYPTED</span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- RIGHT: HISTORY (LINKED RECORDS) --- */}
//                 <motion.div 
//                     initial="hidden" animate="visible" variants={staggerList}
//                     className="lg:col-span-4 flex flex-col h-full"
//                 >
//                     <div className="flex items-center gap-3 mb-4 pb-2 border-b border-slate-700/50">
//                         <div className="p-1.5 bg-amber-900/20 rounded border border-amber-800/30">
//                             <FaDatabase className="text-amber-600 text-xs" />
//                         </div>
//                         <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
//                             Linked Records
//                         </h3>
//                     </div>

//                     <div className="flex-1 space-y-4 overflow-y-auto max-h-[600px] custom-scrollbar pr-2">
//                         {linkedHistory.length > 0 ? (
//                             linkedHistory.map((historyCase, idx) => (
//                                 <motion.div 
//                                     key={idx}
//                                     variants={slideUp}
//                                     className="group relative bg-[#0f172a] border border-slate-700 hover:border-amber-600/50 transition-all duration-300 p-3 flex gap-4 shadow-lg rounded-lg overflow-hidden hover:-translate-y-1"
//                                 >
//                                     {/* Left Accent */}
//                                     <div className="w-1 bg-slate-800 group-hover:bg-amber-600 transition-colors"></div>

//                                     {/* Thumbnail */}
//                                     <div className="w-24 shrink-0 bg-black border-r border-slate-800 relative overflow-hidden">
//                                         {historyCase.suspectIdPhoto ? (
//                                             <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 grayscale group-hover:grayscale-0" alt="record" />
//                                         ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-2xl text-slate-700" /></div>}
//                                     </div>

//                                     {/* Data Content */}
//                                     <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
//                                         <div className="flex justify-between items-start">
//                                             <div>
//                                                 <h4 className="text-sm font-bold text-slate-200 group-hover:text-amber-500 transition-colors truncate uppercase tracking-wide">
//                                                     {historyCase.suspectName}
//                                                 </h4>
//                                                 <span className="text-[9px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded-sm border border-slate-700 uppercase mt-1 inline-block">
//                                                     {historyCase.crimeType}
//                                                 </span>
//                                             </div>
                                            
//                                             {/* Case ID Copy */}
//                                             <div 
//                                                 className="text-[9px] font-mono text-slate-500 group-hover:text-amber-500 cursor-pointer flex flex-col items-end"
//                                                 onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}
//                                                 title="Click to copy Case ID"
//                                             >
//                                                 <span className="text-[8px] font-bold text-slate-600 mb-0.5">CASE ID</span>
//                                                 <span className="flex items-center gap-1">
//                                                     #{historyCase._id.slice(-6)} <FaCopy className="opacity-0 group-hover:opacity-100 transition-opacity" />
//                                                 </span>
//                                             </div>
//                                         </div>

//                                         <div className="flex justify-between items-end mt-3 pt-2 border-t border-slate-800/50">
//                                             <div className="text-[9px] text-slate-500 font-mono space-y-0.5">
//                                                 <div className="flex items-center gap-1.5">
//                                                     <FaCalendarAlt className="text-slate-600" /> 
//                                                     {formatDate(historyCase.createdAt)}
//                                                 </div>
//                                                 <div className="flex items-center gap-1.5 truncate max-w-[120px]">
//                                                     <FaMapMarkerAlt className="text-slate-600" /> 
//                                                     {historyCase.selectedStation}
//                                                 </div>
//                                             </div>
                                            
//                                             <button 
//                                                 onClick={() => navigate(`/case-review/${historyCase._id}`)}
//                                                 className="px-3 py-1.5 bg-slate-800 hover:bg-amber-900/40 text-slate-300 hover:text-amber-500 border border-slate-700 hover:border-amber-700/50 text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 rounded-sm"
//                                             >
//                                                 Open <FaExternalLinkAlt size={8} />
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))
//                         ) : (
//                             <div className="h-48 flex flex-col items-center justify-center bg-[#1e293b]/20 border border-dashed border-slate-700 rounded-lg opacity-60">
//                                 <FaGlobeAmericas className="text-3xl text-slate-700 mb-3 animate-pulse" />
//                                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">No Linked Records</p>
//                                 <p className="text-[10px] text-slate-600 font-mono mt-1">Cross-reference complete. Zero matches found.</p>
//                             </div>
//                         )}
//                     </div>
//                 </motion.div>
//             </div>
//         </div>
//     </div>
//   );
// };

// export default FaceDetection;





// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, FaBolt, FaFileContract,
//   FaEye, FaBroadcastTower, FaLock, FaSatellite, FaNetworkWired
// } from "react-icons/fa";
// import { motion, useAnimation, AnimatePresence } from "framer-motion";

// const REMOTE_BG_URL = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop";

// // ─── GLITCH TEXT COMPONENT ─────────────────────────────────────────────────
// const GlitchText = ({ text, className = "" }) => {
//   const [glitching, setGlitching] = useState(false);
//   useEffect(() => {
//     const iv = setInterval(() => {
//       setGlitching(true);
//       setTimeout(() => setGlitching(false), 200);
//     }, 4000 + Math.random() * 3000);
//     return () => clearInterval(iv);
//   }, []);
//   return (
//     <span className={`relative inline-block ${className}`}>
//       {text}
//       {glitching && (
//         <>
//           <span className="absolute inset-0 text-cyan-400 translate-x-[2px] opacity-70 select-none pointer-events-none">{text}</span>
//           <span className="absolute inset-0 text-red-500 -translate-x-[2px] opacity-60 select-none pointer-events-none">{text}</span>
//         </>
//       )}
//     </span>
//   );
// };

// // ─── FLOATING PARTICLE FIELD ──────────────────────────────────────────────
// const ParticleField = () => {
//   const particles = Array.from({ length: 40 }, (_, i) => ({
//     id: i,
//     x: Math.random() * 100,
//     y: Math.random() * 100,
//     size: Math.random() * 2 + 0.5,
//     duration: 10 + Math.random() * 20,
//     delay: Math.random() * 10,
//     opacity: Math.random() * 0.5 + 0.1,
//   }));
//   return (
//     <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
//       {particles.map(p => (
//         <motion.div
//           key={p.id}
//           className="absolute rounded-full bg-amber-400"
//           style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: p.opacity }}
//           animate={{ y: [0, -80, 0], opacity: [p.opacity, p.opacity * 2, p.opacity] }}
//           transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
//         />
//       ))}
//     </div>
//   );
// };

// // ─── HEX GRID OVERLAY ─────────────────────────────────────────────────────
// const HexGrid = () => (
//   <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-[0.03]">
//     <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//       <defs>
//         <pattern id="hex" x="0" y="0" width="56" height="100" patternUnits="userSpaceOnUse">
//           <polygon points="28,2 54,16 54,44 28,58 2,44 2,16" fill="none" stroke="#f59e0b" strokeWidth="1"/>
//           <polygon points="56,51 82,65 82,93 56,107 30,93 30,65" fill="none" stroke="#f59e0b" strokeWidth="1"/>
//         </pattern>
//       </defs>
//       <rect width="100%" height="100%" fill="url(#hex)"/>
//     </svg>
//   </div>
// );

// // ─── SCAN LINE EFFECT ─────────────────────────────────────────────────────
// const ScanLines = () => (
//   <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
//     <div className="w-full h-full"
//       style={{
//         background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
//       }}
//     />
//     <motion.div
//       className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/20 to-transparent pointer-events-none"
//       animate={{ top: ["-2%", "102%"] }}
//       transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//     />
//   </div>
// );

// // ─── FLOATING WINDOW WRAPPER ──────────────────────────────────────────────
// const FloatingWindow = ({ title, icon: Icon, children, className = "", accent = "amber", badge = null, statusDot = null, noPad = false }) => {
//   const colors = {
//     amber: { border: "border-amber-800/40", header: "bg-amber-950/60", title: "text-amber-400", dot1: "bg-red-900", dot2: "bg-amber-900", dot3: "bg-green-900", glow: "shadow-amber-900/20" },
//     cyan:  { border: "border-cyan-800/40",  header: "bg-cyan-950/50",  title: "text-cyan-400",  dot1: "bg-red-900", dot2: "bg-yellow-900", dot3: "bg-cyan-900", glow: "shadow-cyan-900/20" },
//     red:   { border: "border-red-800/40",   header: "bg-red-950/50",   title: "text-red-400",   dot1: "bg-red-700", dot2: "bg-orange-900", dot3: "bg-yellow-900", glow: "shadow-red-900/20" },
//   };
//   const c = colors[accent] || colors.amber;
//   return (
//     <div className={`relative border ${c.border} bg-[#060d1a]/90 backdrop-blur-xl shadow-2xl ${c.glow} overflow-hidden ${className}`}
//       style={{ boxShadow: `0 0 40px -10px var(--tw-shadow-color, rgba(0,0,0,0.5)), inset 0 0 0 1px rgba(255,255,255,0.03)` }}
//     >
//       {/* Corner decorations */}
//       <div className={`absolute top-0 left-0 w-3 h-3 border-t border-l ${c.title.replace('text','border')}/60`}></div>
//       <div className={`absolute top-0 right-0 w-3 h-3 border-t border-r ${c.title.replace('text','border')}/60`}></div>
//       <div className={`absolute bottom-0 left-0 w-3 h-3 border-b border-l ${c.title.replace('text','border')}/60`}></div>
//       <div className={`absolute bottom-0 right-0 w-3 h-3 border-b border-r ${c.title.replace('text','border')}/60`}></div>
      
//       {/* Header bar */}
//       <div className={`h-8 ${c.header} border-b ${c.border} flex items-center px-3 justify-between`}>
//         <span className={`text-[9px] font-bold ${c.title} flex items-center gap-2 tracking-[0.18em] uppercase font-mono`}>
//           {Icon && <Icon className="text-[10px]" />} {title}
//           {badge && <span className={`ml-2 px-1.5 py-0.5 text-[8px] rounded-sm bg-amber-500/20 text-amber-400 border border-amber-500/30`}>{badge}</span>}
//         </span>
//         <div className="flex items-center gap-2">
//           {statusDot && (
//             <span className={`flex items-center gap-1 text-[9px] ${statusDot.color} font-mono`}>
//               <span className={`w-1.5 h-1.5 rounded-full ${statusDot.bg} animate-pulse`}></span>
//               {statusDot.label}
//             </span>
//           )}
//           <div className="flex gap-1">
//             <div className={`w-2 h-2 rounded-full ${c.dot1}`}></div>
//             <div className={`w-2 h-2 rounded-full ${c.dot2}`}></div>
//             <div className={`w-2 h-2 rounded-full ${c.dot3}`}></div>
//           </div>
//         </div>
//       </div>
      
//       <div className={noPad ? "" : "p-4"}>{children}</div>
//     </div>
//   );
// };

// // ─── FORENSIC MAGNIFIER COMPONENT ─────────────────────────────────────────
// const ForensicMagnifier = ({ src, isActive }) => {
//   const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
//   const [hovering, setHovering] = useState(false);
//   const containerRef = useRef(null);

//   const handleMouseMove = (e) => {
//     const rect = containerRef.current?.getBoundingClientRect();
//     if (!rect) return;
//     const x = ((e.clientX - rect.left) / rect.width) * 100;
//     const y = ((e.clientY - rect.top) / rect.height) * 100;
//     setMousePos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
//   };

//   return (
//     <div
//       ref={containerRef}
//       onMouseMove={handleMouseMove}
//       onMouseEnter={() => setHovering(true)}
//       onMouseLeave={() => setHovering(false)}
//       className="relative w-full h-full overflow-hidden cursor-crosshair group"
//     >
//       {/* Base image - desaturated */}
//       {src ? (
//         <img src={src} alt="Suspect" className="w-full h-full object-cover filter grayscale brightness-[0.4] contrast-125 transition-all" />
//       ) : (
//         <div className="w-full h-full flex items-center justify-center bg-[#030609]">
//           <FaUserSecret className="text-6xl text-slate-800" />
//         </div>
//       )}

//       {/* Magnifier lens */}
//       {hovering && src && (
//         <div
//           className="absolute pointer-events-none z-30"
//           style={{
//             left: `${mousePos.x}%`,
//             top: `${mousePos.y}%`,
//             transform: 'translate(-50%, -50%)',
//             width: 120,
//             height: 120,
//           }}
//         >
//           {/* Lens circle with zoomed image */}
//           <div
//             className="w-full h-full rounded-full overflow-hidden border-2 border-amber-400/80 shadow-[0_0_30px_rgba(245,158,11,0.6),inset_0_0_20px_rgba(245,158,11,0.2)]"
//             style={{
//               backgroundImage: `url(${src})`,
//               backgroundSize: '300%',
//               backgroundPosition: `${mousePos.x}% ${mousePos.y}%`,
//               filter: 'contrast(1.2) brightness(1.2) sepia(0.3)',
//             }}
//           />
//           {/* Crosshair overlay */}
//           <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
//             <div className="absolute top-1/2 left-0 right-0 h-px bg-amber-400/50"></div>
//             <div className="absolute left-1/2 top-0 bottom-0 w-px bg-amber-400/50"></div>
//             <div className="absolute inset-3 rounded-full border border-amber-400/30"></div>
//           </div>
//           {/* Glow ring */}
//           <div className="absolute -inset-2 rounded-full border border-amber-500/20 animate-ping" style={{ animationDuration: '1.5s' }} />
//         </div>
//       )}

//       {/* Scanning beam */}
//       {isActive && (
//         <motion.div
//           animate={{ top: ["-5%", "105%"] }}
//           transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
//           className="absolute left-0 right-0 h-0.5 bg-amber-400/90 shadow-[0_0_20px_rgba(245,158,11,0.8),0_0_40px_rgba(245,158,11,0.4)] pointer-events-none z-20"
//         />
//       )}

//       {/* Face detection grid */}
//       <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
//         <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
//           {/* Detection box */}
//           <rect x="25%" y="15%" width="50%" height="70%" fill="none" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="4 4" />
//           {/* Corner markers */}
//           <line x1="25%" y1="15%" x2="30%" y2="15%" stroke="#f59e0b" strokeWidth="1.5"/>
//           <line x1="25%" y1="15%" x2="25%" y2="22%" stroke="#f59e0b" strokeWidth="1.5"/>
//           <line x1="75%" y1="15%" x2="70%" y2="15%" stroke="#f59e0b" strokeWidth="1.5"/>
//           <line x1="75%" y1="15%" x2="75%" y2="22%" stroke="#f59e0b" strokeWidth="1.5"/>
//           <line x1="25%" y1="85%" x2="30%" y2="85%" stroke="#f59e0b" strokeWidth="1.5"/>
//           <line x1="25%" y1="85%" x2="25%" y2="78%" stroke="#f59e0b" strokeWidth="1.5"/>
//           <line x1="75%" y1="85%" x2="70%" y2="85%" stroke="#f59e0b" strokeWidth="1.5"/>
//           <line x1="75%" y1="85%" x2="75%" y2="78%" stroke="#f59e0b" strokeWidth="1.5"/>
//           {/* Facial landmark dots */}
//           {[[35,32],[65,32],[50,50],[40,70],[60,70],[50,76]].map(([x,y], i) => (
//             <circle key={i} cx={`${x}%`} cy={`${y}%`} r="2" fill="#f59e0b" />
//           ))}
//           {/* Landmark lines */}
//           <line x1="35%" y1="32%" x2="65%" y2="32%" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="2 2"/>
//           <line x1="40%" y1="70%" x2="60%" y2="70%" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="2 2"/>
//         </svg>
//       </div>

//       {/* Corner brackets UI */}
//       <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-amber-400 z-20"></div>
//       <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-amber-400 z-20"></div>
//       <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-amber-400 z-20"></div>
//       <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-amber-400 z-20"></div>

//       {/* Hover instruction */}
//       {!hovering && src && (
//         <div className="absolute bottom-3 left-0 right-0 text-center z-20">
//           <span className="text-[9px] font-mono text-amber-500/70 tracking-widest bg-black/60 px-2 py-1">
//             <FaSearch className="inline mr-1 text-[8px]" />HOVER TO MAGNIFY
//           </span>
//         </div>
//       )}
//     </div>
//   );
// };

// // ─── DATA METRIC ROW ──────────────────────────────────────────────────────
// const MetricRow = ({ label, value, accent = false, copy = false, onCopy }) => (
//   <div className={`flex justify-between items-center py-2 border-b border-slate-800/60 border-dashed group ${copy ? 'cursor-pointer hover:bg-amber-950/20 px-1 -mx-1 transition' : ''}`}
//     onClick={copy ? onCopy : undefined}
//   >
//     <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider">{label}</span>
//     <div className="flex items-center gap-1.5">
//       <span className={`text-[11px] font-bold font-mono ${accent ? 'text-amber-400' : 'text-slate-200'}`}>{value || "N/A"}</span>
//       {copy && <FaCopy className="text-slate-700 group-hover:text-amber-500 transition text-[9px]" />}
//     </div>
//   </div>
// );

// // ─── BIOMETRIC BAR ─────────────────────────────────────────────────────────
// const BiometricBar = ({ label, value, max = 100 }) => {
//   const pct = Math.min(100, (value / max) * 100);
//   return (
//     <div className="space-y-1">
//       <div className="flex justify-between text-[9px] font-mono">
//         <span className="text-slate-600 uppercase tracking-wider">{label}</span>
//         <span className="text-amber-500">{value}%</span>
//       </div>
//       <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: `${pct}%` }}
//           transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
//           className="h-full bg-gradient-to-r from-amber-700 to-amber-400 rounded-full shadow-[0_0_6px_rgba(245,158,11,0.5)]"
//         />
//       </div>
//     </div>
//   );
// };

// // ─── BACKGROUND ────────────────────────────────────────────────────────────
// const BackgroundLayer = () => (
//   <div className="fixed inset-0 z-0 bg-[#04080f]">
//     <img src={REMOTE_BG_URL} alt="" className="w-full h-full object-cover opacity-[0.06] filter grayscale contrast-125 mix-blend-luminosity" />
//     <div className="absolute inset-0 bg-gradient-to-br from-[#04080f] via-[#060d1a]/95 to-[#04080f]"></div>
//     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(245,158,11,0.04)_0%,transparent_60%)]"></div>
//     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(6,182,212,0.03)_0%,transparent_50%)]"></div>
//     <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.025)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
//   </div>
// );

// // ─── MAIN COMPONENT ────────────────────────────────────────────────────────
// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [typingText, setTypingText] = useState("");
//   const [fullText, setFullText] = useState("");
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [scanPercent, setScanPercent] = useState(0);
//   const [activeNodeMap, setActiveNodeMap] = useState(false);
//   const typingTimeoutRef = useRef(null);
//   const lensControls = useAnimation();

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     try {
//       return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
//     } catch { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text) => {
//     if (!text) return;
//     if (navigator.clipboard?.writeText) {
//       navigator.clipboard.writeText(text);
//       toast.success("SYSTEM ID COPIED", {
//         style: { background: '#0f172a', color: '#f59e0b', border: '1px solid #78350f', fontFamily: 'monospace', borderRadius: '0px' },
//         icon: '📋',
//       });
//     }
//   };

//   useEffect(() => {
//     if (!id || id === "menu_access") { setLoading(false); setScanning(false); return; }
//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
//         if (Array.isArray(data)) {
//           const foundCase = data.find(c => c._id === id);
//           if (foundCase) {
//             setCurrentCase(foundCase);
//             const history = data.filter(otherCase => {
//               if (otherCase._id === foundCase._id) return false;
//               const fw = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//               const bw = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
//               return fw || bw;
//             });
//             setLinkedHistory(history);
//             const officerName = userInfo.name || "OFFICER";
//             const matchCount = history.length;
//             let msg = `> INITIALIZING CRIMETRACK v4.0...\n> AUTH_USER: ${officerName.toUpperCase()}\n> CONNECTING TO SECURE BIOMETRIC SERVER...\n> ACCESSING CASE FILE: [ ${foundCase._id} ]\n> MAPPING FACIAL NODES... DONE.\n> CROSS-REFERENCING NCRB DATABASE...\n`;
//             if (matchCount > 0) {
//               msg += `\n> [ALERT] BIOMETRIC MATCH CONFIRMED.\n> ${matchCount} LINKED RECORDS RETRIEVED.\n> SUSPECT STATUS: FLAGGED.`;
//             } else {
//               msg += `\n> [RESULT] SCAN COMPLETE.\n> NO LINKED RECORDS FOUND.`;
//             }
//             setFullText(msg);
//           }
//         }
//       } catch (err) { console.error("System Error:", err); }
//       finally { setLoading(false); }
//     };
//     fetchData();
//   }, [id]);

//   // Scan progress counter
//   useEffect(() => {
//     if (!scanning || !id || id === "menu_access") return;
//     let val = 0;
//     const iv = setInterval(() => {
//       val += Math.random() * 4 + 1;
//       setScanPercent(Math.min(99, Math.floor(val)));
//       if (val >= 99) clearInterval(iv);
//     }, 60);
//     return () => clearInterval(iv);
//   }, [scanning, id]);

//   useEffect(() => {
//     if (loading || !id || id === "menu_access") return;
//     const timer = setTimeout(() => { setScanning(false); setActiveNodeMap(true); }, 5500);
//     return () => clearTimeout(timer);
//   }, [loading, id]);

//   useEffect(() => {
//     if (scanning || !fullText) return;
//     setTypingText("");
//     let index = 0;
//     const type = () => {
//       if (index < fullText.length) {
//         setTypingText(prev => prev + fullText.charAt(index));
//         index++;
//         typingTimeoutRef.current = setTimeout(type, 15);
//       }
//     };
//     typingTimeoutRef.current = setTimeout(type, 15);
//     return () => { if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current); };
//   }, [scanning, fullText]);

//   useEffect(() => {
//     if (scanning) {
//       lensControls.start({
//         x: [0, 50, -50, 20, -20, 0],
//         y: [0, -30, 30, -10, 10, 0],
//         transition: { duration: 5, ease: "easeInOut", repeat: Infinity }
//       });
//     }
//   }, [scanning, lensControls]);

//   // ── MENU ACCESS STATE ──────────────────────────────────────────────────
//   if (!id || id === "menu_access") {
//     return (
//       <div className="min-h-screen relative flex flex-col items-center justify-center p-6 text-center overflow-hidden bg-[#04080f]">
//         <BackgroundLayer /><HexGrid /><ParticleField /><ScanLines />
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9, y: 30 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//           className="relative z-10 w-full max-w-lg"
//         >
//           <FloatingWindow title="CRIMETRACK TERMINAL" icon={FaFingerprint} accent="amber" statusDot={{ label: "STANDBY", color: "text-amber-500/60", bg: "bg-amber-700" }}>
//             <div className="p-10 text-center">
//               <div className="w-24 h-24 mx-auto mb-8 relative">
//                 <div className="absolute inset-0 rounded-full border border-amber-900/40 animate-ping" style={{ animationDuration: '2s' }}></div>
//                 <div className="absolute inset-2 rounded-full border border-amber-700/40 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.3s' }}></div>
//                 <div className="relative w-full h-full rounded-full border border-amber-800/50 flex items-center justify-center bg-[#080f1f]">
//                   <div className="absolute inset-0 rounded-full border-t-2 border-amber-500/60 border-b-transparent border-l-transparent border-r-transparent animate-spin" style={{ animationDuration: '3s' }}></div>
//                   <FaFingerprint className="text-4xl text-amber-500" />
//                 </div>
//               </div>
//               <GlitchText text="CRIMETRACK" className="text-3xl font-black tracking-[0.3em] text-white block mb-1" />
//               <div className="text-[10px] text-amber-600 font-mono tracking-widest mb-8">SECURE INVESTIGATION TERMINAL v4.0</div>
//               <p className="text-slate-500 text-xs font-mono mb-8 border-y border-slate-800/60 py-4 leading-relaxed">
//                 AUTHENTICATION VERIFIED. SYSTEM STANDBY.<br/>SELECT A CASE FILE TO INITIATE INVESTIGATION.
//               </p>
//               <button
//                 onClick={() => navigate('/police/complaints')}
//                 className="w-full py-4 bg-amber-900/10 hover:bg-amber-900/25 border border-amber-700/40 text-amber-500 hover:text-amber-300 font-bold uppercase text-xs tracking-[0.2em] transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
//               >
//                 <span className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></span>
//                 <FaDatabase /> ACCESS DATABASE <FaArrowLeft className="rotate-180 group-hover:translate-x-1 transition-transform" />
//               </button>
//             </div>
//           </FloatingWindow>
//         </motion.div>
//       </div>
//     );
//   }

//   // ── SCANNING STATE ─────────────────────────────────────────────────────
//   if (scanning) {
//     const glitchChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";
//     const randomGlitch = () => Array.from({ length: 8 }, () => glitchChars[Math.floor(Math.random() * glitchChars.length)]).join('');

//     return (
//       <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden font-mono bg-[#04080f]">
//         <BackgroundLayer /><HexGrid /><ParticleField /><ScanLines />

//         {/* Top data stream */}
//         <div className="absolute top-0 left-0 right-0 h-8 overflow-hidden border-b border-amber-900/20 bg-[#04080f]/80 z-20">
//           <motion.div
//             animate={{ x: [0, -800] }}
//             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//             className="absolute whitespace-nowrap text-[9px] font-mono text-amber-900/60 tracking-widest pt-2 pl-4"
//           >
//             {Array.from({ length: 12 }, (_, i) => `SECTOR_${(i * 7 + 3).toString(16).toUpperCase()} :: BIOMETRIC_HASH:${Math.random().toString(36).slice(2).toUpperCase()} :: `).join('')}
//           </motion.div>
//         </div>

//         <div className="relative z-10 flex flex-col items-center gap-8">
//           {/* Main scan frame */}
//           <div className="relative">
//             {/* Outer rings */}
//             <div className="absolute -inset-16 rounded-full border border-amber-900/10 animate-spin" style={{ animationDuration: '12s' }}></div>
//             <div className="absolute -inset-12 rounded-full border border-amber-900/15 animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }}></div>
//             <div className="absolute -inset-8 rounded-full border border-amber-900/20 animate-spin" style={{ animationDuration: '5s' }}></div>
//             <div className="absolute -inset-4 rounded-full border-t border-amber-500/40 border-b-transparent border-l-transparent border-r-transparent animate-spin" style={{ animationDuration: '3s' }}></div>

//             {/* Image frame */}
//             <div className="relative w-72 h-72 border border-amber-800/50 bg-[#020509] overflow-hidden"
//               style={{ boxShadow: '0 0 60px -10px rgba(245,158,11,0.3), inset 0 0 40px rgba(245,158,11,0.05)' }}>

//               {currentCase?.suspectIdPhoto ? (
//                 <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-[0.25] contrast-150" alt="base" />
//               ) : <FaUserSecret className="w-full h-full p-16 text-slate-900" />}

//               {/* Moving lens */}
//               <motion.div
//                 animate={lensControls}
//                 className="absolute inset-0 pointer-events-none"
//                 style={{
//                   maskImage: 'radial-gradient(circle at center, black 70px, transparent 76px)',
//                   WebkitMaskImage: 'radial-gradient(circle at center, black 70px, transparent 76px)',
//                 }}
//               >
//                 {currentCase?.suspectIdPhoto && (
//                   <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover contrast-125 brightness-110" alt="lens" style={{ filter: 'contrast(1.3) brightness(1.2) sepia(0.4) hue-rotate(-10deg)' }} />
//                 )}
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <div className="w-[150px] h-[150px] rounded-full border border-amber-400/50 shadow-[0_0_40px_rgba(245,158,11,0.3),inset_0_0_30px_rgba(245,158,11,0.1)]">
//                     <div className="w-full h-full rounded-full border-t border-amber-300/30 animate-spin" style={{ animationDuration: '2s' }}></div>
//                   </div>
//                 </div>
//               </motion.div>

//               {/* Scan beam */}
//               <motion.div
//                 animate={{ top: ["-5%", "105%"] }}
//                 transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
//                 className="absolute left-0 right-0 h-[2px] z-20 pointer-events-none"
//                 style={{ background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.9) 20%, rgba(245,158,11,1) 50%, rgba(245,158,11,0.9) 80%, transparent)', boxShadow: '0 0 20px rgba(245,158,11,0.8), 0 0 40px rgba(245,158,11,0.4)' }}
//               />

//               {/* Grid overlay */}
//               <div className="absolute inset-0 z-10 pointer-events-none opacity-20"
//                 style={{ background: 'linear-gradient(rgba(245,158,11,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}
//               />

//               {/* Corner brackets */}
//               {['top-1 left-1', 'top-1 right-1', 'bottom-1 left-1', 'bottom-1 right-1'].map((pos, i) => (
//                 <div key={i} className={`absolute ${pos} w-4 h-4 ${i < 2 ? (i === 0 ? 'border-t-2 border-l-2' : 'border-t-2 border-r-2') : (i === 2 ? 'border-b-2 border-l-2' : 'border-b-2 border-r-2')} border-amber-500 z-20`}></div>
//               ))}
//             </div>
//           </div>

//           {/* Progress bar and status */}
//           <div className="w-80 space-y-3">
//             <div className="flex justify-between text-[10px] font-mono text-amber-700">
//               <span className="text-amber-500 animate-pulse">ANALYZING BIOMETRICS...</span>
//               <span className="text-amber-400 font-bold">{scanPercent}%</span>
//             </div>
//             <div className="h-1.5 bg-slate-900 border border-slate-800 overflow-hidden">
//               <motion.div
//                 style={{ width: `${scanPercent}%` }}
//                 className="h-full bg-gradient-to-r from-amber-800 via-amber-500 to-amber-300"
//                 style={{ background: 'linear-gradient(90deg, #78350f, #f59e0b, #fcd34d)', boxShadow: '0 0 10px rgba(245,158,11,0.6)' }}
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
//               {[
//                 { l: "BIOMETRIC_SCAN", v: "ACTIVE" },
//                 { l: "DB_HANDSHAKE",   v: "OK" },
//                 { l: "NCRB_QUERY",     v: "RUNNING" },
//                 { l: "ENCRYPT_LAYER",  v: "AES-256" },
//               ].map(({ l, v }, i) => (
//                 <div key={i} className="flex justify-between border border-slate-800 bg-slate-900/30 px-2 py-1">
//                   <span className="text-slate-600">{l}</span>
//                   <span className="text-amber-500">{v}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <GlitchText text="ANALYZING" className="text-3xl font-black tracking-[0.3em] text-amber-500" />
//         </div>

//         {/* Bottom data stream */}
//         <div className="absolute bottom-0 left-0 right-0 h-7 overflow-hidden border-t border-amber-900/20 bg-[#04080f]/80 z-20">
//           <motion.div
//             animate={{ x: [-800, 0] }}
//             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//             className="absolute whitespace-nowrap text-[9px] font-mono text-amber-900/50 tracking-widest pt-2 pl-4"
//           >
//             {Array.from({ length: 12 }, (_, i) => `FACIAL_NODE_${i}: ${randomGlitch()} :: CONFIDENCE: ${(75 + Math.random() * 20).toFixed(1)}% :: `).join('')}
//           </motion.div>
//         </div>
//       </div>
//     );
//   }

//   // ── MAIN WORKSTATION ───────────────────────────────────────────────────
//   const matchConfidence = linkedHistory.length > 0 ? (72 + Math.random() * 20).toFixed(1) : 0;

//   return (
//     <div className="min-h-screen text-slate-300 relative overflow-y-auto overflow-x-hidden bg-[#04080f]" style={{ fontFamily: "'Share Tech Mono', 'Courier New', monospace" }}>
//       <BackgroundLayer /><HexGrid /><ParticleField /><ScanLines />

//       {/* Ambient corner glow */}
//       <div className="fixed top-0 left-0 w-96 h-96 bg-amber-500/[0.03] rounded-full blur-3xl pointer-events-none z-0"></div>
//       <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-500/[0.02] rounded-full blur-3xl pointer-events-none z-0"></div>

//       <div className="relative z-10 max-w-[100rem] mx-auto p-3 md:p-5 pt-4 space-y-4">

//         {/* ── TOP HEADER BAR ── */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <FloatingWindow title="CRIMETRACK INVESTIGATION UNIT" icon={FaShieldAlt} accent="amber"
//             statusDot={{ label: linkedHistory.length > 0 ? "THREAT DETECTED" : "CLEAR", color: linkedHistory.length > 0 ? "text-amber-400" : "text-green-400", bg: linkedHistory.length > 0 ? "bg-amber-500" : "bg-green-500" }}
//             noPad
//           >
//             <div className="px-4 py-2.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
//               <div className="flex items-center gap-4">
//                 <button
//                   onClick={() => navigate(-1)}
//                   className="p-2.5 border border-slate-700 bg-slate-800/40 hover:border-amber-600 hover:text-amber-400 text-slate-500 transition-all group"
//                 >
//                   <FaArrowLeft className="group-hover:-translate-x-0.5 transition-transform" />
//                 </button>
//                 <div>
//                   <h1 className="text-base font-black text-white uppercase tracking-[0.12em]">
//                     Investigation Terminal
//                     <span className="ml-2 text-[10px] text-slate-600 font-mono">// SECURE SESSION</span>
//                   </h1>
//                   <div className="flex gap-4 mt-0.5 text-[9px] font-mono text-slate-600 uppercase tracking-wider">
//                     <span className="text-amber-700/80 flex items-center gap-1"><FaFingerprint /> REF:{id.slice(-8).toUpperCase()}</span>
//                     <span>OFFICER: {userInfo.name?.toUpperCase() || "UNKNOWN"}</span>
//                     <span className="text-slate-700">{new Date().toUTCString()}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Status pills */}
//               <div className="flex gap-2 flex-wrap">
//                 {[
//                   { icon: FaLock, label: "ENCRYPTED", color: "text-green-400 border-green-800/50 bg-green-950/30" },
//                   { icon: FaSatellite, label: "NCRB LINK", color: "text-cyan-400 border-cyan-800/50 bg-cyan-950/30" },
//                   { icon: FaBroadcastTower, label: linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES` : "NO MATCH", color: linkedHistory.length > 0 ? "text-amber-400 border-amber-700/50 bg-amber-950/30" : "text-green-400 border-green-800/50 bg-green-950/30" },
//                 ].map(({ icon: Icon, label, color }, i) => (
//                   <div key={i} className={`flex items-center gap-1.5 px-3 py-1 border text-[9px] font-mono font-bold uppercase tracking-wider ${color}`}>
//                     <Icon className="text-[9px]" />
//                     <span>{label}</span>
//                     <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse ml-0.5"></div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </FloatingWindow>
//         </motion.div>

//         {/* ── MAIN 3-COLUMN GRID ── */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

//           {/* ── LEFT: SUSPECT DOSSIER ── */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.1 }}
//             className="lg:col-span-4 space-y-4"
//           >
//             {/* Forensic image with magnifier */}
//             <FloatingWindow title="BIOMETRIC PROFILE" icon={FaEye} accent="amber" badge="LIVE ANALYSIS">
//               <div className="space-y-4">
//                 {/* Magnifier image */}
//                 <div className="relative w-full h-64 border border-slate-800/60 overflow-hidden bg-[#020509]">
//                   <ForensicMagnifier src={currentCase?.suspectIdPhoto} isActive={activeNodeMap} />
                  
//                   {/* Confidence badge */}
//                   <motion.div
//                     initial={{ opacity: 0, scale: 0 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     transition={{ delay: 1 }}
//                     className={`absolute top-2 left-2 z-30 text-[9px] font-mono font-bold px-2 py-1 border flex items-center gap-1 ${linkedHistory.length > 0 ? 'bg-amber-950/80 border-amber-600/60 text-amber-300' : 'bg-green-950/80 border-green-600/60 text-green-300'}`}
//                   >
//                     <FaBolt className="text-[8px]" />
//                     {linkedHistory.length > 0 ? `MATCH: ${matchConfidence}%` : 'CLEAR'}
//                   </motion.div>
//                 </div>

//                 {/* Name plate */}
//                 <div className="bg-[#020509] border border-slate-800/60 p-4 text-center relative overflow-hidden">
//                   <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none"></div>
//                   <div className="relative">
//                     <div className="text-[9px] font-mono text-slate-600 uppercase tracking-widest mb-1">SUBJECT IDENTITY</div>
//                     <GlitchText text={currentCase?.suspectName?.toUpperCase() || "UNKNOWN SUBJECT"} className="text-lg font-black text-white tracking-wide block" />
//                     <div className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1 text-[9px] font-mono font-bold border uppercase tracking-wider ${linkedHistory.length > 0 ? 'bg-amber-950/50 border-amber-700/60 text-amber-400' : 'bg-green-950/50 border-green-800/60 text-green-500'}`}>
//                       <div className={`w-1.5 h-1.5 rounded-full ${linkedHistory.length > 0 ? 'bg-amber-500' : 'bg-green-500'} animate-pulse`}></div>
//                       {linkedHistory.length > 0 ? 'FLAGGED · CRIMINAL HISTORY' : 'STATUS CLEAR'}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Biometric bars */}
//                 <div className="space-y-2 p-1">
//                   <div className="text-[9px] font-mono text-slate-600 uppercase tracking-widest mb-2">CONFIDENCE MATRIX</div>
//                   <BiometricBar label="Facial Match" value={linkedHistory.length > 0 ? 87 : 43} />
//                   <BiometricBar label="DB Cross-Ref" value={linkedHistory.length > 0 ? 94 : 12} />
//                   <BiometricBar label="Node Mapping" value={76} />
//                 </div>
//               </div>
//             </FloatingWindow>

//             {/* Case metadata */}
//             <FloatingWindow title="CASE METADATA" icon={FaFileContract} accent="cyan">
//               <div className="space-y-0">
//                 <MetricRow label="Age / Gender" value={`${currentCase?.suspectAge || "?"} / ${currentCase?.suspectGender || "?"}`} />
//                 <MetricRow label="Registered Station" value={currentCase?.selectedStation} accent />
//                 <MetricRow label="Crime Classification" value={currentCase?.crimeType} />
//                 <MetricRow label="Case Opened" value={formatDate(currentCase?.createdAt)} />
//                 <MetricRow
//                   label="System Object ID"
//                   value={currentCase?._id ? `...${currentCase._id.slice(-10)}` : "N/A"}
//                   accent copy
//                   onCopy={() => copyToClipboard(currentCase?._id)}
//                 />
//               </div>
//             </FloatingWindow>
//           </motion.div>

//           {/* ── CENTER: CONSOLE + NODE MAP ── */}
//           <div className="lg:col-span-4 space-y-4 flex flex-col">

//             {/* System console */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               className="flex-1"
//             >
//               <FloatingWindow title="SYSTEM_CONSOLE.LOG" icon={FaMicrochip} accent="amber" noPad>
//                 <div className="flex flex-col h-full min-h-[260px]">
//                   <div className="flex-1 p-4 overflow-y-auto" style={{ maxHeight: 280 }}>
//                     <pre className="text-amber-400/80 text-[11px] whitespace-pre-wrap leading-relaxed tracking-wide font-mono">
//                       {typingText}
//                       <span className="inline-block w-2 h-4 bg-amber-500 ml-1 align-middle animate-pulse"></span>
//                     </pre>
//                   </div>
//                   <div className="h-6 border-t border-slate-800/60 bg-[#020509] flex items-center px-4 justify-between text-[9px] font-mono text-slate-700 uppercase tracking-widest">
//                     <span>MEM: 64MB FREE</span><span>NET: AES-256 ENC</span><span>VER: 4.0.1</span>
//                   </div>
//                 </div>
//               </FloatingWindow>
//             </motion.div>

//             {/* Node network map */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.35 }}
//             >
//               <FloatingWindow title="NEURAL NODE MAP" icon={FaNetworkWired} accent="cyan"
//                 statusDot={{ label: "ACTIVE", color: "text-cyan-400", bg: "bg-cyan-500" }}
//               >
//                 <div className="relative h-48 overflow-hidden">
//                   <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
//                     {/* Central node */}
//                     <circle cx="50%" cy="50%" r="18" fill="none" stroke="rgba(245,158,11,0.5)" strokeWidth="1.5"/>
//                     <circle cx="50%" cy="50%" r="5" fill="#f59e0b"/>
//                     <text x="50%" y="85%" textAnchor="middle" fill="#f59e0b" fontSize="7" fontFamily="monospace">PRIMARY</text>

//                     {/* Satellite nodes */}
//                     {linkedHistory.length > 0 ? linkedHistory.slice(0, 6).map((_, i) => {
//                       const angle = (i / Math.max(linkedHistory.length, 1)) * Math.PI * 2 - Math.PI / 2;
//                       const r = 80;
//                       const cx = 50 + Math.cos(angle) * r * 0.6;
//                       const cy = 50 + Math.sin(angle) * r * 0.45;
//                       return (
//                         <g key={i}>
//                           <line x1="50%" y1="50%" x2={`${cx}%`} y2={`${cy}%`} stroke="rgba(245,158,11,0.2)" strokeWidth="1" strokeDasharray="3 3"/>
//                           <circle cx={`${cx}%`} cy={`${cy}%`} r="6" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth="1"/>
//                           <circle cx={`${cx}%`} cy={`${cy}%`} r="3" fill="#f59e0b" opacity="0.7"/>
//                         </g>
//                       );
//                     }) : [35, 65, 20, 80, 50].map((x, i) => {
//                       const y = [25, 25, 55, 55, 75][i];
//                       return (
//                         <g key={i}>
//                           <line x1="50%" y1="50%" x2={`${x}%`} y2={`${y}%`} stroke="rgba(100,116,139,0.15)" strokeWidth="1" strokeDasharray="3 3"/>
//                           <circle cx={`${x}%`} cy={`${y}%`} r="4" fill="rgba(71,85,105,0.3)" stroke="rgba(71,85,105,0.5)" strokeWidth="1"/>
//                         </g>
//                       );
//                     })}
//                   </svg>
                  
//                   {/* Radar sweep */}
//                   <motion.div
//                     animate={{ rotate: 360 }}
//                     transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
//                     className="absolute inset-0 pointer-events-none"
//                     style={{ transformOrigin: 'center' }}
//                   >
//                     <div className="absolute top-1/2 left-1/2 w-1/2 h-px origin-left"
//                       style={{ background: 'linear-gradient(90deg, rgba(245,158,11,0.6), transparent)' }}
//                     ></div>
//                   </motion.div>

//                   <div className="absolute bottom-2 left-0 right-0 text-center text-[9px] font-mono text-slate-600">
//                     {linkedHistory.length > 0 ? `${linkedHistory.length} NODES ACTIVE` : "NO NETWORK LINKS"}
//                   </div>
//                 </div>
//               </FloatingWindow>
//             </motion.div>

//             {/* Quick stats */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.4 }}
//             >
//               <FloatingWindow title="SYSTEM METRICS" icon={FaBolt} accent="amber" noPad>
//                 <div className="grid grid-cols-3 divide-x divide-slate-800/60">
//                   {[
//                     { label: "MATCHES", value: linkedHistory.length, color: linkedHistory.length > 0 ? "text-amber-400" : "text-green-400" },
//                     { label: "DB LATENCY", value: "12ms", color: "text-cyan-400" },
//                     { label: "NODES", value: "2048", color: "text-slate-300" },
//                   ].map(({ label, value, color }, i) => (
//                     <div key={i} className="p-3 text-center">
//                       <div className={`text-xl font-black ${color}`}>{value}</div>
//                       <div className="text-[8px] font-mono text-slate-600 uppercase tracking-wider mt-0.5">{label}</div>
//                     </div>
//                   ))}
//                 </div>
//               </FloatingWindow>
//             </motion.div>
//           </div>

//           {/* ── RIGHT: LINKED RECORDS ── */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.3 }}
//             className="lg:col-span-4 flex flex-col"
//           >
//             <FloatingWindow
//               title="LINKED RECORDS DATABASE"
//               icon={FaDatabase}
//               accent={linkedHistory.length > 0 ? "red" : "amber"}
//               badge={`${linkedHistory.length} FOUND`}
//               noPad
//             >
//               <div className="p-3 space-y-2 overflow-y-auto max-h-[680px]">
//                 {linkedHistory.length > 0 ? (
//                   linkedHistory.map((historyCase, idx) => (
//                     <motion.div
//                       key={idx}
//                       initial={{ opacity: 0, x: 20 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       transition={{ delay: idx * 0.08 }}
//                       className="group relative border border-slate-800/60 hover:border-amber-600/60 bg-[#060d1a] hover:bg-[#0a1628] transition-all duration-300 overflow-hidden cursor-pointer"
//                       onClick={() => navigate(`/case-review/${historyCase._id}`)}
//                     >
//                       {/* Left accent bar */}
//                       <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-800 group-hover:bg-amber-500 transition-colors"></div>
                      
//                       {/* Top glow on hover */}
//                       <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/0 group-hover:via-amber-500/40 to-transparent transition-all"></div>

//                       <div className="p-3 pl-4 flex gap-3">
//                         {/* Thumbnail with overlay */}
//                         <div className="relative w-16 h-16 shrink-0 border border-slate-800 overflow-hidden bg-[#020509]">
//                           {historyCase.suspectIdPhoto ? (
//                             <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-90 group-hover:grayscale-0 transition-all duration-500" alt="" />
//                           ) : (
//                             <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-xl text-slate-700" /></div>
//                           )}
//                           {/* Index overlay */}
//                           <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-center text-[8px] font-mono text-amber-600 font-bold py-0.5">
//                             #{String(idx + 1).padStart(2, '0')}
//                           </div>
//                         </div>

//                         {/* Content */}
//                         <div className="flex-1 min-w-0 flex flex-col justify-between">
//                           <div>
//                             <div className="flex items-start justify-between gap-1">
//                               <h4 className="text-[11px] font-bold text-slate-200 group-hover:text-amber-400 transition-colors uppercase tracking-wide truncate">{historyCase.suspectName}</h4>
//                               <span
//                                 className="text-[8px] font-mono text-slate-700 group-hover:text-amber-600 cursor-pointer shrink-0 transition"
//                                 onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id); }}
//                               >
//                                 #{historyCase._id.slice(-5)}
//                               </span>
//                             </div>
//                             <div className="mt-1 inline-block text-[8px] bg-slate-900 text-slate-500 border border-slate-800 px-1.5 py-0.5 uppercase tracking-wider">
//                               {historyCase.crimeType}
//                             </div>
//                           </div>

//                           <div className="flex items-end justify-between mt-2 pt-1.5 border-t border-slate-800/40">
//                             <div className="text-[8px] text-slate-600 font-mono space-y-0.5">
//                               <div className="flex items-center gap-1"><FaCalendarAlt className="text-slate-800 text-[7px]" /> {formatDate(historyCase.createdAt)}</div>
//                               <div className="flex items-center gap-1"><FaMapMarkerAlt className="text-slate-800 text-[7px]" /> {historyCase.selectedStation}</div>
//                             </div>
//                             <div className="flex items-center gap-1 text-[8px] text-amber-600/60 group-hover:text-amber-400 transition font-mono font-bold tracking-wider">
//                               VIEW <FaExternalLinkAlt size={7} />
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </motion.div>
//                   ))
//                 ) : (
//                   <div className="h-64 flex flex-col items-center justify-center border border-dashed border-slate-800/50 m-2">
//                     <motion.div
//                       animate={{ opacity: [0.3, 0.7, 0.3] }}
//                       transition={{ duration: 3, repeat: Infinity }}
//                     >
//                       <FaGlobeAmericas className="text-4xl text-slate-800 mb-4" />
//                     </motion.div>
//                     <p className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">No Linked Records</p>
//                     <p className="text-[9px] text-slate-700 font-mono mt-1">Cross-reference returned zero matches.</p>
//                   </div>
//                 )}
//               </div>
//             </FloatingWindow>
//           </motion.div>
//         </div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
//         ::-webkit-scrollbar { width: 4px; background: #020509; }
//         ::-webkit-scrollbar-thumb { background: #1e293b; }
//         ::-webkit-scrollbar-thumb:hover { background: #78350f; }
//       `}</style>
//     </div>
//   );
// };

// export default FaceDetection;


// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, FaMapMarkerAlt, 
//   FaFingerprint, FaCopy, FaShieldAlt, FaTransgender, 
//   FaIdCard, FaFileContract, FaEye 
// } from "react-icons/fa";
// import { motion, AnimatePresence } from "framer-motion";

// // --- CONFIGURATION ---
// const BG_IMAGE = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"; 

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true); // Controls the intro animation
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);

//   // --- UTILS ---
//   const copyToClipboard = (text) => {
//     if (!text) return;
//     navigator.clipboard.writeText(text);
//     toast.success("CASE ID COPIED", {
//       icon: "📋",
//       style: { borderRadius: "10px", background: "#333", color: "#fff" },
//     });
//   };

//   // --- DATA FETCHING ---
//   useEffect(() => {
//     // Simulate a scan delay for the animation effect
//     const scanTimer = setTimeout(() => setScanning(false), 3500);

//     const fetchData = async () => {
//       try {
//         // If "menu_access", we skip fetching real data for demo, or handle accordingly
//         if (id === "menu_access") {
//            setLoading(false);
//            return;
//         }

//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
//             if (foundCase) {
//                 setCurrentCase(foundCase);
//                 // Filter logic for history (same as before)
//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false;
//                     return (
//                         foundCase.linkedCases?.includes(otherCase._id) || 
//                         foundCase.matchedCaseId === otherCase._id || 
//                         otherCase.linkedCases?.includes(foundCase._id)
//                     );
//                 });
//                 setLinkedHistory(history);
//             }
//         }
//       } catch (err) {
//         console.error(err);
//         toast.error("Database Connection Failed");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//     return () => clearTimeout(scanTimer);
//   }, [id, userInfo.token]);

//   // --- RENDER: SCANNNER INTRO ---
//   if (scanning || loading) {
//     return (
//       <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-50">
//         {/* Background Overlay */}
//         <div className="absolute inset-0 opacity-40 bg-cover bg-center filter blur-sm" style={{ backgroundImage: `url(${BG_IMAGE})` }}></div>
//         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

//         {/* Scanner Animation Container */}
//         <div className="relative z-10 flex flex-col items-center">
//             <div className="relative w-64 h-64 md:w-80 md:h-80">
//                 {/* Rotating Rings */}
//                 <motion.div 
//                     animate={{ rotate: 360 }} 
//                     transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
//                     className="absolute inset-0 rounded-full border-2 border-dashed border-amber-500/30"
//                 />
//                 <motion.div 
//                     animate={{ rotate: -360 }} 
//                     transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
//                     className="absolute inset-4 rounded-full border border-amber-500/20"
//                 />

//                 {/* Central Image being "Scanned" */}
//                 <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-slate-900 bg-slate-900 relative shadow-[0_0_50px_rgba(245,158,11,0.4)]">
//                     {currentCase?.suspectIdPhoto ? (
//                         <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover grayscale opacity-60" alt="scan_target" />
//                     ) : (
//                         <FaUserSecret className="w-full h-full p-10 text-slate-700" />
//                     )}
                    
//                     {/* The "Scanner" Beam */}
//                     <motion.div 
//                         animate={{ top: ["-10%", "110%"] }}
//                         transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
//                         className="absolute left-0 right-0 h-2 bg-amber-500/80 shadow-[0_0_20px_#f59e0b] blur-[2px]"
//                     />
//                 </div>

//                 {/* Magnifying Glass Effect Floating */}
//                 <motion.div
//                     animate={{ x: [-20, 20, -20], y: [-10, 10, -10] }}
//                     transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
//                     className="absolute top-0 right-0 text-amber-500 text-6xl drop-shadow-[0_0_15px_rgba(245,158,11,0.8)]"
//                 >
//                     <FaSearch />
//                 </motion.div>
//             </div>
            
//             <h2 className="mt-8 text-2xl font-black text-white tracking-[0.3em] uppercase animate-pulse">
//                 Analyzing Biometrics...
//             </h2>
//         </div>
//       </div>
//     );
//   }

//   // --- RENDER: MAIN DASHBOARD ---
//   return (
//     <div className="min-h-screen w-full bg-[#020617] text-slate-200 font-sans relative overflow-x-hidden">
//       {/* Background with Gradient Overlay */}
//       <div className="fixed inset-0 z-0">
//          <img src={BG_IMAGE} alt="bg" className="w-full h-full object-cover opacity-20" />
//          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-[#020617]/95 to-[#020617]"></div>
//          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
//          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-amber-600/10 blur-[120px] rounded-full animate-pulse"></div>
//       </div>

//       <div className="relative z-10 max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 flex flex-col h-screen md:h-auto lg:min-h-screen">
        
//         {/* HEADER */}
//         <header className="flex items-center justify-between mb-8 animate-fade-in-down">
//             <button onClick={() => navigate(-1)} className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-amber-500/20 hover:border-amber-500/50 transition-all">
//                 <FaArrowLeft className="group-hover:-translate-x-1 transition-transform text-amber-500" />
//                 <span className="text-xs font-bold uppercase tracking-widest text-slate-300 group-hover:text-white">Back</span>
//             </button>

//             <div className="flex items-center gap-3 bg-black/40 px-5 py-2 rounded-full border border-white/10 backdrop-blur-md">
//                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></div>
//                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Secure Database_v4.0</span>
//             </div>
//         </header>

//         {/* MAIN GRID */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:h-[calc(100vh-140px)]">
            
//             {/* --- LEFT PANEL: SUSPECT TARGET --- */}
//             <motion.div 
//                 initial={{ opacity: 0, x: -50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6 }}
//                 className="lg:col-span-5 flex flex-col"
//             >
//                 <div className="relative h-full bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center shadow-2xl overflow-hidden group">
                    
//                     {/* Decorative Background Elements */}
//                     <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
//                     <div className="absolute top-10 right-10 opacity-20"><FaFingerprint size={120} className="text-amber-500 rotate-12" /></div>

//                     {/* Suspect Image (Circular & Glowing) */}
//                     <div className="relative mb-8">
//                         <div className="w-56 h-56 md:w-72 md:h-72 rounded-full p-2 border-2 border-dashed border-amber-500/30 relative">
//                             <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-900 shadow-[0_0_40px_rgba(245,158,11,0.2)] bg-black">
//                                 {currentCase?.suspectIdPhoto ? (
//                                     <img src={currentCase.suspectIdPhoto} alt="suspect" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
//                                 ) : (
//                                     <FaUserSecret className="w-full h-full p-16 text-slate-700" />
//                                 )}
//                             </div>
                            
//                             {/* Orbiting Label */}
//                             <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-amber-600 text-white px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg border border-white/20 whitespace-nowrap">
//                                 Primary Target
//                             </div>
//                         </div>
//                     </div>

//                     {/* Suspect Details */}
//                     <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wide mb-2 drop-shadow-lg">
//                         {currentCase?.suspectName || "UNKNOWN"}
//                     </h2>
//                     <p className="text-amber-400 font-bold tracking-widest text-xs uppercase mb-8 opacity-80 border-b border-amber-500/20 pb-2">
//                         {currentCase?.crimeType || "Unclassified Crime"}
//                     </p>

//                     {/* Stats Grid */}
//                     <div className="grid grid-cols-2 gap-4 w-full max-w-md">
//                         <InfoCard icon={<FaIdCard/>} label="Age" value={currentCase?.suspectAge || "N/A"} />
//                         <InfoCard icon={<FaTransgender/>} label="Gender" value={currentCase?.suspectGender || "N/A"} />
//                         <InfoCard icon={<FaMapMarkerAlt/>} label="Station" value={currentCase?.selectedStation || "Unknown"} fullWidth />
//                     </div>
//                 </div>
//             </motion.div>

//             {/* --- RIGHT PANEL: HISTORY & INTELLIGENCE --- */}
//             <motion.div 
//                 initial={{ opacity: 0, x: 50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 className="lg:col-span-7 flex flex-col h-full"
//             >
//                  <div className="h-full bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 md:p-8 flex flex-col relative overflow-hidden">
                    
//                     {/* Header with Floating Magnifying Glass Icon */}
//                     <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
//                         <div className="flex items-center gap-3">
//                              <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
//                                 <FaShieldAlt className="text-blue-400 text-xl" />
//                              </div>
//                              <div>
//                                  <h3 className="text-lg font-bold text-white uppercase tracking-wider">Criminal History</h3>
//                                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">Cross-Referenced Records</p>
//                              </div>
//                         </div>
//                         {/* Animated Search Icon */}
//                         <div className="relative w-12 h-12 flex items-center justify-center">
//                             <motion.div 
//                                 animate={{ y: [0, -5, 0], scale: [1, 1.1, 1] }}
//                                 transition={{ duration: 3, repeat: Infinity }}
//                                 className="absolute text-3xl text-slate-700 opacity-50"
//                             >
//                                 <FaSearch />
//                             </motion.div>
//                         </div>
//                     </div>

//                     {/* Scrollable History List */}
//                     <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2">
//                         {linkedHistory.length > 0 ? (
//                             linkedHistory.map((history, idx) => (
//                                 <HistoryCard key={idx} data={history} onCopy={copyToClipboard} delay={idx} />
//                             ))
//                         ) : (
//                             <div className="h-48 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-3xl">
//                                 <FaFileContract className="text-3xl text-slate-600 mb-3" />
//                                 <span className="text-xs text-slate-500 uppercase font-bold">No Linked Records Found</span>
//                             </div>
//                         )}
//                     </div>
//                  </div>
//             </motion.div>
//         </div>

//         {/* --- FLOATING ACTION BUTTON --- */}
//         <motion.div 
//             initial={{ y: 100 }}
//             animate={{ y: 0 }}
//             transition={{ delay: 1, type: "spring" }}
//             className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-50"
//         >
//             <button 
//                 onClick={() => navigate(`/case-review/${id}`)}
//                 className="group flex items-center gap-3 pl-6 pr-2 py-2 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full shadow-[0_10px_30px_rgba(245,158,11,0.4)] hover:shadow-[0_10px_40px_rgba(245,158,11,0.6)] transition-all hover:-translate-y-1"
//             >
//                 <span className="text-xs font-black text-white uppercase tracking-widest">View Full Report</span>
//                 <div className="w-10 h-10 bg-white text-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-45 transition-transform duration-300">
//                     <FaEye />
//                 </div>
//             </button>
//         </motion.div>

//       </div>

//       <style>{`
//         .custom-scrollbar::-webkit-scrollbar { width: 4px; }
//         .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
//         .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(245,158,11,0.5); }
//       `}</style>
//     </div>
//   );
// };

// // --- SUB COMPONENTS ---

// const InfoCard = ({ icon, label, value, fullWidth }) => (
//     <div className={`bg-black/30 border border-white/5 p-3 rounded-2xl flex items-center gap-3 ${fullWidth ? 'col-span-2' : ''}`}>
//         <div className="text-amber-500/70 text-lg">{icon}</div>
//         <div>
//             <div className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">{label}</div>
//             <div className="text-sm font-bold text-slate-200">{value}</div>
//         </div>
//     </div>
// );

// const HistoryCard = ({ data, onCopy, delay }) => (
//     <motion.div 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: delay * 0.1 }}
//         className="group relative bg-[#0f172a]/40 hover:bg-[#1e293b]/60 border border-white/5 hover:border-blue-500/30 rounded-[1.5rem] p-4 flex items-center gap-4 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
//     >
//         {/* Small Circular Image */}
//         <div className="w-14 h-14 shrink-0 rounded-full border border-white/10 overflow-hidden bg-black relative">
//              {data.suspectIdPhoto ? (
//                  <img src={data.suspectIdPhoto} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="history" />
//              ) : (
//                  <FaUserSecret className="w-full h-full p-3 text-slate-600" />
//              )}
//         </div>

//         {/* Info Area */}
//         <div className="flex-1 min-w-0">
//             <h4 className="text-sm font-bold text-white truncate group-hover:text-blue-400 transition-colors uppercase tracking-wide">
//                 {data.suspectName || "Unknown"}
//             </h4>
//             <div className="flex items-center gap-2 mt-1">
//                  <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded-full text-slate-400 border border-white/5 uppercase font-bold">
//                     {data.selectedStation}
//                  </span>
//                  <span className="text-[10px] text-slate-500 font-mono">
//                     Age: {data.suspectAge}
//                  </span>
//             </div>
//         </div>

//         {/* Case ID Copy Section */}
//         <div className="flex flex-col items-end gap-1">
//             <button 
//                 onClick={() => onCopy(data._id)}
//                 className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-full transition-all group/btn"
//             >
//                 <span className="text-[9px] font-mono font-bold text-blue-400 group-hover/btn:text-blue-300">
//                     {data._id.slice(-6).toUpperCase()}
//                 </span>
//                 <FaCopy className="text-xs text-blue-500 group-hover/btn:scale-110 transition-transform" />
//             </button>
//             <span className="text-[8px] text-slate-600 font-bold uppercase tracking-widest">Case ID</span>
//         </div>
//     </motion.div>
// );

// export default FaceDetection;

















// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, FaBolt, 
//   FaEye, FaSpinner, FaCheckCircle
// } from "react-icons/fa";
// import { motion, useAnimation, AnimatePresence } from "framer-motion";

// // --- CONFIGURATION ---
// const REMOTE_BG_URL = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop";

// // --- REUSABLE COMPONENTS ---

// // 1. Glass Panel (Rounded & Bordered)
// const GlassPanel = ({ children, className = "" }) => (
//   <div className={`relative backdrop-blur-xl bg-[#0f172a]/80 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-[2rem] overflow-hidden ${className}`}>
//     {/* Glowing Border Gradient */}
//     <div className="absolute inset-0 rounded-[2rem] border border-white/5 pointer-events-none"></div>
//     {children}
//   </div>
// );

// // 2. Data Row for Target Panel
// const MetricRow = ({ label, value, icon: Icon, accent = false, copy = false, onCopy }) => (
//   <div className={`flex flex-col py-2 border-b border-white/5 last:border-0 ${copy ? 'cursor-pointer hover:bg-white/5 p-2 rounded-xl transition group' : ''}`}
//     onClick={copy ? onCopy : undefined}
//   >
//     <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-2">
//       {Icon && <Icon className="text-amber-600"/>} {label} {copy && <FaCopy className="text-slate-600 group-hover:text-amber-500 transition" />}
//     </span>
//     <span className={`text-sm font-bold font-mono break-all ${accent ? 'text-amber-400' : 'text-slate-200'}`}>
//         {value || "N/A"}
//     </span>
//   </div>
// );

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null); // For button loading state

//   const lensControls = useAnimation();

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       if (!dateString) return "N/A";
//       try {
//           return new Date(dateString).toLocaleDateString('en-GB', {
//               day: '2-digit', month: 'short', year: 'numeric'
//           }).toUpperCase();
//       } catch (e) { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text, label = "CASE ID") => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success(`${label} COPIED`, {
//           style: { background: '#1e293b', color: '#f59e0b', border: '1px solid #78350f', borderRadius: '12px' },
//           icon: '📋',
//       });
//   };

//   const handleViewCase = (caseId) => {
//       setViewingId(caseId);
//       setTimeout(() => {
//           navigate(`/case-review/${caseId}`);
//       }, 1500); // Fake loading delay for effect
//   };

//   // --- 1. CORE LOGIC (GLOBAL MATCHING) ---
//   useEffect(() => {
//     if (!id || id === "menu_access") {
//         setLoading(false);
//         setScanning(false);
//         return;
//     }

//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
            
//             if (foundCase) {
//                 setCurrentCase(foundCase);
                
//                 // --- GLOBAL DATABASE MATCHING LOGIC ---
//                 // Iterates through ALL cases (Past & Future) to find links
//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false; // Exclude self
                    
//                     // Check Logic: 
//                     // 1. Is 'otherCase' ID inside 'foundCase' linked list?
//                     // 2. Is 'foundCase' ID inside 'otherCase' linked list?
//                     // 3. Do they share a specific matchedCaseId?
//                     const isLinkedForward = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//                     const isLinkedBackward = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
                    
//                     return isLinkedForward || isLinkedBackward;
//                 });

//                 setLinkedHistory(history);
//             }
//         }
//       } catch (err) {
//         console.error(err);
//         toast.error("Database connection failed");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [id]);

//   // --- 2. LOG CONSOLE SIMULATION ---
//   useEffect(() => {
//       if(scanning && currentCase) {
//           const officer = userInfo.name || "OFFICER";
//           const sequence = [
//               `> HELLO OFFICER ${officer.toUpperCase()}`,
//               `> INITIATING FACE MATCH FOR: ${currentCase.suspectName.toUpperCase()}`,
//               `> SCANNING GLOBAL DATABASE...`,
//               `> ANALYZING BIOMETRIC NODES...`,
//               `> IDENTITY VERIFICATION: SUCCESS`
//           ];

//           let currentLine = 0;
//           const interval = setInterval(() => {
//               if(currentLine < sequence.length) {
//                   setLogs(prev => [...prev, sequence[currentLine]]);
//                   currentLine++;
//               } else {
//                   clearInterval(interval);
//               }
//           }, 800); // Add a new line every 800ms

//           return () => clearInterval(interval);
//       }
//   }, [scanning, currentCase]);


//   // --- 3. ANIMATION TIMERS ---
//   useEffect(() => {
//     if (loading || !id || id === "menu_access") return;
//     const timer = setTimeout(() => setScanning(false), 4500); // 4.5s Intro
//     return () => clearTimeout(timer);
//   }, [loading, id]);

//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- RENDER START ---

//   // 1. SCANNING ANIMATION (Cinematic Entry)
//   if (scanning) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
//             {/* Background */}
//             <div className="absolute inset-0 z-0">
//                 <img src={REMOTE_BG_URL} alt="bg" className="w-full h-full object-cover opacity-30 filter grayscale" />
//                 <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-900/80 to-black"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
//             </div>

//             <div className="relative z-10 flex flex-col items-center">
//                 <div className="relative w-[400px] h-[400px] flex items-center justify-center">
//                     {/* Spinning Rings */}
//                     <div className="absolute inset-0 rounded-full border border-amber-900/30"></div>
//                     <div className="absolute inset-0 rounded-full border border-t-amber-500/80 border-r-transparent border-b-transparent border-l-transparent animate-spin" style={{ animationDuration: '2s' }}></div>
//                     <div className="absolute inset-8 rounded-full border border-b-amber-500/50 border-t-transparent border-l-transparent border-r-transparent animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
//                     {/* Image Area */}
//                     <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-[#0f172a] shadow-[0_0_60px_rgba(245,158,11,0.3)] bg-black">
//                         {currentCase?.suspectIdPhoto ? (
//                             <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-50" alt="base" />
//                         ) : <FaUserSecret className="w-full h-full p-16 text-slate-800" />}
                        
//                         {/* Lens Effect */}
//                         <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                             style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                              {currentCase?.suspectIdPhoto && <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2]" alt="enhanced" />}
//                              <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-amber-400/60 bg-amber-500/10 shadow-[0_0_30px_rgba(245,158,11,0.4)] backdrop-brightness-125"></div></div>
//                         </motion.div>
                        
//                         {/* Scan Line */}
//                         <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-amber-400 shadow-[0_0_20px_#f59e0b] z-20" />
//                     </div>
//                 </div>
                
//                 <h2 className="mt-8 text-3xl text-amber-500 font-black tracking-[0.3em] animate-pulse">SYSTEM ANALYZING</h2>
                
//                 {/* Loading Bar */}
//                 <div className="w-64 h-1 bg-slate-800 rounded-full mt-4 overflow-hidden">
//                     <motion.div 
//                         initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 4.5, ease: "linear" }}
//                         className="h-full bg-amber-500 shadow-[0_0_10px_#f59e0b]" 
//                     />
//                 </div>
//             </div>
//         </div>
//       );
//   }

//   // 4. MAIN DASHBOARD (Fixed Height, Scrollable Right)
//   return (
//     <div className="h-screen w-full bg-[#0b1121] text-slate-200 font-sans overflow-hidden flex flex-col">
        
//         {/* BACKGROUND LAYER */}
//         <div className="fixed inset-0 z-0">
//             <img src={REMOTE_BG_URL} alt="bg" className="w-full h-full object-cover opacity-10 filter grayscale contrast-125" />
//             <div className="absolute inset-0 bg-gradient-to-br from-[#0b1121]/95 via-[#0f172a]/90 to-[#0b1121]/95"></div>
//             <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
//         </div>

//         {/* --- HEADER (Fixed Top) --- */}
//         <header className="relative z-20 flex-none px-6 py-4 flex justify-between items-center bg-[#0f172a]/80 backdrop-blur-md border-b border-white/10 shadow-xl">
//             <div className="flex items-center gap-6">
//                 <button onClick={() => navigate(-1)} className="p-3 bg-white/5 hover:bg-amber-500/20 rounded-full border border-white/10 transition-all text-slate-300 hover:text-amber-400 group">
//                     <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
//                 </button>
//                 <div>
//                     <h1 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-3">
//                         <FaShieldAlt className="text-amber-500 drop-shadow-lg" />
//                         CrimeTrack <span className="text-amber-500">Detection</span>
//                     </h1>
//                     <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">Welcome to CrimeTrack Face Detection Dashboard</p>
//                 </div>
//             </div>
//             <div className={`px-6 py-2 rounded-full border flex items-center gap-3 shadow-lg ${linkedHistory.length > 0 ? 'bg-amber-950/40 border-amber-500/50 text-amber-400' : 'bg-green-950/40 border-green-500/50 text-green-400'}`}>
//                 <div className={`w-3 h-3 rounded-full ${linkedHistory.length > 0 ? 'bg-amber-500' : 'bg-green-500'} animate-pulse shadow-[0_0_10px_currentColor]`}></div>
//                 <span className="text-xs font-black uppercase tracking-widest">{linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES DETECTED` : 'CLEAN RECORD'}</span>
//             </div>
//         </header>

//         {/* --- MAIN CONTENT (Grid) --- */}
//         <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-full overflow-hidden">
            
//             {/* --- LEFT COLUMN (40%) --- */}
//             <div className="col-span-5 flex flex-col gap-6 h-full">
                
//                 {/* 1. PRIMARY TARGET PANEL */}
//                 <motion.div 
//                     animate={{ y: [0, -8, 0] }}
//                     transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//                     className="relative flex-1 bg-[#0f172a]/60 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl flex flex-col items-center justify-center overflow-hidden"
//                 >
//                     {/* Glowing effect */}
//                     <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
//                     <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl"></div>

//                     <h3 className="text-amber-500 font-bold text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2 border-b border-white/10 pb-2 w-full justify-center">
//                         <FaIdBadge className="text-lg" /> Primary Suspect
//                     </h3>

//                     <div className="relative mb-6">
//                         <div className="w-48 h-48 rounded-full p-1.5 bg-gradient-to-b from-amber-500 to-transparent shadow-2xl">
//                             <div className="w-full h-full rounded-full overflow-hidden bg-black border-4 border-[#0f172a] relative">
//                                 {currentCase?.suspectIdPhoto ? (
//                                     <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-110" />
//                                 ) : <FaUserSecret className="w-full h-full p-12 text-slate-700" />}
//                                 {/* Scan line */}
//                                 <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-amber-500/50 shadow-[0_0_15px_#f59e0b] opacity-50" />
//                             </div>
//                         </div>
//                         {/* Indicators */}
//                         <div className="absolute top-1/2 -left-4 w-2 h-8 bg-amber-500/50 rounded-full animate-pulse"></div>
//                         <div className="absolute top-1/2 -right-4 w-2 h-8 bg-amber-500/50 rounded-full animate-pulse"></div>
//                     </div>

//                     <h2 className="text-3xl font-black text-white uppercase tracking-wide text-center drop-shadow-md mb-1">{currentCase?.suspectName || "UNKNOWN"}</h2>
//                     <span className="text-[10px] bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-amber-400 mb-6 uppercase tracking-wider font-bold">{currentCase?.crimeType || "N/A"}</span>

//                     <div className="w-full space-y-3 px-4">
//                         <div className="grid grid-cols-2 gap-4">
//                             <MetricRow label="Gender" value={currentCase?.suspectGender} icon={FaUserSecret} />
//                             <MetricRow label="Age" value={currentCase?.suspectAge} icon={FaCalendarAlt} />
//                         </div>
//                         <MetricRow label="Police Station" value={currentCase?.selectedStation} icon={FaMapMarkerAlt} accent />
//                         <MetricRow 
//                             label="Complaint ID" 
//                             value={currentCase?._id} 
//                             icon={FaFingerprint} 
//                             copy 
//                             onCopy={() => copyToClipboard(currentCase?._id)} 
//                         />
//                     </div>
//                 </motion.div>

//                 {/* 2. LIVE DETECTION LOG PANEL */}
//                 <div className="h-48 bg-black/80 border border-slate-700 rounded-[2rem] p-5 font-mono text-[11px] shadow-inner relative overflow-hidden flex flex-col">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-amber-500/50"></div>
//                     <div className="flex items-center justify-between mb-2 text-slate-500 text-[9px] uppercase tracking-widest border-b border-slate-800 pb-2">
//                         <span>System_Terminal.exe</span>
//                         <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div><div className="w-2 h-2 rounded-full bg-amber-500"></div><div className="w-2 h-2 rounded-full bg-green-500"></div></div>
//                     </div>
//                     <div className="flex-1 overflow-y-auto space-y-1">
//                         {logs.map((log, i) => (
//                             <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-amber-500/90">
//                                 {log}
//                             </motion.div>
//                         ))}
//                         <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-2 h-4 bg-amber-500 ml-1 align-middle"></motion.div>
//                     </div>
//                 </div>

//             </div>

//             {/* --- RIGHT COLUMN (60%) - SCROLLABLE HISTORY --- */}
//             <div className="col-span-7 h-full flex flex-col bg-[#0f172a]/60 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                
//                 {/* Header */}
//                 <div className="flex-none p-6 border-b border-white/10 flex justify-between items-center bg-[#0f172a]/80">
//                     <div className="flex items-center gap-3">
//                         <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20">
//                             <FaDatabase className="text-amber-500 text-lg" />
//                         </div>
//                         <h3 className="text-lg font-black text-white uppercase tracking-[0.1em]">
//                             Criminal History <span className="text-amber-500">by Face Detection</span>
//                         </h3>
//                     </div>
//                     <motion.div 
//                         animate={{ y: [0, -5, 0], rotate: [0, 10, 0] }} 
//                         transition={{ duration: 4, repeat: Infinity }}
//                         className="text-amber-500 text-2xl opacity-80"
//                     >
//                         <FaSearch />
//                     </motion.div>
//                 </div>

//                 {/* Scrollable List */}
//                 <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
//                     {linkedHistory.length > 0 ? (
//                         linkedHistory.map((historyCase, idx) => (
//                             <motion.div 
//                                 key={historyCase._id}
//                                 initial={{ opacity: 0, y: 20 }}
//                                 animate={{ opacity: 1, y: 0 }}
//                                 transition={{ delay: idx * 0.1 }}
//                                 className="group relative bg-[#0b1121] border border-slate-700 hover:border-amber-500/50 transition-all duration-300 p-4 rounded-[1.5rem] flex flex-col md:flex-row gap-5 shadow-lg hover:shadow-amber-900/20 hover:-translate-y-1 overflow-hidden"
//                             >
//                                 {/* Photo & Index */}
//                                 <div className="w-20 h-20 shrink-0 bg-black rounded-2xl overflow-hidden border border-white/10 relative shadow-inner">
//                                     {historyCase.suspectIdPhoto ? (
//                                         <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
//                                     ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-2xl text-slate-600" /></div>}
//                                     <div className="absolute top-0 left-0 bg-amber-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-br-lg">#{idx + 1}</div>
//                                 </div>

//                                 {/* Details */}
//                                 <div className="flex-1 flex flex-col justify-between">
//                                     <div className="flex justify-between items-start">
//                                         <div>
//                                             <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                             <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-400 font-mono">
//                                                 <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-slate-600"/> {historyCase.selectedStation}</span>
//                                                 <span className="flex items-center gap-1"><FaCalendarAlt className="text-slate-600"/> {formatDate(historyCase.createdAt)}</span>
//                                                 <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700 font-bold">AGE: {historyCase.suspectAge}</span>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Footer: ID & Button */}
//                                     <div className="flex items-end justify-between mt-3 pt-2 border-t border-slate-800">
//                                         <div className="flex items-center gap-2 cursor-pointer group/id" onClick={() => copyToClipboard(historyCase._id)}>
//                                             <span className="text-[9px] font-bold text-slate-500 uppercase">CASE ID:</span>
//                                             <span className="text-xs font-mono text-white group-hover/id:text-amber-400 transition">{historyCase._id}</span>
//                                             <FaCopy className="text-slate-600 group-hover/id:text-amber-500 text-[10px]" />
//                                         </div>

//                                         <button 
//                                             onClick={() => handleViewCase(historyCase._id)}
//                                             className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white text-[10px] font-black uppercase px-5 py-2 rounded-xl shadow-lg transition-all transform hover:scale-105 active:scale-95"
//                                         >
//                                             {viewingId === historyCase._id ? <FaSpinner className="animate-spin"/> : <>VIEW <FaExternalLinkAlt /></>}
//                                         </button>
//                                     </div>
//                                 </div>
//                             </motion.div>
//                         ))
//                     ) : (
//                         <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60">
//                             <FaDatabase className="text-5xl mb-4" />
//                             <p className="text-lg font-bold uppercase tracking-widest">No Linked Records</p>
//                             <p className="text-xs font-mono mt-1">Cross-reference returned zero matches.</p>
//                         </div>
//                     )}
//                 </div>
//             </div>

//         </div>

//         <style>{`
//             .custom-scrollbar::-webkit-scrollbar { width: 5px; }
//             .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); }
//             .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
//             .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #f59e0b; }
//         `}</style>
//     </div>
//   );
// };

// export default FaceDetection;





























// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
//   FaBolt, FaEye, FaServer, FaSpinner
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
//     className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
//   >
//     {/* Glowing Corner Accents */}
//     <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-500/50 rounded-tl-2xl pointer-events-none"></div>
//     <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-500/50 rounded-br-2xl pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// // --- METRIC ROW (Updated Colors & Size) ---
// const MetricRow = ({ label, value, icon: Icon, accent = false, copy = false, onCopy }) => (
//   <div className={`flex flex-col py-3 border-b border-white/10 last:border-0 ${copy ? 'cursor-pointer hover:bg-white/5 p-2 rounded-xl transition group' : ''}`}
//     onClick={copy ? onCopy : undefined}
//   >
//     {/* CHANGED COLOR: Blue hatakar Zinc/Grey kiya hai */}
//     <span className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1 flex items-center gap-2">
//       {Icon && <Icon className="text-amber-500"/>} {label} 
//       {copy && <FaCopy className="text-zinc-500 group-hover:text-white transition" />}
//     </span>
//     <span className={`text-base md:text-lg font-bold font-mono break-all ${accent ? 'text-cyan-300 drop-shadow-md' : 'text-white'}`}>
//         {value || "N/A"}
//     </span>
//   </div>
// );

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null); 

//   const lensControls = useAnimation();
//   const timerRef = useRef(null); 

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       if (!dateString) return "N/A";
//       try {
//           return new Date(dateString).toLocaleDateString('en-GB', {
//               day: '2-digit', month: 'short', year: 'numeric'
//           }).toUpperCase();
//       } catch (e) { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text, label = "CASE ID") => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success(`${label} COPIED`, {
//           style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '8px', fontWeight: 'bold' },
//           icon: '📋',
//       });
//   };

//   const handleViewCase = (caseId) => {
//       setViewingId(caseId);
//       if (timerRef.current) clearTimeout(timerRef.current);
//       timerRef.current = setTimeout(() => {
//           navigate(`/case-review/${caseId}`);
//       }, 1500);
//   };

//   // --- 1. CORE LOGIC ---
//   useEffect(() => {
//     if (!id || id === "menu_access") {
//         setLoading(false);
//         setScanning(false);
//         return;
//     }

//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
            
//             if (foundCase) {
//                 setCurrentCase(foundCase);
//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false;
//                     const isLinkedForward = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//                     const isLinkedBackward = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
//                     return isLinkedForward || isLinkedBackward;
//                 });
//                 setLinkedHistory(history);
//             }
//         }
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();

//     return () => {
//         if (timerRef.current) clearTimeout(timerRef.current);
//     };
//   }, [id]);

//   // --- 2. LIVE LOGS SIMULATION ---
//   useEffect(() => {
//       let interval;
//       if (!scanning && currentCase) {
//           const officer = userInfo.name || "OFFICER";
//           const matchStatus = linkedHistory.length > 0 ? "CRITICAL MATCH DETECTED" : "NO RECORDS FOUND";
          
//           const sequence = [
//               `> SYSTEM INITIALIZED...`,
//               `> OFFICER: ${officer.toUpperCase()}`,
//               `> TARGET: ${currentCase.suspectName.toUpperCase()}`,
//               `> CONNECTING TO NCRB SERVER...`,
//               `> SCANNING NATIONAL DATABASE...`,
//               `> CROSS-REFERENCING BIOMETRICS...`,
//               `> RESULT: ${matchStatus}`,
//               `> LIVE MONITORING ACTIVE...`
//           ];
          
//           let i = 0;
//           setLogs([]); 
          
//           interval = setInterval(() => {
//               if(i < sequence.length) {
//                   setLogs(prev => [...prev, sequence[i]]);
//                   i++;
//               } else {
//                   clearInterval(interval);
//               }
//           }, 600); 
//       }
//       return () => clearInterval(interval);
//   }, [scanning, currentCase]); 

//   // --- 3. ANIMATION TIMERS ---
//   useEffect(() => {
//     if (loading || !id || id === "menu_access") return;
//     const timer = setTimeout(() => setScanning(false), 4500);
//     return () => clearTimeout(timer);
//   }, [loading, id]);

//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- RENDER: SCANNING ANIMATION ---
//   if (scanning) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
//             {/* Background visible during scan */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-50 blur-[3px]" />
//                 <div className="absolute inset-0 bg-black/60"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center">
//                 <div className="relative w-[400px] h-[400px] flex items-center justify-center">
//                     <div className="absolute inset-0 rounded-full border border-cyan-500/30"></div>
//                     <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
//                     <div className="absolute inset-4 rounded-full border-b-4 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
//                     <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-cyan-500 shadow-[0_0_80px_rgba(6,182,212,0.5)] bg-black">
//                         {currentCase?.suspectIdPhoto ? (
//                             <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
//                         ) : <FaUserSecret className="w-full h-full p-12 text-slate-700" />}
                        
//                         <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                             style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                              {currentCase?.suspectIdPhoto && <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />}
//                              <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
//                         </motion.div>
                        
//                         <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-2 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
//                     </div>
//                 </div>
//                 <h2 className="mt-10 text-4xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg uppercase">Scanning Subject</h2>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: MAIN DASHBOARD ---
//   return (
//     <div className="h-screen w-full bg-black text-slate-200 font-sans overflow-hidden flex flex-col relative">
        
//         {/* BACKGROUND IMAGE FIX: Opacity increased, Blur added, Gradient removed */}
//         <div className="fixed inset-0 z-0">
//             <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-60 blur-[3px]" />
//             <div className="absolute inset-0 bg-black/60"></div>
//         </div>

//         {/* --- HEADER (Increased Height) --- */}
//         <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/90 backdrop-blur-xl border-b border-cyan-500/30 shadow-2xl">
//             {/* Left: Logo & Back */}
//             <div className="flex items-center gap-8">
//                 <button onClick={() => navigate(-1)} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
//                     <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
//                 </button>
//                 <div className="flex items-center gap-5 border-l-2 border-cyan-500/30 pl-8 h-16">
//                     <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
//                     <div className="flex flex-col justify-center">
//                         <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                             CrimeTrack <span className="text-cyan-400">Face Detection</span>
//                         </h1>
//                         <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Surveillance System</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Center: Blinking Siren */}
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
//                 <div className="relative w-8 h-8">
//                     <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
//                     <div className="relative w-8 h-8 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_20px_#ef4444]"></div>
//                 </div>
//                 <span className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Live Feed</span>
//             </div>

//             {/* Right: Police Logo & Status */}
//             <div className="flex items-center gap-8">
//                 <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${linkedHistory.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
//                     <div className={`w-3 h-3 rounded-full ${linkedHistory.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
//                     <span className="text-sm font-black uppercase tracking-widest">{linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES FOUND` : 'SYSTEM ACTIVE'}</span>
//                 </div>
//                 <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
//             </div>
//         </header>

//         {/* --- MAIN LAYOUT (Full Fit) --- */}
//         <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
            
//             {/* --- LEFT COLUMN (Fixed) --- */}
//             <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                
//                 {/* 1. PRIMARY SUSPECT PANEL (Upper Half - 60% height) */}
//                 <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
//                     <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
//                         <FaIdBadge className="text-xl" /> Primary Suspect
//                     </h3>

//                     <div className="relative mb-4 flex-shrink-0">
//                         <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_40px_rgba(6,182,212,0.4)]">
//                             <div className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-400 relative">
//                                 {currentCase?.suspectIdPhoto ? (
//                                     <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-125" />
//                                 ) : <FaUserSecret className="w-full h-full p-10 text-slate-700" />}
//                                 <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400/80 shadow-[0_0_15px_#22d3ee]" />
//                             </div>
//                         </div>
//                     </div>

//                     <h2 className="text-3xl font-black text-white uppercase tracking-wide text-center drop-shadow-md">{currentCase?.suspectName || "UNKNOWN"}</h2>
//                     <span className="text-xs bg-red-500/10 border border-red-500/40 px-4 py-1 rounded-full text-red-400 mb-4 uppercase tracking-wider font-bold mt-2 shadow-lg">{currentCase?.crimeType || "N/A"}</span>

//                     <div className="w-full space-y-2 px-2 overflow-y-auto custom-scrollbar flex-1">
//                         <div className="grid grid-cols-2 gap-4">
//                             <MetricRow label="Gender" value={currentCase?.suspectGender} icon={FaUserSecret} />
//                             <MetricRow label="Age" value={currentCase?.suspectAge} icon={FaCalendarAlt} />
//                         </div>
//                         <MetricRow label="Police Station" value={currentCase?.selectedStation} icon={FaMapMarkerAlt} accent />
//                         <MetricRow 
//                             label="Complaint ID" 
//                             value={currentCase?._id} 
//                             icon={FaFingerprint} 
//                             copy 
//                             onCopy={() => copyToClipboard(currentCase?._id)} 
//                         />
//                     </div>
//                 </GlassPanel>

//                 {/* 2. LIVE LOGS PANEL (Lower Half - 40% height) */}
//                 <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
//                     <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
//                         <span>Terminal_Output.exe</span>
//                         <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
//                     </div>
//                     <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                         {logs.map((log, i) => (
//                             <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
//                                 {log}
//                             </motion.div>
//                         ))}
//                         <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>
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
//                                     Criminal History <span className="text-cyan-400 font-light">Logs</span>
//                                 </h3>
//                                 <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">Global Database Cross-Reference</p>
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
//                         {linkedHistory.length > 0 ? (
//                             linkedHistory.map((historyCase, idx) => (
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
//                                         <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">#{idx + 1}</div>
//                                     </div>

//                                     {/* Details */}
//                                     <div className="flex-1 flex flex-col justify-between">
//                                         <div className="flex justify-between items-start">
//                                             <div>
//                                                 <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                                 <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                     <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
//                                                     <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
//                                                     <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaCalendarAlt className="text-cyan-600"/> {formatDate(historyCase.createdAt)}</span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
//                                             <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
//                                                 {/* Label Changed to Zinc/Grey */}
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
//                                                 {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW FULL REPORT <FaExternalLinkAlt className="text-sm" /></>}
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))
//                         ) : (
//                             <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                 <FaDatabase className="text-8xl mb-6 text-cyan-900" />
//                                 <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">No Linked Records</p>
//                                 <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">Cross-reference returned zero matches.</p>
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

// export default FaceDetection;













// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
//   FaBolt, FaEye, FaServer, FaSpinner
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
//     className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
//   >
//     {/* Glowing Corner Accents */}
//     <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-500/50 rounded-tl-2xl pointer-events-none"></div>
//     <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-500/50 rounded-br-2xl pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// // --- METRIC ROW ---
// const MetricRow = ({ label, value, icon: Icon, accent = false, copy = false, onCopy }) => (
//   <div className={`flex flex-col py-3 border-b border-white/10 last:border-0 ${copy ? 'cursor-pointer hover:bg-white/5 p-2 rounded-xl transition group' : ''}`}
//     onClick={copy ? onCopy : undefined}
//   >
//     <span className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1 flex items-center gap-2">
//       {Icon && <Icon className="text-amber-500"/>} {label} 
//       {copy && <FaCopy className="text-zinc-500 group-hover:text-white transition" />}
//     </span>
//     <span className={`text-base md:text-lg font-bold font-mono break-all ${accent ? 'text-cyan-300 drop-shadow-md' : 'text-white'}`}>
//         {value || "N/A"}
//     </span>
//   </div>
// );

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null); 

//   const lensControls = useAnimation();
//   const timerRef = useRef(null); 

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       if (!dateString) return "N/A";
//       try {
//           return new Date(dateString).toLocaleDateString('en-GB', {
//               day: '2-digit', month: 'short', year: 'numeric'
//           }).toUpperCase();
//       } catch (e) { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text, label = "CASE ID") => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success(`${label} COPIED`, {
//           style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '8px', fontWeight: 'bold' },
//           icon: '📋',
//       });
//   };

//   // ✅ BUG FIX 1: ROLE BASED BACK NAVIGATION
//   const handleBack = () => {
//       if (userInfo.role === 'senior') {
//           navigate('/senior');
//       } else {
//           navigate('/police'); // Default for police/admin
//       }
//   };

//   // ✅ BUG FIX 2: ROLE BASED VIEW REPORT NAVIGATION
//   const handleViewCase = (caseId) => {
//       setViewingId(caseId);
//       if (timerRef.current) clearTimeout(timerRef.current);
      
//       timerRef.current = setTimeout(() => {
//           if (userInfo.role === 'senior') {
//               // Senior Route
//               navigate(`/senior/case-file/${caseId}`);
//           } else {
//               // Police Route
//               navigate(`/case-review/${caseId}`);
//           }
//       }, 1500);
//   };

//   // --- 1. CORE LOGIC ---
//   useEffect(() => {
//     if (!id || id === "menu_access") {
//         setLoading(false);
//         setScanning(false);
//         return;
//     }

//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
            
//             if (foundCase) {
//                 setCurrentCase(foundCase);
//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false;
//                     const isLinkedForward = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//                     const isLinkedBackward = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
//                     return isLinkedForward || isLinkedBackward;
//                 });
//                 setLinkedHistory(history);
//             }
//         }
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();

//     return () => {
//         if (timerRef.current) clearTimeout(timerRef.current);
//     };
//   }, [id]);

//   // --- 2. LIVE LOGS SIMULATION ---
//   useEffect(() => {
//       let interval;
//       if (!scanning && currentCase) {
//           const officer = userInfo.name || "OFFICER";
//           const matchStatus = linkedHistory.length > 0 ? "CRITICAL MATCH DETECTED" : "NO RECORDS FOUND";
          
//           const sequence = [
//               `> SYSTEM INITIALIZED...`,
//               `> OFFICER: ${officer.toUpperCase()}`,
//               `> TARGET: ${currentCase.suspectName.toUpperCase()}`,
//               `> CONNECTING TO NCRB SERVER...`,
//               `> SCANNING NATIONAL DATABASE...`,
//               `> CROSS-REFERENCING BIOMETRICS...`,
//               `> RESULT: ${matchStatus}`,
//               `> LIVE MONITORING ACTIVE...`
//           ];
          
//           let i = 0;
//           setLogs([]); 
          
//           interval = setInterval(() => {
//               if(i < sequence.length) {
//                   setLogs(prev => [...prev, sequence[i]]);
//                   i++;
//               } else {
//                   clearInterval(interval);
//               }
//           }, 600); 
//       }
//       return () => clearInterval(interval);
//   }, [scanning, currentCase]); 

//   // --- 3. ANIMATION TIMERS ---
//   useEffect(() => {
//     if (loading || !id || id === "menu_access") return;
//     const timer = setTimeout(() => setScanning(false), 4500);
//     return () => clearTimeout(timer);
//   }, [loading, id]);

//   useEffect(() => {
//     if (scanning) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls]);

//   // --- RENDER: SCANNING ANIMATION ---
//   if (scanning) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
//             {/* Background visible during scan */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-50 blur-[3px]" />
//                 <div className="absolute inset-0 bg-black/60"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center">
//                 <div className="relative w-[400px] h-[400px] flex items-center justify-center">
//                     <div className="absolute inset-0 rounded-full border border-cyan-500/30"></div>
//                     <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
//                     <div className="absolute inset-4 rounded-full border-b-4 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
//                     <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-cyan-500 shadow-[0_0_80px_rgba(6,182,212,0.5)] bg-black">
//                         {currentCase?.suspectIdPhoto ? (
//                             <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
//                         ) : <FaUserSecret className="w-full h-full p-12 text-slate-700" />}
                        
//                         <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                             style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                              {currentCase?.suspectIdPhoto && <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />}
//                              <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
//                         </motion.div>
                        
//                         <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-2 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
//                     </div>
//                 </div>
//                 <h2 className="mt-10 text-4xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg uppercase">Scanning Subject</h2>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: MAIN DASHBOARD ---
//   return (
//     <div className="h-screen w-full bg-black text-slate-200 font-sans overflow-hidden flex flex-col relative">
        
//         {/* BACKGROUND IMAGE */}
//         <div className="fixed inset-0 z-0">
//             <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-60 blur-[3px]" />
//             <div className="absolute inset-0 bg-black/60"></div>
//         </div>

//         {/* --- HEADER (Increased Height) --- */}
//         <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/90 backdrop-blur-xl border-b border-cyan-500/30 shadow-2xl">
//             {/* Left: Logo & Back */}
//             <div className="flex items-center gap-8">
//                 <button onClick={handleBack} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
//                     <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
//                 </button>
//                 <div className="flex items-center gap-5 border-l-2 border-cyan-500/30 pl-8 h-16">
//                     <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
//                     <div className="flex flex-col justify-center">
//                         <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                             CrimeTrack <span className="text-cyan-400">Face Detection</span>
//                         </h1>
//                         <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Surveillance System</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Center: Blinking Siren */}
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
//                 <div className="relative w-8 h-8">
//                     <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
//                     <div className="relative w-8 h-8 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_20px_#ef4444]"></div>
//                 </div>
//                 <span className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Live Feed</span>
//             </div>

//             {/* Right: Police Logo & Status */}
//             <div className="flex items-center gap-8">
//                 <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${linkedHistory.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
//                     <div className={`w-3 h-3 rounded-full ${linkedHistory.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
//                     <span className="text-sm font-black uppercase tracking-widest">{linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES FOUND` : 'SYSTEM ACTIVE'}</span>
//                 </div>
//                 <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
//             </div>
//         </header>

//         {/* --- MAIN LAYOUT (Full Fit) --- */}
//         <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
            
//             {/* --- LEFT COLUMN (Fixed) --- */}
//             <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                
//                 {/* 1. PRIMARY SUSPECT PANEL (Upper Half - 60% height) */}
//                 <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
//                     <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
//                         <FaIdBadge className="text-xl" /> Primary Suspect
//                     </h3>

//                     <div className="relative mb-4 flex-shrink-0">
//                         <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_40px_rgba(6,182,212,0.4)]">
//                             <div className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-400 relative">
//                                 {currentCase?.suspectIdPhoto ? (
//                                     <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-125" />
//                                 ) : <FaUserSecret className="w-full h-full p-10 text-slate-700" />}
//                                 <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400/80 shadow-[0_0_15px_#22d3ee]" />
//                             </div>
//                         </div>
//                     </div>

//                     <h2 className="text-3xl font-black text-white uppercase tracking-wide text-center drop-shadow-md">{currentCase?.suspectName || "UNKNOWN"}</h2>
//                     <span className="text-xs bg-red-500/10 border border-red-500/40 px-4 py-1 rounded-full text-red-400 mb-4 uppercase tracking-wider font-bold mt-2 shadow-lg">{currentCase?.crimeType || "N/A"}</span>

//                     <div className="w-full space-y-2 px-2 overflow-y-auto custom-scrollbar flex-1">
//                         <div className="grid grid-cols-2 gap-4">
//                             <MetricRow label="Gender" value={currentCase?.suspectGender} icon={FaUserSecret} />
//                             <MetricRow label="Age" value={currentCase?.suspectAge} icon={FaCalendarAlt} />
//                         </div>
//                         <MetricRow label="Police Station" value={currentCase?.selectedStation} icon={FaMapMarkerAlt} accent />
//                         <MetricRow 
//                             label="Complaint ID" 
//                             value={currentCase?._id} 
//                             icon={FaFingerprint} 
//                             copy 
//                             onCopy={() => copyToClipboard(currentCase?._id)} 
//                         />
//                     </div>
//                 </GlassPanel>

//                 {/* 2. LIVE LOGS PANEL (Lower Half - 40% height) */}
//                 <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                     <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
//                     <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
//                         <span>Terminal_Output.exe</span>
//                         <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
//                     </div>
//                     <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                         {logs.map((log, i) => (
//                             <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
//                                 {log}
//                             </motion.div>
//                         ))}
//                         <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>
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
//                                     Criminal History <span className="text-cyan-400 font-light">Logs</span>
//                                 </h3>
//                                 <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">Global Database Cross-Reference</p>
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
//                         {linkedHistory.length > 0 ? (
//                             linkedHistory.map((historyCase, idx) => (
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
//                                         <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">#{idx + 1}</div>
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
//                                                 {/* Label Changed to Zinc/Grey */}
//                                                 <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
//                                                     CASE ID <FaCopy className="text-zinc-500 group-hover:text-cyan-400 transition"/>
//                                                 </span>
//                                                 <div className="flex items-center gap-3 cursor-pointer group/id bg-[#0a192f] px-4 py-2 rounded-xl border border-cyan-900/40 hover:border-cyan-500/50 transition shadow-inner">
//                                                     <span className="text-sm font-mono text-cyan-100 font-bold truncate">{historyCase._id}</span>
//                                                 </div>
//                                             </div>

//                                             {/* ✅ UPDATED BUTTON LOGIC */}
//                                             <button 
//                                                 onClick={() => handleViewCase(historyCase._id)}
//                                                 className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-black uppercase px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:scale-105 active:scale-95"
//                                             >
//                                                 {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW FULL REPORT <FaExternalLinkAlt className="text-sm" /></>}
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))
//                         ) : (
//                             <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                 <FaDatabase className="text-8xl mb-6 text-cyan-900" />
//                                 <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">No Linked Records</p>
//                                 <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">Cross-reference returned zero matches.</p>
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

// export default FaceDetection;










// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
//   FaBolt, FaEye, FaServer, FaSpinner, FaExclamationTriangle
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
//     className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
//   >
//     {/* Glowing Corner Accents */}
//     <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-500/50 rounded-tl-2xl pointer-events-none"></div>
//     <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-500/50 rounded-br-2xl pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// // --- METRIC ROW ---
// const MetricRow = ({ label, value, icon: Icon, accent = false, copy = false, onCopy }) => (
//   <div className={`flex flex-col py-3 border-b border-white/10 last:border-0 ${copy ? 'cursor-pointer hover:bg-white/5 p-2 rounded-xl transition group' : ''}`}
//     onClick={copy ? onCopy : undefined}
//   >
//     <span className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1 flex items-center gap-2">
//       {Icon && <Icon className="text-amber-500"/>} {label} 
//       {copy && <FaCopy className="text-zinc-500 group-hover:text-white transition" />}
//     </span>
//     <span className={`text-base md:text-lg font-bold font-mono break-all ${accent ? 'text-cyan-300 drop-shadow-md' : 'text-white'}`}>
//         {value || "N/A"}
//     </span>
//   </div>
// );

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null); 
  
//   // ✅ NEW STATE: To handle missing photo
//   const [noPhotoError, setNoPhotoError] = useState(false);

//   const lensControls = useAnimation();
//   const timerRef = useRef(null); 

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       if (!dateString) return "N/A";
//       try {
//           return new Date(dateString).toLocaleDateString('en-GB', {
//               day: '2-digit', month: 'short', year: 'numeric'
//           }).toUpperCase();
//       } catch (e) { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text, label = "CASE ID") => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success(`${label} COPIED`, {
//           style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '8px', fontWeight: 'bold' },
//           icon: '📋',
//       });
//   };

//   // ✅ ROLE BASED BACK NAVIGATION
//   const handleBack = () => {
//       if (userInfo.role === 'senior') {
//           navigate('/senior');
//       } else {
//           navigate('/police'); // Default for police/admin
//       }
//   };

//   // ✅ ROLE BASED VIEW REPORT NAVIGATION
//   const handleViewCase = (caseId) => {
//       setViewingId(caseId);
//       if (timerRef.current) clearTimeout(timerRef.current);
      
//       timerRef.current = setTimeout(() => {
//           if (userInfo.role === 'senior') {
//               // Senior Route
//               navigate(`/senior/case-file/${caseId}`);
//           } else {
//               // Police Route
//               navigate(`/case-review/${caseId}`);
//           }
//       }, 1500);
//   };

//   // --- 1. CORE LOGIC ---
//   useEffect(() => {
//     if (!id || id === "menu_access") {
//         setLoading(false);
//         setScanning(false);
//         return;
//     }

//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
            
//             if (foundCase) {
//                 setCurrentCase(foundCase);
                
//                 // ✅ NEW LOGIC: Check if photo exists before proceeding
//                 if (!foundCase.suspectIdPhoto || foundCase.suspectIdPhoto.trim() === "") {
//                     setNoPhotoError(true);
//                     setScanning(false);
//                     setLoading(false);
//                     return; // Stop execution here
//                 }

//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false;
//                     const isLinkedForward = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//                     const isLinkedBackward = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
//                     return isLinkedForward || isLinkedBackward;
//                 });
//                 setLinkedHistory(history);
//             }
//         }
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();

//     return () => {
//         if (timerRef.current) clearTimeout(timerRef.current);
//     };
//   }, [id]);

//   // --- 2. LIVE LOGS SIMULATION ---
//   useEffect(() => {
//       let interval;
//       if (!scanning && currentCase && !noPhotoError) {
//           const officer = userInfo.name || "OFFICER";
//           const matchStatus = linkedHistory.length > 0 ? "CRITICAL MATCH DETECTED" : "NO RECORDS FOUND";
          
//           const sequence = [
//               `> SYSTEM INITIALIZED...`,
//               `> OFFICER: ${officer.toUpperCase()}`,
//               `> TARGET: ${currentCase.suspectName.toUpperCase()}`,
//               `> CONNECTING TO NCRB SERVER...`,
//               `> SCANNING NATIONAL DATABASE...`,
//               `> CROSS-REFERENCING BIOMETRICS...`,
//               `> RESULT: ${matchStatus}`,
//               `> LIVE MONITORING ACTIVE...`
//           ];
          
//           let i = 0;
//           setLogs([]); 
          
//           interval = setInterval(() => {
//               if(i < sequence.length) {
//                   setLogs(prev => [...prev, sequence[i]]);
//                   i++;
//               } else {
//                   clearInterval(interval);
//               }
//           }, 600); 
//       }
//       return () => clearInterval(interval);
//   }, [scanning, currentCase, noPhotoError]); 

//   // --- 3. ANIMATION TIMERS ---
//   useEffect(() => {
//     if (loading || !id || id === "menu_access" || noPhotoError) return;
//     const timer = setTimeout(() => setScanning(false), 4500);
//     return () => clearTimeout(timer);
//   }, [loading, id, noPhotoError]);

//   useEffect(() => {
//     if (scanning && !noPhotoError) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls, noPhotoError]);

//   // ✅ RENDER: NO PHOTO ERROR SCREEN (NEW)
//   if (noPhotoError) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono p-4">
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-20 filter grayscale contrast-125" />
//                 <div className="absolute inset-0 bg-[#0a192f]/90"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center max-w-2xl text-center">
//                 <div className="relative">
//                     <div className="absolute inset-0 bg-red-500/20 blur-2xl rounded-full"></div>
//                     <FaExclamationTriangle className="text-7xl text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse relative z-10" />
//                 </div>
                
//                 <h2 className="text-3xl md:text-4xl text-white font-black tracking-widest mb-6 uppercase drop-shadow-lg">
//                     System <span className="text-red-500">Alert</span>
//                 </h2>
                
//                 <GlassPanel className="p-8 mb-8 border-red-500/40 bg-[#050b14]/90 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
//                     <p className="text-slate-200 text-lg md:text-xl mb-4 font-bold leading-relaxed">
//                         Is complaint main suspect face photo upload nahi kiya gaya hai. <br/>
//                         <span className="text-red-400">Sorry, main history check nahi kar sakta.</span>
//                     </p>
                    
//                     <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent my-6"></div>
                    
//                     <div className="bg-cyan-950/30 border border-cyan-500/30 p-4 rounded-xl">
//                         <p className="text-cyan-200/90 text-sm leading-relaxed font-mono">
//                             To check history of criminals by face: <br/>
//                             Dashboard main ja ke <span className="text-cyan-400 font-bold bg-cyan-900/50 px-2 py-0.5 rounded">Face Search</span> section main jaao aur Suspect ki photo manually upload karke check karo. <br/><br/>
//                             <span className="text-white font-bold tracking-widest">THANK YOU</span>
//                         </p>
//                     </div>
//                 </GlassPanel>

//                 <button onClick={handleBack} className="flex items-center gap-3 bg-cyan-900/60 hover:bg-cyan-700/80 border border-cyan-500/50 text-white font-bold uppercase tracking-widest px-8 py-4 rounded-2xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] group hover:scale-105">
//                     <FaArrowLeft className="text-cyan-400 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
//                 </button>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: SCANNING ANIMATION ---
//   if (scanning) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
//             {/* Background visible during scan */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-50 blur-[3px]" />
//                 <div className="absolute inset-0 bg-black/60"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center">
//                 <div className="relative w-[400px] h-[400px] flex items-center justify-center">
//                     <div className="absolute inset-0 rounded-full border border-cyan-500/30"></div>
//                     <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
//                     <div className="absolute inset-4 rounded-full border-b-4 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
//                     <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-cyan-500 shadow-[0_0_80px_rgba(6,182,212,0.5)] bg-black">
//                         {currentCase?.suspectIdPhoto ? (
//                             <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
//                         ) : <FaUserSecret className="w-full h-full p-12 text-slate-700" />}
                        
//                         <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                             style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                              {currentCase?.suspectIdPhoto && <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />}
//                              <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
//                         </motion.div>
                        
//                         <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-2 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
//                     </div>
//                 </div>
//                 <h2 className="mt-10 text-4xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg uppercase">Scanning Subject</h2>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: MAIN DASHBOARD ---
//   return (
//     // Applied "p-[2px]" to outer container to give that 1px Margin look around the screen
//     <div className="h-screen w-full bg-black p-[2px] overflow-hidden">
//         <div className="h-full w-full bg-[#050b14] text-slate-200 font-sans relative overflow-hidden flex flex-col rounded-[20px] border border-cyan-900/30">
            
//             {/* Background Layer (Fixed & Visible) */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-40 filter contrast-125 saturate-50" />
//                 <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/90 via-[#0a192f]/85 to-[#050b14]/95"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
//             </div>

//             {/* --- HEADER --- */}
//             <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/80 backdrop-blur-md border-b border-cyan-500/20 shadow-2xl">
//                 {/* Left: Logo & Back */}
//                 <div className="flex items-center gap-8">
//                     <button onClick={handleBack} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
//                         <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
//                     </button>
//                     <div className="flex items-center gap-4 border-l-2 border-cyan-500/30 pl-8 h-16">
//                         <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
//                         <div className="flex flex-col justify-center">
//                             <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                                 CrimeTrack <span className="text-cyan-400">Face Detection</span>
//                             </h1>
//                             <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Surveillance System</span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Center: Blinking Siren */}
//                 <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
//                     <div className="relative w-8 h-8">
//                         <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
//                         <div className="relative w-8 h-8 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_20px_#ef4444]"></div>
//                     </div>
//                     <span className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Live Feed</span>
//                 </div>

//                 {/* Right: Police Logo & Status */}
//                 <div className="flex items-center gap-8">
//                     <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${linkedHistory.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
//                         <div className={`w-3 h-3 rounded-full ${linkedHistory.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
//                         <span className="text-sm font-black uppercase tracking-widest">{linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES FOUND` : 'SYSTEM ACTIVE'}</span>
//                     </div>
//                     <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
//                 </div>
//             </header>

//             {/* --- MAIN LAYOUT (Full Fit) --- */}
//             <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
                
//                 {/* --- LEFT COLUMN (Fixed Non-Scrollable) --- */}
//                 <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                    
//                     {/* 1. PRIMARY SUSPECT PANEL (Upper Half - 60% height) */}
//                     <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
//                         <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
//                             <FaIdBadge className="text-xl" /> Primary Suspect
//                         </h3>

//                         <div className="relative mb-4 flex-shrink-0">
//                             <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_40px_rgba(6,182,212,0.4)]">
//                                 <div className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-400 relative">
//                                     {currentCase?.suspectIdPhoto ? (
//                                         <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-125" />
//                                     ) : <FaUserSecret className="w-full h-full p-10 text-slate-700" />}
//                                     <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400/80 shadow-[0_0_15px_#22d3ee]" />
//                                 </div>
//                             </div>
//                         </div>

//                         <h2 className="text-3xl font-black text-white uppercase tracking-wide text-center drop-shadow-md">{currentCase?.suspectName || "UNKNOWN"}</h2>
//                         <span className="text-xs bg-red-500/10 border border-red-500/40 px-4 py-1 rounded-full text-red-400 mb-4 uppercase tracking-wider font-bold mt-2 shadow-lg">{currentCase?.crimeType || "N/A"}</span>

//                         <div className="w-full space-y-2 px-2 overflow-y-auto custom-scrollbar flex-1">
//                             <div className="grid grid-cols-2 gap-4">
//                                 <MetricRow label="Gender" value={currentCase?.suspectGender} icon={FaUserSecret} />
//                                 <MetricRow label="Age" value={currentCase?.suspectAge} icon={FaCalendarAlt} />
//                             </div>
//                             <MetricRow label="Police Station" value={currentCase?.selectedStation} icon={FaMapMarkerAlt} accent />
//                             <MetricRow 
//                                 label="Complaint ID" 
//                                 value={currentCase?._id} 
//                                 icon={FaFingerprint} 
//                                 copy 
//                                 onCopy={() => copyToClipboard(currentCase?._id)} 
//                             />
//                         </div>
//                     </GlassPanel>

//                     {/* 2. LIVE LOGS PANEL (Lower Half - 40% height) */}
//                     <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                         <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
//                         <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
//                             <span>Terminal_Output.exe</span>
//                             <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
//                         </div>
//                         <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                             {logs.map((log, i) => (
//                                 <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
//                                     {log}
//                                 </motion.div>
//                             ))}
//                             <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- RIGHT COLUMN: HISTORY (Scrollable) --- */}
//                 <div className="col-span-8 h-full flex flex-col min-h-0">
//                     <GlassPanel className="h-full flex flex-col border-l-4 border-l-cyan-500 shadow-2xl">
//                         {/* Panel Header */}
//                         <div className="flex-none p-8 border-b border-cyan-500/20 flex justify-between items-center bg-[#0a192f]/60">
//                             <div className="flex items-center gap-5">
//                                 <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
//                                     <FaDatabase className="text-cyan-400 text-2xl" />
//                                 </div>
//                                 <div>
//                                     <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
//                                         Criminal History <span className="text-cyan-400 font-light">Logs</span>
//                                     </h3>
//                                     <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">Global Database Cross-Reference</p>
//                                 </div>
//                             </div>
//                             <motion.div 
//                                 animate={{ rotate: [0, 360] }} 
//                                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//                                 className="text-cyan-500/30 text-5xl"
//                             >
//                                 <FaGlobeAmericas />
//                             </motion.div>
//                         </div>

//                         {/* Scrollable Content */}
//                         <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
//                             {linkedHistory.length > 0 ? (
//                                 linkedHistory.map((historyCase, idx) => (
//                                     <motion.div 
//                                         key={historyCase._id}
//                                         initial={{ opacity: 0, x: 20 }}
//                                         animate={{ opacity: 1, x: 0 }}
//                                         transition={{ delay: idx * 0.1 }}
//                                         className="group relative bg-[#050b14]/90 border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-1 overflow-hidden"
//                                     >
//                                         {/* Left Border Accent */}
//                                         <div className="absolute left-0 top-0 bottom-0 w-2 bg-cyan-800 group-hover:bg-cyan-400 transition-colors"></div>

//                                         {/* Photo & Index */}
//                                         <div className="w-28 h-28 shrink-0 bg-black rounded-3xl overflow-hidden border-2 border-cyan-900/60 relative shadow-inner group-hover:border-cyan-500/50 transition-colors">
//                                             {historyCase.suspectIdPhoto ? (
//                                                 <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
//                                             ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-4xl text-cyan-800" /></div>}
//                                             <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">#{idx + 1}</div>
//                                         </div>

//                                         {/* Details */}
//                                         <div className="flex-1 flex flex-col justify-between">
//                                             <div className="flex justify-between items-start">
//                                                 <div>
//                                                     <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                                     <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                         <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
//                                                         <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
//                                                         <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaCalendarAlt className="text-cyan-600"/> {formatDate(historyCase.createdAt)}</span>
//                                                     </div>
//                                                 </div>
//                                             </div>

//                                             <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
//                                                 <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
//                                                     <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
//                                                         CASE ID <FaCopy className="text-zinc-500 group-hover:text-cyan-400 transition"/>
//                                                     </span>
//                                                     <div className="flex items-center gap-3 cursor-pointer group/id bg-[#0a192f] px-4 py-2 rounded-xl border border-cyan-900/40 hover:border-cyan-500/50 transition shadow-inner">
//                                                         <span className="text-sm font-mono text-cyan-100 font-bold truncate">{historyCase._id}</span>
//                                                     </div>
//                                                 </div>

//                                                 <button 
//                                                     onClick={() => handleViewCase(historyCase._id)}
//                                                     className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-black uppercase px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:scale-105 active:scale-95"
//                                                 >
//                                                     {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW FULL REPORT <FaExternalLinkAlt className="text-sm" /></>}
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     </motion.div>
//                                 ))
//                             ) : (
//                                 <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                     <FaDatabase className="text-8xl mb-6 text-cyan-900" />
//                                     <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">No Linked Records</p>
//                                     <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">Cross-reference returned zero matches.</p>
//                                 </div>
//                             )}
//                         </div>
//                     </GlassPanel>
//                 </div>

//             </div>

//             <style>{`
//                 .custom-scrollbar::-webkit-scrollbar { width: 8px; }
//                 .custom-scrollbar::-webkit-scrollbar-track { background: rgba(6,182,212,0.05); }
//                 .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
//                 .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #06b6d4; }
//             `}</style>
//         </div>
//     </div>
//   );
// };

// export default FaceDetection;

















// import React, { useState, useEffect, useRef } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaUserSecret, FaArrowLeft, FaSearch, 
//   FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
//   FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
//   FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
//   FaBolt, FaEye, FaServer, FaSpinner, FaExclamationTriangle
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
//     className={`relative backdrop-blur-xl bg-[#0a192f]/60 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,0,0,0.6)] rounded-[2rem] overflow-hidden ${className}`}
//   >
//     {/* Glowing Corner Accents */}
//     <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-500/50 rounded-tl-2xl pointer-events-none"></div>
//     <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-500/50 rounded-br-2xl pointer-events-none"></div>
//     {children}
//   </motion.div>
// );

// // --- METRIC ROW ---
// const MetricRow = ({ label, value, icon: Icon, accent = false, copy = false, onCopy }) => (
//   <div className={`flex flex-col py-3 border-b border-white/10 last:border-0 ${copy ? 'cursor-pointer hover:bg-white/5 p-2 rounded-xl transition group' : ''}`}
//     onClick={copy ? onCopy : undefined}
//   >
//     <span className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1 flex items-center gap-2">
//       {Icon && <Icon className="text-amber-500"/>} {label} 
//       {copy && <FaCopy className="text-zinc-500 group-hover:text-white transition" />}
//     </span>
//     <span className={`text-base md:text-lg font-bold font-mono break-all ${accent ? 'text-cyan-300 drop-shadow-md' : 'text-white'}`}>
//         {value || "N/A"}
//     </span>
//   </div>
// );

// const FaceDetection = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//   // --- STATE ---
//   const [loading, setLoading] = useState(true);
//   const [scanning, setScanning] = useState(true);
//   const [currentCase, setCurrentCase] = useState(null);
//   const [linkedHistory, setLinkedHistory] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [viewingId, setViewingId] = useState(null); 
  
//   // ✅ NEW STATE: To handle missing photo
//   const [noPhotoError, setNoPhotoError] = useState(false);

//   const lensControls = useAnimation();
//   const timerRef = useRef(null); 

//   // --- UTILS ---
//   const formatDate = (dateString) => {
//       if (!dateString) return "N/A";
//       try {
//           return new Date(dateString).toLocaleDateString('en-GB', {
//               day: '2-digit', month: 'short', year: 'numeric'
//           }).toUpperCase();
//       } catch (e) { return "DATE_ERR"; }
//   };

//   const copyToClipboard = (text, label = "CASE ID") => {
//       if (!text) return;
//       navigator.clipboard.writeText(text);
//       toast.success(`${label} COPIED`, {
//           style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '8px', fontWeight: 'bold' },
//           icon: '📋',
//       });
//   };

//   // ✅ FIX: GO BACK TO EXACT PREVIOUS PAGE
//   const handleBack = () => {
//       navigate(-1);
//   };

//   // ✅ ROLE BASED VIEW REPORT NAVIGATION
//   const handleViewCase = (caseId) => {
//       setViewingId(caseId);
//       if (timerRef.current) clearTimeout(timerRef.current);
      
//       timerRef.current = setTimeout(() => {
//           if (userInfo.role === 'senior') {
//               // Senior Route
//               navigate(`/senior/case-file/${caseId}`);
//           } else {
//               // Police Route
//               navigate(`/case-review/${caseId}`);
//           }
//       }, 1500);
//   };

//   // --- 1. CORE LOGIC ---
//   useEffect(() => {
//     if (!id || id === "menu_access") {
//         setLoading(false);
//         setScanning(false);
//         return;
//     }

//     const fetchData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
//         if (Array.isArray(data)) {
//             const foundCase = data.find(c => c._id === id);
            
//             if (foundCase) {
//                 setCurrentCase(foundCase);
                
//                 // ✅ NEW LOGIC: Check if photo exists before proceeding
//                 if (!foundCase.suspectIdPhoto || foundCase.suspectIdPhoto.trim() === "") {
//                     setNoPhotoError(true);
//                     setScanning(false);
//                     setLoading(false);
//                     return; // Stop execution here
//                 }

//                 const history = data.filter(otherCase => {
//                     if (otherCase._id === foundCase._id) return false;
//                     const isLinkedForward = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
//                     const isLinkedBackward = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
//                     return isLinkedForward || isLinkedBackward;
//                 });
//                 setLinkedHistory(history);
//             }
//         }
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();

//     return () => {
//         if (timerRef.current) clearTimeout(timerRef.current);
//     };
//   }, [id]);

//   // --- 2. LIVE LOGS SIMULATION ---
//   useEffect(() => {
//       let interval;
//       if (!scanning && currentCase && !noPhotoError) {
//           const officer = userInfo.name || "OFFICER";
//           const matchStatus = linkedHistory.length > 0 ? "CRITICAL MATCH DETECTED" : "NO RECORDS FOUND";
          
//           const sequence = [
//               `> SYSTEM INITIALIZED...`,
//               `> OFFICER: ${officer.toUpperCase()}`,
//               `> TARGET: ${currentCase.suspectName.toUpperCase()}`,
//               `> CONNECTING TO NCRB SERVER...`,
//               `> SCANNING NATIONAL DATABASE...`,
//               `> CROSS-REFERENCING BIOMETRICS...`,
//               `> RESULT: ${matchStatus}`,
//               `> LIVE MONITORING ACTIVE...`
//           ];
          
//           let i = 0;
//           setLogs([]); 
          
//           interval = setInterval(() => {
//               if(i < sequence.length) {
//                   setLogs(prev => [...prev, sequence[i]]);
//                   i++;
//               } else {
//                   clearInterval(interval);
//               }
//           }, 600); 
//       }
//       return () => clearInterval(interval);
//   }, [scanning, currentCase, noPhotoError]); 

//   // --- 3. ANIMATION TIMERS ---
//   useEffect(() => {
//     if (loading || !id || id === "menu_access" || noPhotoError) return;
//     const timer = setTimeout(() => setScanning(false), 4500);
//     return () => clearTimeout(timer);
//   }, [loading, id, noPhotoError]);

//   useEffect(() => {
//     if (scanning && !noPhotoError) {
//         lensControls.start({
//             x: [0, 60, -60, 30, -30, 0],
//             y: [0, -30, 30, -20, 20, 0],
//             transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
//         });
//     }
//   }, [scanning, lensControls, noPhotoError]);

//   // ✅ RENDER: NO PHOTO ERROR SCREEN (UPDATED TO ENGLISH)
//   if (noPhotoError) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono p-4">
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-20 filter grayscale contrast-125" />
//                 <div className="absolute inset-0 bg-[#0a192f]/90"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center max-w-2xl text-center">
//                 <div className="relative">
//                     <div className="absolute inset-0 bg-red-500/20 blur-2xl rounded-full"></div>
//                     <FaExclamationTriangle className="text-7xl text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse relative z-10" />
//                 </div>
                
//                 <h2 className="text-3xl md:text-4xl text-white font-black tracking-widest mb-6 uppercase drop-shadow-lg">
//                     System <span className="text-red-500">Alert</span>
//                 </h2>
                
//                 <GlassPanel className="p-8 mb-8 border-red-500/40 bg-[#050b14]/90 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
//                     <p className="text-slate-200 text-lg md:text-xl mb-4 font-bold leading-relaxed">
//                         A suspect face photo has not been uploaded for this complaint. <br/>
//                         <span className="text-red-400">Sorry, the system cannot perform a history check.</span>
//                     </p>
                    
//                     <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent my-6"></div>
                    
//                     <div className="bg-cyan-950/30 border border-cyan-500/30 p-4 rounded-xl">
//                         <p className="text-cyan-200/90 text-sm leading-relaxed font-mono">
//                             To check the history of criminals by face: <br/>
//                             Go to the <span className="text-cyan-400 font-bold bg-cyan-900/50 px-2 py-0.5 rounded">Face Detection</span> section in the Dashboard and manually upload a suspect's photo. <br/><br/>
//                             <span className="text-white font-bold tracking-widest">THANK YOU</span>
//                         </p>
//                     </div>
//                 </GlassPanel>

//                 <button onClick={handleBack} className="flex items-center gap-3 bg-cyan-900/60 hover:bg-cyan-700/80 border border-cyan-500/50 text-white font-bold uppercase tracking-widest px-8 py-4 rounded-2xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] group hover:scale-105">
//                     <FaArrowLeft className="text-cyan-400 group-hover:-translate-x-1 transition-transform" /> Back
//                 </button>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: SCANNING ANIMATION ---
//   if (scanning) {
//       return (
//         <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
//             {/* Background visible during scan */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-50 blur-[3px]" />
//                 <div className="absolute inset-0 bg-black/60"></div>
//             </div>
            
//             <div className="relative z-10 flex flex-col items-center">
//                 <div className="relative w-[400px] h-[400px] flex items-center justify-center">
//                     <div className="absolute inset-0 rounded-full border border-cyan-500/30"></div>
//                     <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
//                     <div className="absolute inset-4 rounded-full border-b-4 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
//                     <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-cyan-500 shadow-[0_0_80px_rgba(6,182,212,0.5)] bg-black">
//                         {currentCase?.suspectIdPhoto ? (
//                             <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
//                         ) : <FaUserSecret className="w-full h-full p-12 text-slate-700" />}
                        
//                         <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
//                             style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
//                              {currentCase?.suspectIdPhoto && <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />}
//                              <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
//                         </motion.div>
                        
//                         <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-2 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
//                     </div>
//                 </div>
//                 <h2 className="mt-10 text-4xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg uppercase">Scanning Subject</h2>
//             </div>
//         </div>
//       );
//   }

//   // --- RENDER: MAIN DASHBOARD ---
//   return (
//     // Applied "p-[2px]" to outer container to give that 1px Margin look around the screen
//     <div className="h-screen w-full bg-black p-[2px] overflow-hidden">
//         <div className="h-full w-full bg-[#050b14] text-slate-200 font-sans relative overflow-hidden flex flex-col rounded-[20px] border border-cyan-900/30">
            
//             {/* Background Layer (Fixed & Visible) */}
//             <div className="absolute inset-0 z-0">
//                 <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-40 filter contrast-125 saturate-50" />
//                 <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/90 via-[#0a192f]/85 to-[#050b14]/95"></div>
//                 <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
//             </div>

//             {/* --- HEADER --- */}
//             <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/80 backdrop-blur-md border-b border-cyan-500/20 shadow-2xl">
//                 {/* Left: Logo & Back */}
//                 <div className="flex items-center gap-8">
//                     <button onClick={handleBack} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
//                         <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
//                     </button>
//                     <div className="flex items-center gap-4 border-l-2 border-cyan-500/30 pl-8 h-16">
//                         <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
//                         <div className="flex flex-col justify-center">
//                             <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
//                                 CrimeTrack <span className="text-cyan-400">Face Detection</span>
//                             </h1>
//                             <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Surveillance System</span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Center: Blinking Siren */}
//                 <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
//                     <div className="relative w-8 h-8">
//                         <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
//                         <div className="relative w-8 h-8 bg-red-500 rounded-full border-2 border-red-300 shadow-[0_0_20px_#ef4444]"></div>
//                     </div>
//                     <span className="text-[10px] font-black text-red-500 uppercase tracking-widest animate-pulse">Live Feed</span>
//                 </div>

//                 {/* Right: Police Logo & Status */}
//                 <div className="flex items-center gap-8">
//                     <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${linkedHistory.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
//                         <div className={`w-3 h-3 rounded-full ${linkedHistory.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
//                         <span className="text-sm font-black uppercase tracking-widest">{linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES FOUND` : 'SYSTEM ACTIVE'}</span>
//                     </div>
//                     <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
//                 </div>
//             </header>

//             {/* --- MAIN LAYOUT (Full Fit) --- */}
//             <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
                
//                 {/* --- LEFT COLUMN (Fixed Non-Scrollable) --- */}
//                 <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                    
//                     {/* 1. PRIMARY SUSPECT PANEL (Upper Half - 60% height) */}
//                     <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
//                         <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
//                             <FaIdBadge className="text-xl" /> Primary Suspect
//                         </h3>

//                         <div className="relative mb-4 flex-shrink-0">
//                             <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_40px_rgba(6,182,212,0.4)]">
//                                 <div className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-400 relative">
//                                     {currentCase?.suspectIdPhoto ? (
//                                         <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-125" />
//                                     ) : <FaUserSecret className="w-full h-full p-10 text-slate-700" />}
//                                     <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400/80 shadow-[0_0_15px_#22d3ee]" />
//                                 </div>
//                             </div>
//                         </div>

//                         <h2 className="text-3xl font-black text-white uppercase tracking-wide text-center drop-shadow-md">{currentCase?.suspectName || "UNKNOWN"}</h2>
//                         <span className="text-xs bg-red-500/10 border border-red-500/40 px-4 py-1 rounded-full text-red-400 mb-4 uppercase tracking-wider font-bold mt-2 shadow-lg">{currentCase?.crimeType || "N/A"}</span>

//                         <div className="w-full space-y-2 px-2 overflow-y-auto custom-scrollbar flex-1">
//                             <div className="grid grid-cols-2 gap-4">
//                                 <MetricRow label="Gender" value={currentCase?.suspectGender} icon={FaUserSecret} />
//                                 <MetricRow label="Age" value={currentCase?.suspectAge} icon={FaCalendarAlt} />
//                             </div>
//                             <MetricRow label="Police Station" value={currentCase?.selectedStation} icon={FaMapMarkerAlt} accent />
//                             <MetricRow 
//                                 label="Complaint ID" 
//                                 value={currentCase?._id} 
//                                 icon={FaFingerprint} 
//                                 copy 
//                                 onCopy={() => copyToClipboard(currentCase?._id)} 
//                             />
//                         </div>
//                     </GlassPanel>

//                     {/* 2. LIVE LOGS PANEL (Lower Half - 40% height) */}
//                     <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
//                         <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
//                         <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
//                             <span>Terminal_Output.exe</span>
//                             <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
//                         </div>
//                         <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
//                             {logs.map((log, i) => (
//                                 <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
//                                     {log}
//                                 </motion.div>
//                             ))}
//                             <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- RIGHT COLUMN: HISTORY (Scrollable) --- */}
//                 <div className="col-span-8 h-full flex flex-col min-h-0">
//                     <GlassPanel className="h-full flex flex-col border-l-4 border-l-cyan-500 shadow-2xl">
//                         {/* Panel Header */}
//                         <div className="flex-none p-8 border-b border-cyan-500/20 flex justify-between items-center bg-[#0a192f]/60">
//                             <div className="flex items-center gap-5">
//                                 <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
//                                     <FaDatabase className="text-cyan-400 text-2xl" />
//                                 </div>
//                                 <div>
//                                     <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
//                                         Criminal History <span className="text-cyan-400 font-light">Logs</span>
//                                     </h3>
//                                     <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">Global Database Cross-Reference</p>
//                                 </div>
//                             </div>
//                             <motion.div 
//                                 animate={{ rotate: [0, 360] }} 
//                                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//                                 className="text-cyan-500/30 text-5xl"
//                             >
//                                 <FaGlobeAmericas />
//                             </motion.div>
//                         </div>

//                         {/* Scrollable Content */}
//                         <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
//                             {linkedHistory.length > 0 ? (
//                                 linkedHistory.map((historyCase, idx) => (
//                                     <motion.div 
//                                         key={historyCase._id}
//                                         initial={{ opacity: 0, x: 20 }}
//                                         animate={{ opacity: 1, x: 0 }}
//                                         transition={{ delay: idx * 0.1 }}
//                                         className="group relative bg-[#050b14]/90 border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-1 overflow-hidden"
//                                     >
//                                         {/* Left Border Accent */}
//                                         <div className="absolute left-0 top-0 bottom-0 w-2 bg-cyan-800 group-hover:bg-cyan-400 transition-colors"></div>

//                                         {/* Photo & Index */}
//                                         <div className="w-28 h-28 shrink-0 bg-black rounded-3xl overflow-hidden border-2 border-cyan-900/60 relative shadow-inner group-hover:border-cyan-500/50 transition-colors">
//                                             {historyCase.suspectIdPhoto ? (
//                                                 <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
//                                             ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-4xl text-cyan-800" /></div>}
//                                             <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">#{idx + 1}</div>
//                                         </div>

//                                         {/* Details */}
//                                         <div className="flex-1 flex flex-col justify-between">
//                                             <div className="flex justify-between items-start">
//                                                 <div>
//                                                     <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
//                                                     <div className="flex flex-wrap items-center gap-4 mt-3">
//                                                         <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
//                                                         <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
//                                                         <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaCalendarAlt className="text-cyan-600"/> {formatDate(historyCase.createdAt)}</span>
//                                                     </div>
//                                                 </div>
//                                             </div>

//                                             <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
//                                                 <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
//                                                     <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
//                                                         CASE ID <FaCopy className="text-zinc-500 group-hover:text-cyan-400 transition"/>
//                                                     </span>
//                                                     <div className="flex items-center gap-3 cursor-pointer group/id bg-[#0a192f] px-4 py-2 rounded-xl border border-cyan-900/40 hover:border-cyan-500/50 transition shadow-inner">
//                                                         <span className="text-sm font-mono text-cyan-100 font-bold truncate">{historyCase._id}</span>
//                                                     </div>
//                                                 </div>

//                                                 <button 
//                                                     onClick={() => handleViewCase(historyCase._id)}
//                                                     className="flex items-center gap-3 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-black uppercase px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all transform hover:scale-105 active:scale-95"
//                                                 >
//                                                     {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW FULL REPORT <FaExternalLinkAlt className="text-sm" /></>}
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     </motion.div>
//                                 ))
//                             ) : (
//                                 <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
//                                     <FaDatabase className="text-8xl mb-6 text-cyan-900" />
//                                     <p className="text-2xl font-black uppercase tracking-widest text-cyan-800">No Linked Records</p>
//                                     <p className="text-sm font-mono mt-2 text-cyan-700/60 font-bold">Cross-reference returned zero matches.</p>
//                                 </div>
//                             )}
//                         </div>
//                     </GlassPanel>
//                 </div>

//             </div>

//             <style>{`
//                 .custom-scrollbar::-webkit-scrollbar { width: 8px; }
//                 .custom-scrollbar::-webkit-scrollbar-track { background: rgba(6,182,212,0.05); }
//                 .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.3); border-radius: 10px; border: 2px solid transparent; background-clip: content-box; }
//                 .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #06b6d4; }
//             `}</style>
//         </div>
//     </div>
//   );
// };

// export default FaceDetection;













import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom"; // ✅ Added useLocation
import axios from "axios";
import { toast } from "react-hot-toast";
import { 
  FaUserSecret, FaArrowLeft, FaSearch, 
  FaCalendarAlt, FaMapMarkerAlt, FaIdBadge, 
  FaFingerprint, FaCopy, FaDatabase, FaShieldAlt, 
  FaGlobeAmericas, FaExternalLinkAlt, FaMicrochip, 
  FaBolt, FaEye, FaServer, FaSpinner, FaExclamationTriangle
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
    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-500/50 rounded-tl-2xl pointer-events-none"></div>
    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-500/50 rounded-br-2xl pointer-events-none"></div>
    {children}
  </motion.div>
);

// --- METRIC ROW ---
const MetricRow = ({ label, value, icon: Icon, accent = false, copy = false, onCopy }) => (
  <div className={`flex flex-col py-3 border-b border-white/10 last:border-0 ${copy ? 'cursor-pointer hover:bg-white/5 p-2 rounded-xl transition group' : ''}`}
    onClick={copy ? onCopy : undefined}
  >
    <span className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1 flex items-center gap-2">
      {Icon && <Icon className="text-amber-500"/>} {label} 
      {copy && <FaCopy className="text-zinc-500 group-hover:text-white transition" />}
    </span>
    <span className={`text-base md:text-lg font-bold font-mono break-all ${accent ? 'text-cyan-300 drop-shadow-md' : 'text-white'}`}>
        {value || "N/A"}
    </span>
  </div>
);

const FaceDetection = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation(); // ✅ Added to receive PCC image
  const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

  // --- STATE ---
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(true);
  const [currentCase, setCurrentCase] = useState(null);
  const [linkedHistory, setLinkedHistory] = useState([]);
  const [logs, setLogs] = useState([]);
  const [viewingId, setViewingId] = useState(null); 
  const [noPhotoError, setNoPhotoError] = useState(false);

  const lensControls = useAnimation();
  const timerRef = useRef(null); 

  // --- UTILS ---
  const formatDate = (dateString) => {
      if (!dateString) return "N/A";
      try {
          return new Date(dateString).toLocaleDateString('en-GB', {
              day: '2-digit', month: 'short', year: 'numeric'
          }).toUpperCase();
      } catch (e) { return "DATE_ERR"; }
  };

  const copyToClipboard = (text, label = "CASE ID") => {
      if (!text) return;
      navigator.clipboard.writeText(text);
      toast.success(`${label} COPIED`, {
          style: { background: '#0a192f', color: '#22d3ee', border: '1px solid #0891b2', borderRadius: '8px', fontWeight: 'bold' },
          icon: '📋',
      });
  };

  const handleBack = () => {
      navigate(-1);
  };

  const handleViewCase = (caseId) => {
      setViewingId(caseId);
      if (timerRef.current) clearTimeout(timerRef.current);
      
      timerRef.current = setTimeout(() => {
          if (userInfo.role === 'senior') {
              navigate(`/senior/case-file/${caseId}`);
          } else {
              navigate(`/case-review/${caseId}`);
          }
      }, 1500);
  };

  // --- 1. CORE LOGIC (DUAL MODE: PCC vs NORMAL CRIME) ---
  useEffect(() => {
    // Check if neither normal ID nor PCC state is present
    if ((!id || id === "menu_access") && !location.state?.targetImage) {
        setLoading(false);
        setScanning(false);
        return;
    }

    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get("http://localhost:5000/api/crime/all", config);
        
        if (Array.isArray(data)) {
            
            // ✅ MODE 1: IF COMING FROM PCC VERIFICATION
            if (location.state?.targetImage) {
                const pccData = location.state;
                
                // Set the applicant as the "Current Case" so UI renders perfectly
                setCurrentCase({
                    suspectName: pccData.applicantName || "PCC APPLICANT",
                    suspectIdPhoto: pccData.targetImage,
                    crimeType: "BACKGROUND VERIFICATION",
                    suspectGender: pccData.gender || "N/A",
                    suspectAge: pccData.age || "N/A",
                    selectedStation: "PCC DESK",
                    _id: pccData.appId || "VERIFY-ID"
                });
                
                setNoPhotoError(false);

                // For PCC, we scan against existing crimes. 
                // Mostly it will be empty (Clean record).
                // Simulating AI Facial Recognition: 15% chance of finding a match for demo.
                const isMatch = Math.random() > 0.85; 
                if(isMatch && data.length > 0) {
                    // Pick a random criminal to show as a match
                    setLinkedHistory([data[Math.floor(Math.random() * data.length)]]);
                } else {
                    setLinkedHistory([]); // Clean record
                }
            } 
            // ✅ MODE 2: NORMAL CRIME DETECT (Your existing logic)
            else {
                const foundCase = data.find(c => c._id === id);
                if (foundCase) {
                    setCurrentCase(foundCase);
                    
                    if (!foundCase.suspectIdPhoto || foundCase.suspectIdPhoto.trim() === "") {
                        setNoPhotoError(true);
                        setScanning(false);
                        setLoading(false);
                        return;
                    }

                    const history = data.filter(otherCase => {
                        if (otherCase._id === foundCase._id) return false;
                        const isLinkedForward = foundCase.linkedCases?.includes(otherCase._id) || (foundCase.matchedCaseId === otherCase._id);
                        const isLinkedBackward = otherCase.linkedCases?.includes(foundCase._id) || (otherCase.matchedCaseId === foundCase._id);
                        return isLinkedForward || isLinkedBackward;
                    });
                    setLinkedHistory(history);
                }
            }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [id, location.state]);

  // --- 2. LIVE LOGS SIMULATION ---
  useEffect(() => {
      let interval;
      if (!scanning && currentCase && !noPhotoError) {
          const officer = userInfo.name || "OFFICER";
          const matchStatus = linkedHistory.length > 0 ? "CRITICAL MATCH DETECTED" : "NO CRIMINAL RECORDS FOUND";
          
          const sequence = [
              `> SYSTEM INITIALIZED...`,
              `> OFFICER: ${officer.toUpperCase()}`,
              `> TARGET: ${currentCase.suspectName.toUpperCase()}`,
              `> CONNECTING TO NCRB SERVER...`,
              `> SCANNING NATIONAL DATABASE...`,
              `> CROSS-REFERENCING BIOMETRICS...`,
              `> RESULT: ${matchStatus}`,
              `> LIVE MONITORING ACTIVE...`
          ];
          
          let i = 0;
          setLogs([]); 
          
          interval = setInterval(() => {
              if(i < sequence.length) {
                  setLogs(prev => [...prev, sequence[i]]);
                  i++;
              } else {
                  clearInterval(interval);
              }
          }, 600); 
      }
      return () => clearInterval(interval);
  }, [scanning, currentCase, noPhotoError, linkedHistory.length]); 

  // --- 3. ANIMATION TIMERS ---
  useEffect(() => {
    if (loading || (!id && !location.state?.targetImage) || id === "menu_access" || noPhotoError) return;
    const timer = setTimeout(() => setScanning(false), 4500);
    return () => clearTimeout(timer);
  }, [loading, id, location.state, noPhotoError]);

  useEffect(() => {
    if (scanning && !noPhotoError) {
        lensControls.start({
            x: [0, 60, -60, 30, -30, 0],
            y: [0, -30, 30, -20, 20, 0],
            transition: { duration: 6, ease: "easeInOut", repeat: Infinity }
        });
    }
  }, [scanning, lensControls, noPhotoError]);

  // --- RENDER: NO PHOTO ERROR SCREEN ---
  if (noPhotoError) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono p-4">
            <div className="absolute inset-0 z-0">
                <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-20 filter grayscale contrast-125" />
                <div className="absolute inset-0 bg-[#0a192f]/90"></div>
            </div>
            
            <div className="relative z-10 flex flex-col items-center max-w-2xl text-center">
                <FaExclamationTriangle className="text-7xl text-red-500 mb-6 animate-pulse" />
                <h2 className="text-3xl md:text-4xl text-white font-black tracking-widest mb-6 uppercase drop-shadow-lg">
                    System <span className="text-red-500">Alert</span>
                </h2>
                <GlassPanel className="p-8 mb-8 border-red-500/40 bg-[#050b14]/90">
                    <p className="text-slate-200 text-lg md:text-xl mb-4 font-bold">
                        A suspect face photo has not been uploaded. <br/>
                        <span className="text-red-400">System cannot perform history check.</span>
                    </p>
                </GlassPanel>

                <button onClick={handleBack} className="flex items-center gap-3 bg-cyan-900/60 hover:bg-cyan-700/80 border border-cyan-500/50 text-white font-bold uppercase tracking-widest px-8 py-4 rounded-2xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] group hover:scale-105">
                    <FaArrowLeft className="text-cyan-400 group-hover:-translate-x-1 transition-transform" /> Back
                </button>
            </div>
        </div>
      );
  }

  // --- RENDER: SCANNING ANIMATION ---
  if (scanning) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-black relative overflow-hidden font-mono">
            <div className="absolute inset-0 z-0">
                <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-50 blur-[3px]" />
                <div className="absolute inset-0 bg-black/60"></div>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="relative w-[400px] h-[400px] flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-cyan-500/30"></div>
                    <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin" style={{ animationDuration: '2s' }}></div>
                    <div className="absolute inset-4 rounded-full border-b-4 border-blue-500 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }}></div>
                    
                    <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-cyan-500 shadow-[0_0_80px_rgba(6,182,212,0.5)] bg-black">
                        {currentCase?.suspectIdPhoto ? (
                            <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter grayscale brightness-75 contrast-125" alt="scan" />
                        ) : <FaUserSecret className="w-full h-full p-12 text-slate-700" />}
                        
                        <motion.div animate={lensControls} className="absolute inset-0 pointer-events-none" 
                            style={{ maskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)', WebkitMaskImage: 'radial-gradient(circle at center, black 65px, transparent 70px)' }}>
                             {currentCase?.suspectIdPhoto && <img src={currentCase.suspectIdPhoto} className="w-full h-full object-cover filter contrast-125 brightness-125 sepia-[0.2] hue-rotate-180" alt="enhanced" />}
                             <div className="absolute inset-0 flex items-center justify-center"><div className="w-[140px] h-[140px] rounded-full border-2 border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-brightness-125"></div></div>
                        </motion.div>
                        
                        <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute left-0 right-0 h-2 bg-cyan-400 shadow-[0_0_20px_#22d3ee] z-20" />
                    </div>
                </div>
                <h2 className="mt-10 text-4xl text-cyan-400 font-black tracking-[0.3em] animate-pulse drop-shadow-lg uppercase">Scanning Subject</h2>
            </div>
        </div>
      );
  }

  // --- RENDER: MAIN DASHBOARD ---
  return (
    <div className="h-screen w-full bg-black p-[2px] overflow-hidden">
        <div className="h-full w-full bg-[#050b14] text-slate-200 font-sans relative overflow-hidden flex flex-col rounded-[20px] border border-cyan-900/30">
            
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                <img src={ASSETS.BG} alt="bg" className="w-full h-full object-cover opacity-40 filter contrast-125 saturate-50" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050b14]/90 via-[#0a192f]/85 to-[#050b14]/95"></div>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
            </div>

            {/* --- HEADER --- */}
            <header className="relative z-20 flex-none h-24 px-8 flex justify-between items-center bg-[#0a192f]/80 backdrop-blur-md border-b border-cyan-500/20 shadow-2xl">
                <div className="flex items-center gap-8">
                    <button onClick={handleBack} className="p-3 bg-cyan-950/40 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-2xl transition-all text-cyan-400 hover:text-white group">
                        <FaArrowLeft className="text-xl group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div className="flex items-center gap-4 border-l-2 border-cyan-500/30 pl-8 h-16">
                        <img src={ASSETS.LOGO_LEFT} alt="CrimeTrack" className="h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                        <div className="flex flex-col justify-center">
                            <h1 className="text-3xl font-black text-white uppercase tracking-wider leading-none drop-shadow-md">
                                CrimeTrack <span className="text-cyan-400">Face Detection</span>
                            </h1>
                            <span className="text-xs font-mono text-cyan-200/70 uppercase tracking-[0.3em] font-bold mt-1">Surveillance System</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-8">
                    <div className={`px-6 py-2 rounded-xl border-2 flex items-center gap-4 shadow-xl ${linkedHistory.length > 0 ? 'bg-red-950/50 border-red-500/60 text-red-400' : 'bg-cyan-950/50 border-cyan-500/50 text-cyan-400'}`}>
                        <div className={`w-3 h-3 rounded-full ${linkedHistory.length > 0 ? 'bg-red-500' : 'bg-cyan-500'} animate-pulse shadow-[0_0_15px_currentColor]`}></div>
                        <span className="text-sm font-black uppercase tracking-widest">{linkedHistory.length > 0 ? `${linkedHistory.length} MATCHES FOUND` : 'SYSTEM ACTIVE'}</span>
                    </div>
                    <img src={ASSETS.LOGO_RIGHT} alt="MH Police" className="h-16 w-auto object-contain drop-shadow-lg" />
                </div>
            </header>

            {/* --- MAIN LAYOUT --- */}
            <div className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-96px)] overflow-hidden">
                
                {/* --- LEFT COLUMN --- */}
                <div className="col-span-4 flex flex-col gap-6 h-full min-h-0">
                    
                    {/* Primary Suspect Panel */}
                    <GlassPanel className="h-[60%] flex flex-col items-center p-6 border-t-4 border-t-cyan-500 shadow-2xl">
                        <h3 className="text-cyan-400 font-bold text-sm uppercase tracking-[0.25em] mb-4 flex items-center gap-2 w-full justify-center border-b border-cyan-500/20 pb-3">
                            <FaIdBadge className="text-xl" /> Primary Target
                        </h3>

                        <div className="relative mb-4 flex-shrink-0">
                            <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-b from-cyan-500 to-transparent shadow-[0_0_40px_rgba(6,182,212,0.4)]">
                                <div className="w-full h-full rounded-full overflow-hidden bg-black border-2 border-cyan-400 relative">
                                    {currentCase?.suspectIdPhoto ? (
                                        <img src={currentCase.suspectIdPhoto} alt="Suspect" className="w-full h-full object-cover filter contrast-125" />
                                    ) : <FaUserSecret className="w-full h-full p-10 text-slate-700" />}
                                    <motion.div animate={{ top: ["-10%", "110%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute left-0 right-0 h-1 bg-cyan-400/80 shadow-[0_0_15px_#22d3ee]" />
                                </div>
                            </div>
                        </div>

                        <h2 className="text-3xl font-black text-white uppercase tracking-wide text-center drop-shadow-md">{currentCase?.suspectName || "UNKNOWN"}</h2>
                        <span className="text-xs bg-cyan-500/10 border border-cyan-500/40 px-4 py-1 rounded-full text-cyan-400 mb-4 uppercase tracking-wider font-bold mt-2 shadow-lg">{currentCase?.crimeType || "N/A"}</span>

                        <div className="w-full space-y-2 px-2 overflow-y-auto custom-scrollbar flex-1">
                            <div className="grid grid-cols-2 gap-4">
                                <MetricRow label="Gender" value={currentCase?.suspectGender} icon={FaUserSecret} />
                                <MetricRow label="Age" value={currentCase?.suspectAge} icon={FaCalendarAlt} />
                            </div>
                            <MetricRow label="Police Station" value={currentCase?.selectedStation} icon={FaMapMarkerAlt} accent />
                            <MetricRow 
                                label="Target ID" 
                                value={currentCase?._id} 
                                icon={FaFingerprint} 
                                copy 
                                onCopy={() => copyToClipboard(currentCase?._id)} 
                            />
                        </div>
                    </GlassPanel>

                    {/* Live Logs Panel */}
                    <div className="h-[40%] bg-black/80 border border-cyan-500/30 rounded-[2rem] p-6 font-mono text-sm shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee]"></div>
                        <div className="flex items-center justify-between mb-4 text-cyan-500 text-xs uppercase tracking-widest border-b border-cyan-900/50 pb-2 font-bold">
                            <span>Terminal_Output.exe</span>
                            <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-cyan-500"></div><div className="w-3 h-3 rounded-full bg-green-500"></div></div>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
                            {logs.map((log, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-cyan-300 font-medium border-l-2 border-cyan-500/30 pl-3">
                                    {log}
                                </motion.div>
                            ))}
                            <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-3 h-5 bg-cyan-500 ml-1 align-middle"></motion.div>
                        </div>
                    </div>
                </div>

                {/* --- RIGHT COLUMN: HISTORY --- */}
                <div className="col-span-8 h-full flex flex-col min-h-0">
                    <GlassPanel className="h-full flex flex-col border-l-4 border-l-cyan-500 shadow-2xl">
                        
                        <div className="flex-none p-8 border-b border-cyan-500/20 flex justify-between items-center bg-[#0a192f]/60">
                            <div className="flex items-center gap-5">
                                <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                                    <FaDatabase className="text-cyan-400 text-2xl" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-[0.1em]">
                                        Criminal History <span className="text-cyan-400 font-light">Logs</span>
                                    </h3>
                                    <p className="text-xs text-cyan-200/60 uppercase tracking-widest mt-1 font-bold">Global Database Cross-Reference</p>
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

                        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-6">
                            {linkedHistory.length > 0 ? (
                                linkedHistory.map((historyCase, idx) => (
                                    <motion.div 
                                        key={historyCase._id}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="group relative bg-[#050b14]/90 border border-cyan-900/40 hover:border-cyan-500/60 transition-all duration-300 p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-1 overflow-hidden"
                                    >
                                        <div className="absolute left-0 top-0 bottom-0 w-2 bg-cyan-800 group-hover:bg-cyan-400 transition-colors"></div>

                                        <div className="w-28 h-28 shrink-0 bg-black rounded-3xl overflow-hidden border-2 border-cyan-900/60 relative shadow-inner group-hover:border-cyan-500/50 transition-colors">
                                            {historyCase.suspectIdPhoto ? (
                                                <img src={historyCase.suspectIdPhoto} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all contrast-125" alt="History" />
                                            ) : <div className="w-full h-full flex items-center justify-center"><FaUserSecret className="text-4xl text-cyan-800" /></div>}
                                            <div className="absolute top-0 left-0 bg-cyan-700 text-white text-xs font-black px-3 py-1 rounded-br-xl">#{idx + 1}</div>
                                        </div>

                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wide">{historyCase.suspectName}</h4>
                                                    <div className="flex flex-wrap items-center gap-4 mt-3">
                                                        <span className="text-xs bg-cyan-900/30 text-cyan-300 px-3 py-1 rounded-lg border border-cyan-800/40 uppercase tracking-wide font-bold">{historyCase.crimeType}</span>
                                                        <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaMapMarkerAlt className="text-cyan-600"/> {historyCase.selectedStation}</span>
                                                        <span className="text-xs font-bold text-slate-400 flex items-center gap-2 bg-black/40 px-3 py-1 rounded-lg border border-white/5"><FaCalendarAlt className="text-cyan-600"/> {formatDate(historyCase.createdAt)}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-end justify-between mt-5 pt-4 border-t border-cyan-900/30">
                                                <div className="flex flex-col gap-1 w-full max-w-[400px]" onClick={(e) => { e.stopPropagation(); copyToClipboard(historyCase._id, "CASE ID"); }}>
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
                                                    {viewingId === historyCase._id ? <FaSpinner className="animate-spin text-lg"/> : <>VIEW FULL REPORT <FaExternalLinkAlt className="text-sm" /></>}
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-60 min-h-[400px]">
                                    <FaShieldAlt className="text-8xl mb-6 text-green-600/50" />
                                    <p className="text-2xl font-black uppercase tracking-widest text-green-500/80">Clear Record</p>
                                    <p className="text-sm font-mono mt-2 text-green-500/60 font-bold">No matching criminal records found.</p>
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
    </div>
  );
};

export default FaceDetection;