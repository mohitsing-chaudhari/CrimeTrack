// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-hot-toast";
// import axios from "axios";
// import { 
//   FaUser, FaPhoneAlt, FaIdCard, FaHome, FaUserTie, FaBirthdayCake, 
//   FaVenusMars, FaCamera, FaExclamationTriangle, FaChevronDown, 
//   FaPlus, FaMinus, FaBroadcastTower, FaFileContract, FaFileDownload, FaClock
// } from "react-icons/fa";

// // ✅ PDF Generation Import
// import { downloadPCCCertificate } from "../../utils/generatePCC"; 

// const ENDPOINT = "http://localhost:5000";

// // --- HELPER: HAVERSINE FORMULA ---
// const calculateDistance = (lat1, lon1, lat2, lon2) => {
//     const R = 6371; 
//     const dLat = (lat2 - lat1) * (Math.PI/180); 
//     const dLon = (lon2 - lon1) * (Math.PI/180); 
//     const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
//               Math.cos(lat1 * (Math.PI/180)) * Math.cos(lat2 * (Math.PI/180)) * Math.sin(dLon/2) * Math.sin(dLon/2); 
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
//     return (R * c).toFixed(1); 
// };

// // --- CUSTOM ANIMATED SELECT COMPONENT ---
// const AnimatedSelect = ({ label, options, value, onChange, name, icon }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (containerRef.current && !containerRef.current.contains(event.target)) setIsOpen(false);
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSelect = (option) => {
//     onChange({ target: { name, value: option } });
//     setIsOpen(false);
//   };

//   return (
//     <div className="relative w-full" ref={containerRef}>
//       <div onClick={() => setIsOpen(!isOpen)} className={`flex items-center bg-slate-800 rounded-xl border ${isOpen ? 'border-blue-500 ring-1 ring-blue-500/50' : 'border-slate-700'} cursor-pointer p-3 transition-all hover:border-blue-400`}>
//         <div className="pl-2 text-slate-500 text-sm">{icon}</div>
//         <div className={`flex-1 ml-3 text-sm font-bold truncate ${value ? 'text-white' : 'text-slate-400'}`}>{value || label}</div>
//         <FaChevronDown className={`text-slate-500 text-xs transition-transform duration-500 ease-in-out ${isOpen ? "rotate-180 text-blue-400" : ""}`} />
//       </div>
//       <AnimatePresence>
//         {isOpen && (
//           <motion.ul
//             initial={{ opacity: 0, height: 0, y: -10 }}
//             animate={{ opacity: 1, height: "auto", y: 0 }}
//             exit={{ opacity: 0, height: 0, y: -10 }}
//             transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }} 
//             className="absolute z-50 mt-2 w-full bg-slate-900/95 backdrop-blur-xl border border-slate-600 rounded-2xl shadow-2xl max-h-60 overflow-y-auto custom-scrollbar overflow-hidden"
//           >
//             {options.map((opt, idx) => (
//               <li key={idx} onClick={() => handleSelect(opt)} className={`px-4 py-3 text-sm cursor-pointer border-b border-slate-800 last:border-none transition-all flex justify-between items-center ${value === opt ? 'bg-blue-600/20 text-blue-300' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
//                 <span>{opt}</span>
//                 {value === opt && <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_cyan]"></div>}
//               </li>
//             ))}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// // --- CUSTOM NUMBER INPUT (AGE) ---
// const AgeInput = ({ value, onChange, name }) => {
//   const handleIncrement = () => onChange({ target: { name, value: Number(value) + 1 } });
//   const handleDecrement = () => { if (value > 0) onChange({ target: { name, value: Number(value) - 1 } }); };
//   return (
//     <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 overflow-hidden w-full focus-within:border-blue-500 transition-all">
//       <div className="pl-3 text-slate-500 text-xs"><FaBirthdayCake /></div>
//       <button type="button" onClick={handleDecrement} className="p-3 text-slate-400 hover:text-white bg-slate-700/30 hover:bg-slate-700 transition-colors"><FaMinus size={10} /></button>
//       <input type="number" name={name} value={value} onChange={onChange} className="w-full bg-transparent text-center text-white font-bold font-sans text-sm outline-none appearance-none m-0" placeholder="0" />
//       <button type="button" onClick={handleIncrement} className="p-3 text-slate-400 hover:text-white bg-slate-700/30 hover:bg-slate-700 transition-colors"><FaPlus size={10} /></button>
//     </div>
//   );
// };


// const PCCDashboard = ({ userName, onCancel }) => {
//   const loggedUser = JSON.parse(localStorage.getItem("userInfo") || "{}");

//   const [loading, setLoading] = useState(false);
//   const [isConfirmed, setIsConfirmed] = useState(false);
//   const [applications, setApplications] = useState([]); 

//   // --- Files State ---
//   const [applicantPhoto, setApplicantPhoto] = useState(null);
//   const [photoPreview, setPhotoPreview] = useState(null);
//   const [aadharFront, setAadharFront] = useState(null);
//   const [frontPreview, setFrontPreview] = useState(null);
//   const [aadharBack, setAadharBack] = useState(null);
//   const [backPreview, setBackPreview] = useState(null);

//   // --- Stations Logic ---
//   const [stationOptions, setStationOptions] = useState([]); 
//   const [loadingStations, setLoadingStations] = useState(true);

//   // --- Form State ---
//   const initialName = loggedUser?.name || `${loggedUser?.firstName || ''} ${loggedUser?.lastName || ''}`.trim() || userName || "";
  
//   // ✅ STRICTLY fetch 'mobile' as defined in User.js schema
//   const initialMobile = loggedUser?.mobile || "";

//   const [formData, setFormData] = useState({
//     fullName: initialName,
//     fatherTitle: "Mr.",
//     fatherName: "",
//     age: loggedUser?.age || "",
//     gender: loggedUser?.gender || "",
//     mobile: initialMobile, 
//     address: loggedUser?.address || "",
//     purpose: "",
//     selectedStation: ""
//   });

//   // ✅ Force update form data if loggedUser object is slightly delayed in parsing
//   useEffect(() => {
//     if (loggedUser && Object.keys(loggedUser).length > 0) {
//         setFormData(prev => ({
//             ...prev,
//             fullName: prev.fullName || `${loggedUser.firstName || ''} ${loggedUser.lastName || ''}`.trim(),
//             mobile: prev.mobile || loggedUser.mobile || "",
//             gender: prev.gender || loggedUser.gender || ""
//         }));
//     }
//   }, []);

//   const titles = ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof."];
//   const genders = ["Male", "Female", "Transgender", "Other"];

//   // Fetch Stations
//   useEffect(() => {
//     const initStations = async () => {
//         try {
//             const { data } = await axios.get(`${ENDPOINT}/api/metadata/all`);
//             const rawStations = data.stations || [];
//             if (navigator.geolocation) {
//                 navigator.geolocation.getCurrentPosition(
//                     (position) => {
//                         const { latitude, longitude } = position.coords;
//                         const stationsWithDist = rawStations.map(st => {
//                             let dist = 9999;
//                             if (st.location && st.location.lat && st.location.lng) {
//                                 dist = parseFloat(calculateDistance(latitude, longitude, parseFloat(st.location.lat), parseFloat(st.location.lng)));
//                             }
//                             return { ...st, distance: dist };
//                         });
//                         stationsWithDist.sort((a, b) => a.distance - b.distance);
//                         const formattedOptions = stationsWithDist.map(st => st.distance < 9000 ? `${st.name} (📍 ${st.distance} km)` : st.name);
//                         setStationOptions(formattedOptions);
//                         if (formattedOptions.length > 0) setFormData(prev => ({ ...prev, selectedStation: formattedOptions[0] }));
//                     },
//                     () => { setStationOptions(rawStations.map(s => s.name)); }
//                 );
//             } else { setStationOptions(rawStations.map(s => s.name)); }
//         } catch (error) { toast.error("Failed to load stations"); } 
//         finally { setLoadingStations(false); }
//     };
//     initStations();
//   }, []);

//   // Fetch user's previous PCC applications
//   useEffect(() => {
//     const fetchMyApplications = async () => {
//         try {
//             const config = { headers: { Authorization: `Bearer ${loggedUser.token}` } };
//             const { data } = await axios.get(`${ENDPOINT}/api/pcc/my-applications`, config);
//             setApplications(data);
//         } catch (error) {
//             console.error("Failed to fetch applications");
//         }
//     };
//     if (loggedUser?.token) fetchMyApplications();
//   }, [loggedUser?.token]);

//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleFileChange = (e, setFile, setPreview) => {
//     const file = e.target.files[0];
//     if (file) { setFile(file); setPreview(URL.createObjectURL(file)); }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isConfirmed) return toast.error("Agree to the legal declaration.");
//     if (!applicantPhoto || !aadharFront || !aadharBack) return toast.error("Please upload all required photos and ID proofs.");
//     if (!formData.fullName || !formData.age || !formData.gender || !formData.mobile) return toast.error("Please fill all personal details.");
//     if (!formData.purpose || !formData.fatherName || !formData.selectedStation) return toast.error("Please fill all text fields.");

//     setLoading(true);
//     try {
//         const data = new FormData();
//         data.append("userId", loggedUser._id);
//         const cleanStationName = formData.selectedStation.split(' (')[0];
        
//         Object.keys(formData).forEach(key => {
//             if (key === "selectedStation") data.append(key, cleanStationName);
//             else if (key === "fatherName") data.append(key, `${formData.fatherTitle} ${formData.fatherName}`);
//             else data.append(key, formData[key]);
//         });

//         data.append("applicantPhoto", applicantPhoto);
//         data.append("aadharFront", aadharFront);
//         data.append("aadharBack", aadharBack);

//         const config = { headers: { Authorization: `Bearer ${loggedUser.token}` } };
        
//         await axios.post(`${ENDPOINT}/api/pcc/apply`, data, config);

//         toast.success("PCC Application Submitted Successfully!");
//         setTimeout(() => { onCancel(); }, 2000);
//     } catch (error) {
//         toast.error(error.response?.data?.message || "Submission failed.");
//     } finally {
//         setLoading(false);
//     }
//   };

//   const inputStyle = "w-full bg-transparent p-2 md:p-3 text-white outline-none text-sm md:text-base font-semibold font-sans tracking-wide placeholder-slate-500";
//   const labelStyle = "text-[10px] text-slate-400 font-extrabold uppercase ml-1 tracking-wider";

//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans text-slate-200">
      
//       {/* ========================================================================= */}
//       {/* LEFT PANE: APPLICATION FORM */}
//       {/* ========================================================================= */}
//       <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
          
//           <div className="bg-slate-800/80 backdrop-blur-md p-5 md:p-8 rounded-t-2xl border-b border-slate-700 flex flex-col md:flex-row items-center justify-between shadow-xl">
//               <div>
//                   <h2 className="text-xl md:text-3xl font-black text-white flex items-center gap-3 tracking-tight">
//                     <FaFileContract className="text-blue-500"/> Police Clearance Certificate
//                   </h2>
//                   <p className="text-slate-400 text-xs mt-1 font-medium">Apply for Background Verification • <span className="text-red-400 font-bold">* Required</span></p>
//               </div>
//           </div>

//           <form onSubmit={handleSubmit} className="bg-slate-900/90 border border-slate-700 border-t-0 rounded-b-2xl p-6 md:p-10 shadow-2xl space-y-8">
            
//             {/* 1. APPLICANT INFO */}
//             <div className="space-y-4">
//                 <h3 className="text-blue-400 text-sm font-bold uppercase tracking-widest border-b border-slate-800 pb-2">1. Personal Information</h3>
                
//                 <div className="flex flex-col md:flex-row gap-6 items-start">
//                     {/* Passport Photo Upload */}
//                     <div className="w-full md:w-32 flex flex-col items-center gap-2">
//                         <label className="w-32 h-32 rounded-xl bg-slate-800 border-2 border-dashed border-slate-600 hover:border-blue-500 flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden group shadow-lg">
//                             {photoPreview ? (
//                                 <img src={photoPreview} className="w-full h-full object-cover" alt="Applicant" />
//                             ) : (
//                                 <>
//                                   <FaCamera className="text-3xl text-slate-500 mb-2 group-hover:text-blue-400 transition-colors" />
//                                   <span className="text-[10px] text-slate-400 font-bold uppercase text-center px-2">Applicant<br/>Photo *</span>
//                                 </>
//                             )}
//                             <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setApplicantPhoto, setPhotoPreview)} className="hidden" />
//                         </label>
//                     </div>

//                     <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
//                         {/* FULL NAME - EDITABLE */}
//                         <div className="md:col-span-2 space-y-1.5">
//                             <label className={labelStyle}>Full Name <span className="text-red-500">*</span></label>
//                             <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all overflow-hidden">
//                                 <div className="pl-3 text-slate-500 text-xs"><FaUser /></div>
//                                 <input name="fullName" value={formData.fullName} onChange={handleChange} className={inputStyle} placeholder="Enter Full Name" required />
//                             </div>
//                         </div>

//                         {/* FATHER'S NAME */}
//                         <div className="md:col-span-2 space-y-1.5">
//                             <label className={labelStyle}>Father's / Guardian's Name <span className="text-red-500">*</span></label>
//                             <div className="flex gap-2">
//                                 <div className="w-24">
//                                    <AnimatedSelect options={titles} value={formData.fatherTitle} onChange={handleChange} name="fatherTitle" label="Title" icon={<FaUserTie size={10}/>} />
//                                 </div>
//                                 <div className="flex-1 flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all">
//                                      <input name="fatherName" value={formData.fatherName} onChange={handleChange} className={inputStyle} placeholder="Full Name" required />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* AGE - EDITABLE */}
//                         <div className="space-y-1.5">
//                             <label className={labelStyle}>Age <span className="text-red-500">*</span></label>
//                             <div>
//                                 <AgeInput name="age" value={formData.age} onChange={handleChange} />
//                             </div>
//                         </div>

//                         {/* GENDER - EDITABLE */}
//                         <div className="space-y-1.5">
//                             <label className={labelStyle}>Gender <span className="text-red-500">*</span></label>
//                             <div>
//                                 <AnimatedSelect options={genders} value={formData.gender} onChange={handleChange} name="gender" icon={<FaVenusMars />} label="Select" />
//                             </div>
//                         </div>

//                         {/* CONTACT - EDITABLE */}
//                         <div className="space-y-1.5">
//                             <label className={labelStyle}>Contact <span className="text-red-500">*</span></label>
//                             <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all">
//                                 <div className="pl-3 text-slate-500 text-xs"><FaPhoneAlt /></div>
//                                 <input name="mobile" value={formData.mobile} onChange={handleChange} className={inputStyle} placeholder="Mobile Number" required />
//                             </div>
//                         </div>

//                         {/* ADDRESS */}
//                         <div className="md:col-span-2 space-y-1.5">
//                             <label className={labelStyle}>Residential Address <span className="text-red-500">*</span></label>
//                             <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all">
//                                 <div className="pl-3 text-slate-500 text-xs"><FaHome /></div>
//                                 <textarea name="address" value={formData.address} onChange={handleChange} className={`${inputStyle} h-12 resize-none`} placeholder="Current Residential Address" required></textarea>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* 2. VERIFICATION DETAILS */}
//             <div className="space-y-4">
//                 <h3 className="text-amber-400 text-sm font-bold uppercase tracking-widest border-b border-slate-800 pb-2">2. Verification Details</h3>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div className="md:col-span-2 space-y-1.5">
//                         <label className={labelStyle}>Purpose of Certificate <span className="text-red-500">*</span></label>
//                         <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-amber-500 transition-all">
//                             <input name="purpose" value={formData.purpose} onChange={handleChange} className={inputStyle} placeholder="e.g. Visa, Employment, Higher Education..." required />
//                         </div>
//                     </div>

//                     <div className="md:col-span-2 space-y-1.5">
//                         <label className={labelStyle}>Assign to Police Station <span className="text-red-500">*</span></label>
//                         <AnimatedSelect options={stationOptions} value={formData.selectedStation} onChange={handleChange} name="selectedStation" label={loadingStations ? "Detecting nearest station..." : "Choose Police Station"} icon={<FaBroadcastTower />} />
//                     </div>

//                     <div className="space-y-1.5">
//                         <label className={labelStyle}>Aadhaar Card (Front) <span className="text-red-500">*</span></label>
//                         <label className="h-32 bg-slate-800/50 border border-dashed border-slate-600 hover:border-amber-500 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden group">
//                              {frontPreview ? <img src={frontPreview} className="w-full h-full object-cover" alt="Front"/> : <div className="text-slate-400 flex flex-col items-center group-hover:text-amber-400"><FaIdCard className="text-2xl mb-2" /><span className="text-[10px] uppercase font-bold">Upload Front</span></div>}
//                              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setAadharFront, setFrontPreview)} className="hidden" />
//                         </label>
//                     </div>

//                     <div className="space-y-1.5">
//                         <label className={labelStyle}>Aadhaar Card (Back) <span className="text-red-500">*</span></label>
//                         <label className="h-32 bg-slate-800/50 border border-dashed border-slate-600 hover:border-amber-500 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden group">
//                              {backPreview ? <img src={backPreview} className="w-full h-full object-cover" alt="Back"/> : <div className="text-slate-400 flex flex-col items-center group-hover:text-amber-400"><FaIdCard className="text-2xl mb-2" /><span className="text-[10px] uppercase font-bold">Upload Back</span></div>}
//                              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setAadharBack, setBackPreview)} className="hidden" />
//                         </label>
//                     </div>
//                 </div>
//             </div>

//             {/* LEGAL CONFIRMATION */}
//             <div className="bg-red-900/10 border border-red-900/30 p-4 rounded-2xl flex items-start gap-4">
//                 <input type="checkbox" id="legalConfirm" checked={isConfirmed} onChange={(e) => setIsConfirmed(e.target.checked)} className="mt-1 w-5 h-5 rounded border-gray-600 text-red-600 focus:ring-red-500 cursor-pointer accent-red-500"/>
//                 <label htmlFor="legalConfirm" className="text-sm text-slate-300 cursor-pointer select-none leading-relaxed">
//                     <span className="text-red-400 font-bold flex items-center gap-2 mb-1"><FaExclamationTriangle /> Legal Declaration</span>
//                     I hereby declare that all the information provided by me in this application is true and correct to the best of my knowledge. If any information is found false, I shall be solely responsible and liable for legal action.
//                 </label>
//             </div>

//             {/* ACTIONS */}
//             <div className="flex flex-col md:flex-row gap-4 pt-4 border-t border-slate-800">
//                 <button type="submit" disabled={loading} className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-xl font-bold text-white shadow-xl transition-all transform hover:scale-[1.01] uppercase tracking-widest text-sm">
//                     {loading ? "Processing Application..." : "Submit PCC Application"}
//                 </button>
//             </div>
//           </form>
//       </motion.div>

//       {/* ========================================================================= */}
//       {/* RIGHT PANE: RECEIVED CERTIFICATES LIST */}
//       {/* ========================================================================= */}
//       <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
//           <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-2xl shadow-xl h-full flex flex-col">
//               <div className="p-5 border-b border-slate-800">
//                   <h3 className="text-white font-black text-lg tracking-wide flex items-center gap-2">
//                       <FaFileDownload className="text-green-400" /> My Certificates
//                   </h3>
//                   <p className="text-xs text-slate-400 mt-1 font-medium">Track and download issued PCCs.</p>
//               </div>
              
//               <div className="p-5 flex-1 overflow-y-auto">
//                   {applications.length === 0 ? (
//                       <div className="flex flex-col items-center justify-center text-center h-40 opacity-50">
//                           <FaClock className="text-4xl text-slate-500 mb-3" />
//                           <p className="text-sm font-bold text-slate-300">No Applications Found</p>
//                           <p className="text-xs text-slate-500 mt-1">Submit the form to request a PCC.</p>
//                       </div>
//                   ) : (
//                       <div className="space-y-4">
//                           {applications.map(app => (
//                               <div key={app._id} className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl relative overflow-hidden group">
//                                   <div className={`absolute top-0 left-0 w-1 h-full ${app.status === 'Approved' ? 'bg-green-500' : app.status === 'Rejected' ? 'bg-red-500' : 'bg-amber-500'}`}></div>
//                                   <div className="flex justify-between items-start mb-2 pl-2">
//                                       <p className="text-sm font-bold text-white uppercase tracking-wider">PCC-{app._id.slice(-6).toUpperCase()}</p>
//                                       <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${app.status === 'Approved' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : app.status === 'Rejected' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
//                                           {app.status}
//                                       </span>
//                                   </div>
//                                   <p className="text-xs text-slate-400 pl-2">Applied for: <span className="text-slate-200">{app.purpose}</span></p>
//                                   <p className="text-[10px] text-slate-500 mt-1 pl-2 font-mono">{new Date(app.createdAt).toLocaleDateString()}</p>
                                  
//                                   {app.status === 'Approved' && (
//                                       <button 
//                                           onClick={() => {
//                                               toast.success("Generating Secure PDF...", { icon: "📄" });
//                                               downloadPCCCertificate(app);
//                                           }}
//                                           className="mt-3 w-full bg-green-600/20 hover:bg-green-600/40 text-green-400 border border-green-500/30 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition flex items-center justify-center gap-2"
//                                       >
//                                           <FaFileDownload /> Download PDF
//                                       </button>
//                                   )}
//                               </div>
//                           ))}
//                       </div>
//                   )}
//               </div>
//           </div>
//       </motion.div>

//     </div>
//   );
// };

// export default PCCDashboard;


















// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from "react-hot-toast";
// import axios from "axios";
// import { 
//   FaUser, FaPhoneAlt, FaIdCard, FaHome, FaUserTie, FaBirthdayCake, 
//   FaVenusMars, FaCamera, FaExclamationTriangle, FaChevronDown, 
//   FaPlus, FaMinus, FaBroadcastTower, FaFileContract, FaFileDownload, FaClock, FaArrowLeft
// } from "react-icons/fa";

// import { downloadPCCCertificate } from "../../utils/generatePCC"; 
// import dashboardBg from '../../assets/dashboard-bg.png'; 

// const ENDPOINT = "http://localhost:5000";

// // --- HELPER: HAVERSINE FORMULA ---
// const calculateDistance = (lat1, lon1, lat2, lon2) => {
//     const R = 6371; 
//     const dLat = (lat2 - lat1) * (Math.PI/180); 
//     const dLon = (lon2 - lon1) * (Math.PI/180); 
//     const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
//               Math.cos(lat1 * (Math.PI/180)) * Math.cos(lat2 * (Math.PI/180)) * Math.sin(dLon/2) * Math.sin(dLon/2); 
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
//     return (R * c).toFixed(1); 
// };

// // --- CUSTOM ANIMATED SELECT COMPONENT ---
// const AnimatedSelect = ({ label, options, value, onChange, name, icon }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (containerRef.current && !containerRef.current.contains(event.target)) setIsOpen(false);
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSelect = (option) => {
//     onChange({ target: { name, value: option } });
//     setIsOpen(false);
//   };

//   return (
//     <div className="relative w-full" ref={containerRef}>
//       <div onClick={() => setIsOpen(!isOpen)} className={`flex items-center bg-slate-800 rounded-xl border ${isOpen ? 'border-blue-500 ring-1 ring-blue-500/50' : 'border-slate-700'} cursor-pointer p-2.5 md:p-3 transition-all hover:border-blue-400`}>
//         <div className="pl-1 md:pl-2 text-slate-500 text-xs md:text-sm">{icon}</div>
//         <div className={`flex-1 ml-2 md:ml-3 text-xs md:text-sm font-bold truncate ${value ? 'text-white' : 'text-slate-400'}`}>{value || label}</div>
//         <FaChevronDown className={`text-slate-500 text-[10px] md:text-xs transition-transform duration-500 ease-in-out ${isOpen ? "rotate-180 text-blue-400" : ""}`} />
//       </div>
//       <AnimatePresence>
//         {isOpen && (
//           <motion.ul
//             initial={{ opacity: 0, height: 0, y: -10 }}
//             animate={{ opacity: 1, height: "auto", y: 0 }}
//             exit={{ opacity: 0, height: 0, y: -10 }}
//             transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }} 
//             className="absolute z-50 mt-2 w-full bg-slate-900/95 backdrop-blur-xl border border-slate-600 rounded-2xl shadow-2xl max-h-60 overflow-y-auto custom-scrollbar overflow-hidden"
//           >
//             {options.map((opt, idx) => (
//               <li key={idx} onClick={() => handleSelect(opt)} className={`px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm cursor-pointer border-b border-slate-800 last:border-none transition-all flex justify-between items-center ${value === opt ? 'bg-blue-600/20 text-blue-300' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
//                 <span className="truncate pr-2">{opt}</span>
//                 {value === opt && <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_cyan] shrink-0"></div>}
//               </li>
//             ))}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// // --- CUSTOM NUMBER INPUT (AGE) ---
// const AgeInput = ({ value, onChange, name }) => {
//   const handleIncrement = () => onChange({ target: { name, value: Number(value) + 1 } });
//   const handleDecrement = () => { if (value > 0) onChange({ target: { name, value: Number(value) - 1 } }); };
//   return (
//     <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 overflow-hidden w-full focus-within:border-blue-500 transition-all">
//       <div className="pl-2 md:pl-3 text-slate-500 text-xs"><FaBirthdayCake /></div>
//       <button type="button" onClick={handleDecrement} className="p-2.5 md:p-3 text-slate-400 hover:text-white bg-slate-700/30 hover:bg-slate-700 transition-colors"><FaMinus size={10} /></button>
//       <input type="number" name={name} value={value} onChange={onChange} className="w-full bg-transparent text-center text-white font-bold font-sans text-xs md:text-sm outline-none appearance-none m-0" placeholder="0" />
//       <button type="button" onClick={handleIncrement} className="p-2.5 md:p-3 text-slate-400 hover:text-white bg-slate-700/30 hover:bg-slate-700 transition-colors"><FaPlus size={10} /></button>
//     </div>
//   );
// };

// const PCCDashboard = () => {
//   const navigate = useNavigate();
//   const loggedUser = JSON.parse(localStorage.getItem("userInfo") || "{}");

//   const [loading, setLoading] = useState(false);
//   const [isConfirmed, setIsConfirmed] = useState(false);
//   const [applications, setApplications] = useState([]); 

//   const [applicantPhoto, setApplicantPhoto] = useState(null);
//   const [photoPreview, setPhotoPreview] = useState(null);
//   const [aadharFront, setAadharFront] = useState(null);
//   const [frontPreview, setFrontPreview] = useState(null);
//   const [aadharBack, setAadharBack] = useState(null);
//   const [backPreview, setBackPreview] = useState(null);

//   const [stationOptions, setStationOptions] = useState([]); 
//   const [loadingStations, setLoadingStations] = useState(true);

//   const initialName = loggedUser?.name || `${loggedUser?.firstName || ''} ${loggedUser?.lastName || ''}`.trim() || "";
//   const initialMobile = loggedUser?.mobile || "";

//   const [formData, setFormData] = useState({
//     fullName: initialName,
//     fatherTitle: "Mr.",
//     fatherName: "",
//     age: loggedUser?.age || "",
//     gender: loggedUser?.gender || "",
//     mobile: initialMobile, 
//     address: loggedUser?.address || "",
//     purpose: "",
//     selectedStation: ""
//   });

//   useEffect(() => {
//     if (loggedUser && Object.keys(loggedUser).length > 0) {
//         setFormData(prev => ({
//             ...prev,
//             fullName: prev.fullName || `${loggedUser.firstName || ''} ${loggedUser.lastName || ''}`.trim(),
//             mobile: prev.mobile || loggedUser.mobile || "",
//             gender: prev.gender || loggedUser.gender || ""
//         }));
//     }
//   }, []);

//   const titles = ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof."];
//   const genders = ["Male", "Female", "Transgender", "Other"];

//   useEffect(() => {
//     const initStations = async () => {
//         try {
//             const { data } = await axios.get(`${ENDPOINT}/api/metadata/all`);
//             const rawStations = data.stations || [];
//             if (navigator.geolocation) {
//                 navigator.geolocation.getCurrentPosition(
//                     (position) => {
//                         const { latitude, longitude } = position.coords;
//                         const stationsWithDist = rawStations.map(st => {
//                             let dist = 9999;
//                             if (st.location && st.location.lat && st.location.lng) {
//                                 dist = parseFloat(calculateDistance(latitude, longitude, parseFloat(st.location.lat), parseFloat(st.location.lng)));
//                             }
//                             return { ...st, distance: dist };
//                         });
//                         stationsWithDist.sort((a, b) => a.distance - b.distance);
//                         const formattedOptions = stationsWithDist.map(st => st.distance < 9000 ? `${st.name} (📍 ${st.distance} km)` : st.name);
//                         setStationOptions(formattedOptions);
//                         if (formattedOptions.length > 0) setFormData(prev => ({ ...prev, selectedStation: formattedOptions[0] }));
//                     },
//                     () => { setStationOptions(rawStations.map(s => s.name)); }
//                 );
//             } else { setStationOptions(rawStations.map(s => s.name)); }
//         } catch (error) { toast.error("Failed to load stations"); } 
//         finally { setLoadingStations(false); }
//     };
//     initStations();
//   }, []);

//   useEffect(() => {
//     const fetchMyApplications = async () => {
//         try {
//             const config = { headers: { Authorization: `Bearer ${loggedUser.token}` } };
//             const { data } = await axios.get(`${ENDPOINT}/api/pcc/my-applications`, config);
//             setApplications(data);
//         } catch (error) {
//             console.error("Failed to fetch applications");
//         }
//     };
//     if (loggedUser?.token) fetchMyApplications();
//   }, [loggedUser?.token]);

//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleFileChange = (e, setFile, setPreview) => {
//     const file = e.target.files[0];
//     if (file) { setFile(file); setPreview(URL.createObjectURL(file)); }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isConfirmed) return toast.error("Agree to the legal declaration.");
//     if (!applicantPhoto || !aadharFront || !aadharBack) return toast.error("Please upload all required photos and ID proofs.");
//     if (!formData.fullName || !formData.age || !formData.gender || !formData.mobile) return toast.error("Please fill all personal details.");
//     if (!formData.purpose || !formData.fatherName || !formData.selectedStation) return toast.error("Please fill all text fields.");

//     setLoading(true);
//     try {
//         const data = new FormData();
//         data.append("userId", loggedUser._id);
//         const cleanStationName = formData.selectedStation.split(' (')[0];
        
//         Object.keys(formData).forEach(key => {
//             if (key === "selectedStation") data.append(key, cleanStationName);
//             else if (key === "fatherName") data.append(key, `${formData.fatherTitle} ${formData.fatherName}`);
//             else data.append(key, formData[key]);
//         });

//         data.append("applicantPhoto", applicantPhoto);
//         data.append("aadharFront", aadharFront);
//         data.append("aadharBack", aadharBack);

//         const config = { headers: { Authorization: `Bearer ${loggedUser.token}` } };
        
//         await axios.post(`${ENDPOINT}/api/pcc/apply`, data, config);

//         toast.success("PCC Application Submitted Successfully!");
//         setTimeout(() => { navigate(-1); }, 2000); 
//     } catch (error) {
//         toast.error(error.response?.data?.message || "Submission failed.");
//     } finally {
//         setLoading(false);
//     }
//   };

//   const inputStyle = "w-full bg-transparent p-2 md:p-3 text-white outline-none text-xs md:text-sm font-semibold font-sans tracking-wide placeholder-slate-500";
//   const labelStyle = "text-[9px] md:text-[10px] text-slate-400 font-extrabold uppercase ml-1 tracking-wider";

//   return (
//     <div className="h-screen w-full font-sans text-slate-200 relative flex flex-col overflow-hidden">
      
//       {/* ✅ BACKGROUND IMAGE */}
//       <div className="absolute inset-0 z-0">
//           <img src={dashboardBg} alt="Background" className="w-full h-full object-cover opacity-80" />
//           <div className="absolute inset-0 bg-[#0f172a]/80"></div> 
//       </div>

//       {/* ✅ FIXED & STICKY HEADER FOR BACK BUTTON */}
//       <div className="relative z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 md:px-8 py-3 md:py-4 flex items-center shadow-md">
//           <button 
//               onClick={() => navigate(-1)} 
//               className="flex items-center gap-2 text-slate-400 hover:text-white font-bold uppercase tracking-widest text-xs md:text-sm transition-all hover:-translate-x-1"
//           >
//               <FaArrowLeft /> Back to Dashboard
//           </button>
//       </div>

//       {/* ✅ SCROLLABLE CONTENT AREA */}
//       <div className="relative z-10 flex-1 overflow-y-auto custom-scrollbar p-3 md:p-8">
//           <div className="max-w-7xl mx-auto">
              
//               <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
                  
//                   {/* ========================================================================= */}
//                   {/* LEFT PANE: APPLICATION FORM */}
//                   {/* ========================================================================= */}
//                   <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
                      
//                       <div className="bg-slate-800/80 backdrop-blur-md p-4 md:p-8 rounded-t-2xl border-b border-slate-700 flex flex-col items-start justify-between shadow-xl">
//                           <h2 className="text-lg md:text-2xl font-black text-white flex items-center gap-2 md:gap-3 tracking-tight">
//                             <FaFileContract className="text-blue-500 shrink-0"/> Police Clearance Certificate
//                           </h2>
//                           <p className="text-slate-400 text-[10px] md:text-xs mt-1 md:mt-2 font-medium">Apply for Background Verification • <span className="text-red-400 font-bold">* Required</span></p>
//                       </div>

//                       <form onSubmit={handleSubmit} className="bg-slate-900/90 border border-slate-700 border-t-0 rounded-b-2xl p-4 md:p-10 shadow-2xl space-y-6 md:space-y-8">
                        
//                         {/* 1. APPLICANT INFO */}
//                         <div className="space-y-4">
//                             <h3 className="text-blue-400 text-xs md:text-sm font-bold uppercase tracking-widest border-b border-slate-800 pb-2">1. Personal Information</h3>
                            
//                             <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center sm:items-start">
//                                 {/* Passport Photo Upload - Centered on mobile */}
//                                 <div className="w-full sm:w-28 md:w-32 flex justify-center sm:block shrink-0">
//                                     <label className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-slate-800 border-2 border-dashed border-slate-600 hover:border-blue-500 flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden group shadow-lg">
//                                         {photoPreview ? (
//                                             <img src={photoPreview} className="w-full h-full object-cover" alt="Applicant" />
//                                         ) : (
//                                             <>
//                                               <FaCamera className="text-xl md:text-3xl text-slate-500 mb-1 md:mb-2 group-hover:text-blue-400 transition-colors" />
//                                               <span className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase text-center px-1">Applicant<br/>Photo *</span>
//                                             </>
//                                         )}
//                                         <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setApplicantPhoto, setPhotoPreview)} className="hidden" />
//                                     </label>
//                                 </div>

//                                 <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
//                                     {/* FULL NAME */}
//                                     <div className="sm:col-span-2 space-y-1.5">
//                                         <label className={labelStyle}>Full Name <span className="text-red-500">*</span></label>
//                                         <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all overflow-hidden">
//                                             <div className="pl-2 md:pl-3 text-slate-500 text-[10px] md:text-xs"><FaUser /></div>
//                                             <input name="fullName" value={formData.fullName} onChange={handleChange} className={inputStyle} placeholder="Enter Full Name" required />
//                                         </div>
//                                     </div>

//                                     {/* FATHER'S NAME */}
//                                     <div className="sm:col-span-2 space-y-1.5">
//                                         <label className={labelStyle}>Father's / Guardian's Name <span className="text-red-500">*</span></label>
//                                         <div className="flex gap-2">
//                                             <div className="w-20 md:w-24 shrink-0">
//                                                <AnimatedSelect options={titles} value={formData.fatherTitle} onChange={handleChange} name="fatherTitle" label="Title" icon={<FaUserTie size={10}/>} />
//                                             </div>
//                                             <div className="flex-1 flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all">
//                                                  <input name="fatherName" value={formData.fatherName} onChange={handleChange} className={inputStyle} placeholder="Full Name" required />
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* AGE */}
//                                     <div className="space-y-1.5">
//                                         <label className={labelStyle}>Age <span className="text-red-500">*</span></label>
//                                         <div>
//                                             <AgeInput name="age" value={formData.age} onChange={handleChange} />
//                                         </div>
//                                     </div>

//                                     {/* GENDER */}
//                                     <div className="space-y-1.5">
//                                         <label className={labelStyle}>Gender <span className="text-red-500">*</span></label>
//                                         <div>
//                                             <AnimatedSelect options={genders} value={formData.gender} onChange={handleChange} name="gender" icon={<FaVenusMars />} label="Select" />
//                                         </div>
//                                     </div>

//                                     {/* CONTACT */}
//                                     <div className="space-y-1.5">
//                                         <label className={labelStyle}>Contact <span className="text-red-500">*</span></label>
//                                         <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all">
//                                             <div className="pl-2 md:pl-3 text-slate-500 text-[10px] md:text-xs"><FaPhoneAlt /></div>
//                                             <input name="mobile" value={formData.mobile} onChange={handleChange} className={inputStyle} placeholder="Mobile Number" required />
//                                         </div>
//                                     </div>

//                                     {/* ADDRESS */}
//                                     <div className="sm:col-span-2 space-y-1.5">
//                                         <label className={labelStyle}>Residential Address <span className="text-red-500">*</span></label>
//                                         <div className="flex items-start bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all pt-2">
//                                             <div className="pl-2 md:pl-3 pt-1 text-slate-500 text-[10px] md:text-xs"><FaHome /></div>
//                                             <textarea name="address" value={formData.address} onChange={handleChange} className={`${inputStyle} pt-0 h-16 resize-none`} placeholder="Current Residential Address" required></textarea>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* 2. VERIFICATION DETAILS */}
//                         <div className="space-y-4">
//                             <h3 className="text-amber-400 text-xs md:text-sm font-bold uppercase tracking-widest border-b border-slate-800 pb-2">2. Verification Details</h3>
                            
//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
//                                 <div className="sm:col-span-2 space-y-1.5">
//                                     <label className={labelStyle}>Purpose of Certificate <span className="text-red-500">*</span></label>
//                                     <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-amber-500 transition-all">
//                                         <input name="purpose" value={formData.purpose} onChange={handleChange} className={inputStyle} placeholder="e.g. Visa, Employment, Higher Education..." required />
//                                     </div>
//                                 </div>

//                                 <div className="sm:col-span-2 space-y-1.5">
//                                     <label className={labelStyle}>Assign to Police Station <span className="text-red-500">*</span></label>
//                                     <AnimatedSelect options={stationOptions} value={formData.selectedStation} onChange={handleChange} name="selectedStation" label={loadingStations ? "Detecting nearest station..." : "Choose Police Station"} icon={<FaBroadcastTower />} />
//                                 </div>

//                                 <div className="space-y-1.5">
//                                     <label className={labelStyle}>Aadhaar Card (Front) <span className="text-red-500">*</span></label>
//                                     <label className="h-24 md:h-32 bg-slate-800/50 border border-dashed border-slate-600 hover:border-amber-500 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden group">
//                                          {frontPreview ? <img src={frontPreview} className="w-full h-full object-cover" alt="Front"/> : <div className="text-slate-400 flex flex-col items-center group-hover:text-amber-400"><FaIdCard className="text-xl md:text-2xl mb-1 md:mb-2" /><span className="text-[9px] md:text-[10px] uppercase font-bold">Upload Front</span></div>}
//                                          <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setAadharFront, setFrontPreview)} className="hidden" />
//                                     </label>
//                                 </div>

//                                 <div className="space-y-1.5">
//                                     <label className={labelStyle}>Aadhaar Card (Back) <span className="text-red-500">*</span></label>
//                                     <label className="h-24 md:h-32 bg-slate-800/50 border border-dashed border-slate-600 hover:border-amber-500 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden group">
//                                          {backPreview ? <img src={backPreview} className="w-full h-full object-cover" alt="Back"/> : <div className="text-slate-400 flex flex-col items-center group-hover:text-amber-400"><FaIdCard className="text-xl md:text-2xl mb-1 md:mb-2" /><span className="text-[9px] md:text-[10px] uppercase font-bold">Upload Back</span></div>}
//                                          <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setAadharBack, setBackPreview)} className="hidden" />
//                                     </label>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* LEGAL CONFIRMATION */}
//                         <div className="bg-red-900/10 border border-red-900/30 p-3 md:p-4 rounded-2xl flex items-start gap-3">
//                             <input type="checkbox" id="legalConfirm" checked={isConfirmed} onChange={(e) => setIsConfirmed(e.target.checked)} className="mt-1 shrink-0 w-4 h-4 md:w-5 md:h-5 rounded border-gray-600 text-red-600 focus:ring-red-500 cursor-pointer accent-red-500"/>
//                             <label htmlFor="legalConfirm" className="text-xs md:text-sm text-slate-300 cursor-pointer select-none leading-relaxed">
//                                 <span className="text-red-400 font-bold flex items-center gap-1 md:gap-2 mb-1"><FaExclamationTriangle /> Legal Declaration</span>
//                                 I hereby declare that all the information provided by me in this application is true and correct to the best of my knowledge. If any information is found false, I shall be solely responsible and liable for legal action.
//                             </label>
//                         </div>

//                         {/* ACTIONS */}
//                         <div className="pt-2 md:pt-4 border-t border-slate-800">
//                             <button type="submit" disabled={loading} className="w-full py-3 md:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-xl font-bold text-white shadow-xl transition-all transform hover:scale-[1.01] uppercase tracking-widest text-xs md:text-sm">
//                                 {loading ? "Processing Application..." : "Submit PCC Application"}
//                             </button>
//                         </div>
//                       </form>
//                   </motion.div>

//                   {/* ========================================================================= */}
//                   {/* RIGHT PANE: RECEIVED CERTIFICATES LIST */}
//                   {/* ========================================================================= */}
//                   <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
//                       <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-2xl shadow-xl h-full flex flex-col min-h-[300px]">
//                           <div className="p-4 md:p-5 border-b border-slate-800">
//                               <h3 className="text-white font-black text-base md:text-lg tracking-wide flex items-center gap-2">
//                                   <FaFileDownload className="text-green-400" /> My Certificates
//                               </h3>
//                               <p className="text-[10px] md:text-xs text-slate-400 mt-1 font-medium">Track and download issued PCCs.</p>
//                           </div>
                          
//                           <div className="p-4 md:p-5 flex-1 overflow-y-auto">
//                               {applications.length === 0 ? (
//                                   <div className="flex flex-col items-center justify-center text-center h-full opacity-50 py-10">
//                                       <FaClock className="text-3xl md:text-4xl text-slate-500 mb-3" />
//                                       <p className="text-xs md:text-sm font-bold text-slate-300">No Applications Found</p>
//                                       <p className="text-[10px] md:text-xs text-slate-500 mt-1">Submit the form to request a PCC.</p>
//                                   </div>
//                               ) : (
//                                   <div className="space-y-3 md:space-y-4">
//                                       {applications.map(app => (
//                                           <div key={app._id} className="bg-slate-800/50 border border-slate-700 p-3 md:p-4 rounded-xl relative overflow-hidden group">
//                                               <div className={`absolute top-0 left-0 w-1 h-full ${app.status === 'Approved' ? 'bg-green-500' : app.status === 'Rejected' ? 'bg-red-500' : 'bg-amber-500'}`}></div>
//                                               <div className="flex justify-between items-start mb-1.5 md:mb-2 pl-2">
//                                                   <p className="text-xs md:text-sm font-bold text-white uppercase tracking-wider">PCC-{app._id.slice(-6).toUpperCase()}</p>
//                                                   <span className={`text-[8px] md:text-[9px] px-2 py-0.5 rounded font-bold uppercase shrink-0 ${app.status === 'Approved' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : app.status === 'Rejected' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
//                                                       {app.status}
//                                                   </span>
//                                               </div>
//                                               <p className="text-[10px] md:text-xs text-slate-400 pl-2 pr-1 truncate">Applied for: <span className="text-slate-200">{app.purpose}</span></p>
//                                               <p className="text-[9px] md:text-[10px] text-slate-500 mt-1 pl-2 font-mono">{new Date(app.createdAt).toLocaleDateString()}</p>
                                              
//                                               {app.status === 'Approved' && (
//                                                   <button 
//                                                       onClick={() => {
//                                                           toast.success("Generating Secure PDF...", { icon: "📄" });
//                                                           downloadPCCCertificate(app);
//                                                       }}
//                                                       className="mt-3 w-full bg-green-600/20 hover:bg-green-600/40 text-green-400 border border-green-500/30 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-widest transition flex items-center justify-center gap-2"
//                                                   >
//                                                       <FaFileDownload /> Download PDF
//                                                   </button>
//                                               )}
//                                           </div>
//                                       ))}
//                                   </div>
//                               )}
//                           </div>
//                       </div>
//                   </motion.div>

//               </div>
//           </div>
//       </div>

//       <style>{`
//           .custom-scrollbar::-webkit-scrollbar { width: 4px; }
//           .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
//           .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(59, 130, 246, 0.3); border-radius: 10px; }
//           .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(59, 130, 246, 0.6); }
//       `}</style>
//     </div>
//   );
// };

// export default PCCDashboard;













import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import axios from "axios";
import { 
  FaUser, FaPhoneAlt, FaIdCard, FaHome, FaUserTie, FaBirthdayCake, 
  FaVenusMars, FaCamera, FaExclamationTriangle, FaChevronDown, 
  FaPlus, FaMinus, FaBroadcastTower, FaFileContract, FaFileDownload, FaClock, FaArrowLeft
} from "react-icons/fa";

import { downloadPCCCertificate } from "../../utils/generatePCC"; 
import dashboardBg from '../../assets/dashboard-bg.png'; 

const ENDPOINT = "http://localhost:5000";

// --- HELPER: HAVERSINE FORMULA ---
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; 
    const dLat = (lat2 - lat1) * (Math.PI/180); 
    const dLon = (lon2 - lon1) * (Math.PI/180); 
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * (Math.PI/180)) * Math.cos(lat2 * (Math.PI/180)) * Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return (R * c).toFixed(1); 
};

// --- CUSTOM ANIMATED SELECT COMPONENT ---
const AnimatedSelect = ({ label, options, value, onChange, name, icon }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange({ target: { name, value: option } });
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <div onClick={() => setIsOpen(!isOpen)} className={`flex items-center bg-slate-800 rounded-xl border ${isOpen ? 'border-blue-500 ring-1 ring-blue-500/50' : 'border-slate-700'} cursor-pointer p-2.5 md:p-3 transition-all hover:border-blue-400`}>
        <div className="pl-1 md:pl-2 text-slate-500 text-xs md:text-sm">{icon}</div>
        <div className={`flex-1 ml-2 md:ml-3 text-xs md:text-sm font-bold truncate ${value ? 'text-white' : 'text-slate-400'}`}>{value || label}</div>
        <FaChevronDown className={`text-slate-500 text-[10px] md:text-xs transition-transform duration-500 ease-in-out ${isOpen ? "rotate-180 text-blue-400" : ""}`} />
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }} 
            className="absolute z-50 mt-2 w-full bg-slate-900/95 backdrop-blur-xl border border-slate-600 rounded-2xl shadow-2xl max-h-60 overflow-y-auto custom-scrollbar overflow-hidden"
          >
            {options.map((opt, idx) => (
              <li key={idx} onClick={() => handleSelect(opt)} className={`px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm cursor-pointer border-b border-slate-800 last:border-none transition-all flex justify-between items-center ${value === opt ? 'bg-blue-600/20 text-blue-300' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
                <span className="truncate pr-2">{opt}</span>
                {value === opt && <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_cyan] shrink-0"></div>}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- CUSTOM NUMBER INPUT (AGE) ---
const AgeInput = ({ value, onChange, name }) => {
  const handleIncrement = () => onChange({ target: { name, value: Number(value) + 1 } });
  const handleDecrement = () => { if (value > 0) onChange({ target: { name, value: Number(value) - 1 } }); };
  return (
    <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 overflow-hidden w-full focus-within:border-blue-500 transition-all">
      <div className="pl-2 md:pl-3 text-slate-500 text-xs"><FaBirthdayCake /></div>
      <button type="button" onClick={handleDecrement} className="p-2.5 md:p-3 text-slate-400 hover:text-white bg-slate-700/30 hover:bg-slate-700 transition-colors"><FaMinus size={10} /></button>
      <input type="number" name={name} value={value} onChange={onChange} className="w-full bg-transparent text-center text-white font-bold font-sans text-xs md:text-sm outline-none appearance-none m-0" placeholder="0" />
      <button type="button" onClick={handleIncrement} className="p-2.5 md:p-3 text-slate-400 hover:text-white bg-slate-700/30 hover:bg-slate-700 transition-colors"><FaPlus size={10} /></button>
    </div>
  );
};

const PCCDashboard = () => {
  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem("userInfo") || "{}");

  const [loading, setLoading] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [applications, setApplications] = useState([]); 

  const [applicantPhoto, setApplicantPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [aadharFront, setAadharFront] = useState(null);
  const [frontPreview, setFrontPreview] = useState(null);
  const [aadharBack, setAadharBack] = useState(null);
  const [backPreview, setBackPreview] = useState(null);

  const [stationOptions, setStationOptions] = useState([]); 
  const [loadingStations, setLoadingStations] = useState(true);

  const initialName = loggedUser?.name || `${loggedUser?.firstName || ''} ${loggedUser?.lastName || ''}`.trim() || "";
  const initialMobile = loggedUser?.mobile || "";

  const [formData, setFormData] = useState({
    fullName: initialName,
    fatherTitle: "Mr.",
    fatherName: "",
    age: loggedUser?.age || "",
    gender: loggedUser?.gender || "",
    mobile: initialMobile, 
    address: loggedUser?.address || "",
    purpose: "",
    selectedStation: ""
  });

  useEffect(() => {
    if (loggedUser && Object.keys(loggedUser).length > 0) {
        setFormData(prev => ({
            ...prev,
            fullName: prev.fullName || `${loggedUser.firstName || ''} ${loggedUser.lastName || ''}`.trim(),
            mobile: prev.mobile || loggedUser.mobile || "",
            gender: prev.gender || loggedUser.gender || ""
        }));
    }
  }, []);

  const titles = ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof."];
  const genders = ["Male", "Female", "Transgender", "Other"];

  useEffect(() => {
    const initStations = async () => {
        try {
            const { data } = await axios.get(`${ENDPOINT}/api/metadata/all`);
            const rawStations = data.stations || [];
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        const stationsWithDist = rawStations.map(st => {
                            let dist = 9999;
                            if (st.location && st.location.lat && st.location.lng) {
                                dist = parseFloat(calculateDistance(latitude, longitude, parseFloat(st.location.lat), parseFloat(st.location.lng)));
                            }
                            return { ...st, distance: dist };
                        });
                        stationsWithDist.sort((a, b) => a.distance - b.distance);
                        const formattedOptions = stationsWithDist.map(st => st.distance < 9000 ? `${st.name} (📍 ${st.distance} km)` : st.name);
                        setStationOptions(formattedOptions);
                        if (formattedOptions.length > 0) setFormData(prev => ({ ...prev, selectedStation: formattedOptions[0] }));
                    },
                    () => { setStationOptions(rawStations.map(s => s.name)); }
                );
            } else { setStationOptions(rawStations.map(s => s.name)); }
        } catch (error) { toast.error("Failed to load stations"); } 
        finally { setLoadingStations(false); }
    };
    initStations();
  }, []);

  useEffect(() => {
    const fetchMyApplications = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${loggedUser.token}` } };
            const { data } = await axios.get(`${ENDPOINT}/api/pcc/my-applications`, config);
            setApplications(data);
        } catch (error) {
            console.error("Failed to fetch applications");
        }
    };
    if (loggedUser?.token) fetchMyApplications();
  }, [loggedUser?.token]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e, setFile, setPreview) => {
    const file = e.target.files[0];
    if (file) { setFile(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConfirmed) return toast.error("Agree to the legal declaration.");
    if (!applicantPhoto || !aadharFront || !aadharBack) return toast.error("Please upload all required photos and ID proofs.");
    if (!formData.fullName || !formData.age || !formData.gender || !formData.mobile) return toast.error("Please fill all personal details.");
    if (!formData.purpose || !formData.fatherName || !formData.selectedStation) return toast.error("Please fill all text fields.");

    setLoading(true);
    try {
        const data = new FormData();
        data.append("userId", loggedUser._id);
        const cleanStationName = formData.selectedStation.split(' (')[0];
        
        Object.keys(formData).forEach(key => {
            if (key === "selectedStation") data.append(key, cleanStationName);
            else if (key === "fatherName") data.append(key, `${formData.fatherTitle} ${formData.fatherName}`);
            else data.append(key, formData[key]);
        });

        data.append("applicantPhoto", applicantPhoto);
        data.append("aadharFront", aadharFront);
        data.append("aadharBack", aadharBack);

        const config = { headers: { Authorization: `Bearer ${loggedUser.token}` } };
        
        await axios.post(`${ENDPOINT}/api/pcc/apply`, data, config);

        toast.success("PCC Application Submitted Successfully!");
        setTimeout(() => { navigate(-1); }, 2000); 
    } catch (error) {
        toast.error(error.response?.data?.message || "Submission failed.");
    } finally {
        setLoading(false);
    }
  };

  const inputStyle = "w-full bg-transparent p-2 md:p-3 text-white outline-none text-xs md:text-sm font-semibold font-sans tracking-wide placeholder-slate-500";
  const labelStyle = "text-[9px] md:text-[10px] text-slate-400 font-extrabold uppercase ml-1 tracking-wider";

  return (
    <div className="h-screen w-full font-sans text-slate-200 relative flex flex-col overflow-hidden">
      
      {/* ✅ ORIGINAL VISIBLE BACKGROUND - WITH FLAT OVERLAY */}
      <div className="fixed inset-0 z-0">
          <img src={dashboardBg} alt="Background" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 "></div> 
      </div>

      {/* ✅ FIXED & STICKY HEADER FOR BACK BUTTON (GLASS EFFECT) */}
      <div className="relative z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 md:px-8 py-3 md:py-4 flex items-center shadow-md">
          <button 
              onClick={() => navigate(-1)} 
              className="flex items-center gap-2 text-slate-400 hover:text-white font-bold uppercase tracking-widest text-xs md:text-sm transition-all hover:-translate-x-1"
          >
              <FaArrowLeft /> Back to Dashboard
          </button>
      </div>

      {/* ✅ SMOOTH SCROLLABLE CONTENT AREA */}
      <div 
        className="relative z-10 flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 scroll-smooth"
        style={{ scrollBehavior: 'smooth' }}
      >
          <div className="max-w-7xl mx-auto">
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* ========================================================================= */}
                  {/* LEFT PANE: APPLICATION FORM */}
                  {/* ========================================================================= */}
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
                      
                      <div className="bg-slate-800/80 backdrop-blur-md p-5 md:p-8 rounded-t-2xl border-b border-slate-700 flex flex-col md:flex-row items-center justify-between shadow-xl">
                          <div>
                              <h2 className="text-xl md:text-3xl font-black text-white flex items-center gap-3 tracking-tight">
                                <FaFileContract className="text-blue-500 shrink-0"/> Police Clearance Certificate
                              </h2>
                              <p className="text-slate-400 text-xs mt-1 font-medium">Apply for Background Verification • <span className="text-red-400 font-bold">* Required</span></p>
                          </div>
                      </div>

                      <form onSubmit={handleSubmit} className="bg-slate-900/90 backdrop-blur-md border border-slate-700 border-t-0 rounded-b-2xl p-6 md:p-10 shadow-2xl space-y-8">
                        
                        {/* 1. APPLICANT INFO */}
                        <div className="space-y-4">
                            <h3 className="text-blue-400 text-xs md:text-sm font-bold uppercase tracking-widest border-b border-slate-800 pb-2">1. Personal Information</h3>
                            
                            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center sm:items-start">
                                {/* Passport Photo Upload - Centered on mobile */}
                                <div className="w-full sm:w-28 md:w-32 flex justify-center sm:block shrink-0">
                                    <label className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-slate-800 border-2 border-dashed border-slate-600 hover:border-blue-500 flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden group shadow-lg">
                                        {photoPreview ? (
                                            <img src={photoPreview} className="w-full h-full object-cover" alt="Applicant" />
                                        ) : (
                                            <>
                                              <FaCamera className="text-xl md:text-3xl text-slate-500 mb-1 md:mb-2 group-hover:text-blue-400 transition-colors" />
                                              <span className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase text-center px-1">Applicant<br/>Photo *</span>
                                            </>
                                        )}
                                        <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setApplicantPhoto, setPhotoPreview)} className="hidden" />
                                    </label>
                                </div>

                                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                                    {/* FULL NAME */}
                                    <div className="sm:col-span-2 space-y-1.5">
                                        <label className={labelStyle}>Full Name <span className="text-red-500">*</span></label>
                                        <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all overflow-hidden">
                                            <div className="pl-2 md:pl-3 text-slate-500 text-[10px] md:text-xs"><FaUser /></div>
                                            <input name="fullName" value={formData.fullName} onChange={handleChange} className={inputStyle} placeholder="Enter Full Name" required />
                                        </div>
                                    </div>

                                    {/* FATHER'S NAME */}
                                    <div className="sm:col-span-2 space-y-1.5">
                                        <label className={labelStyle}>Father's / Guardian's Name <span className="text-red-500">*</span></label>
                                        <div className="flex gap-2">
                                            <div className="w-20 md:w-24 shrink-0">
                                               <AnimatedSelect options={titles} value={formData.fatherTitle} onChange={handleChange} name="fatherTitle" label="Title" icon={<FaUserTie size={10}/>} />
                                            </div>
                                            <div className="flex-1 flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all overflow-hidden">
                                                 <input name="fatherName" value={formData.fatherName} onChange={handleChange} className={inputStyle} placeholder="Full Name" required />
                                            </div>
                                        </div>
                                    </div>

                                    {/* AGE */}
                                    <div className="space-y-1.5">
                                        <label className={labelStyle}>Age <span className="text-red-500">*</span></label>
                                        <div>
                                            <AgeInput name="age" value={formData.age} onChange={handleChange} />
                                        </div>
                                    </div>

                                    {/* GENDER */}
                                    <div className="space-y-1.5">
                                        <label className={labelStyle}>Gender <span className="text-red-500">*</span></label>
                                        <div>
                                            <AnimatedSelect options={genders} value={formData.gender} onChange={handleChange} name="gender" icon={<FaVenusMars />} label="Select" />
                                        </div>
                                    </div>

                                    {/* CONTACT */}
                                    <div className="space-y-1.5">
                                        <label className={labelStyle}>Contact <span className="text-red-500">*</span></label>
                                        <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all overflow-hidden">
                                            <div className="pl-2 md:pl-3 text-slate-500 text-[10px] md:text-xs"><FaPhoneAlt /></div>
                                            <input name="mobile" value={formData.mobile} onChange={handleChange} className={inputStyle} placeholder="Mobile Number" required />
                                        </div>
                                    </div>

                                    {/* ADDRESS */}
                                    <div className="sm:col-span-2 space-y-1.5">
                                        <label className={labelStyle}>Residential Address <span className="text-red-500">*</span></label>
                                        <div className="flex items-start bg-slate-800 rounded-xl border border-slate-700 focus-within:border-blue-500 transition-all pt-2 overflow-hidden">
                                            <div className="pl-2 md:pl-3 pt-1 text-slate-500 text-[10px] md:text-xs"><FaHome /></div>
                                            <textarea name="address" value={formData.address} onChange={handleChange} className={`${inputStyle} pt-0 h-16 resize-none`} placeholder="Current Residential Address" required></textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 2. VERIFICATION DETAILS */}
                        <div className="space-y-4">
                            <h3 className="text-amber-400 text-xs md:text-sm font-bold uppercase tracking-widest border-b border-slate-800 pb-2">2. Verification Details</h3>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                                <div className="sm:col-span-2 space-y-1.5">
                                    <label className={labelStyle}>Purpose of Certificate <span className="text-red-500">*</span></label>
                                    <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 focus-within:border-amber-500 transition-all overflow-hidden">
                                        <input name="purpose" value={formData.purpose} onChange={handleChange} className={inputStyle} placeholder="e.g. Visa, Employment, Higher Education..." required />
                                    </div>
                                </div>

                                <div className="sm:col-span-2 space-y-1.5">
                                    <label className={labelStyle}>Assign to Police Station <span className="text-red-500">*</span></label>
                                    <AnimatedSelect options={stationOptions} value={formData.selectedStation} onChange={handleChange} name="selectedStation" label={loadingStations ? "Detecting nearest station..." : "Choose Police Station"} icon={<FaBroadcastTower />} />
                                </div>

                                <div className="space-y-1.5">
                                    <label className={labelStyle}>Aadhaar Card (Front) <span className="text-red-500">*</span></label>
                                    <label className="h-24 md:h-32 bg-slate-800/50 border border-dashed border-slate-600 hover:border-amber-500 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden group">
                                         {frontPreview ? <img src={frontPreview} className="w-full h-full object-cover" alt="Front"/> : <div className="text-slate-400 flex flex-col items-center group-hover:text-amber-400"><FaIdCard className="text-xl md:text-2xl mb-1 md:mb-2" /><span className="text-[9px] md:text-[10px] uppercase font-bold">Upload Front</span></div>}
                                         <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setAadharFront, setFrontPreview)} className="hidden" />
                                    </label>
                                </div>

                                <div className="space-y-1.5">
                                    <label className={labelStyle}>Aadhaar Card (Back) <span className="text-red-500">*</span></label>
                                    <label className="h-24 md:h-32 bg-slate-800/50 border border-dashed border-slate-600 hover:border-amber-500 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden group">
                                         {backPreview ? <img src={backPreview} className="w-full h-full object-cover" alt="Back"/> : <div className="text-slate-400 flex flex-col items-center group-hover:text-amber-400"><FaIdCard className="text-xl md:text-2xl mb-1 md:mb-2" /><span className="text-[9px] md:text-[10px] uppercase font-bold">Upload Back</span></div>}
                                         <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, setAadharBack, setBackPreview)} className="hidden" />
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* LEGAL CONFIRMATION */}
                        <div className="bg-red-900/10 border border-red-900/30 p-3 md:p-4 rounded-2xl flex items-start gap-3">
                            <input type="checkbox" id="legalConfirm" checked={isConfirmed} onChange={(e) => setIsConfirmed(e.target.checked)} className="mt-1 shrink-0 w-4 h-4 md:w-5 md:h-5 rounded border-gray-600 text-red-600 focus:ring-red-500 cursor-pointer accent-red-500"/>
                            <label htmlFor="legalConfirm" className="text-xs md:text-sm text-slate-300 cursor-pointer select-none leading-relaxed">
                                <span className="text-red-400 font-bold flex items-center gap-1 md:gap-2 mb-1"><FaExclamationTriangle /> Legal Declaration</span>
                                I hereby declare that all the information provided by me in this application is true and correct to the best of my knowledge. If any information is found false, I shall be solely responsible and liable for legal action.
                            </label>
                        </div>

                        {/* ACTIONS */}
                        <div className="pt-2 md:pt-4 border-t border-slate-800">
                            <button type="submit" disabled={loading} className="w-full py-3 md:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-xl font-bold text-white shadow-xl transition-all transform hover:scale-[1.01] uppercase tracking-widest text-xs md:text-sm">
                                {loading ? "Processing Application..." : "Submit PCC Application"}
                            </button>
                        </div>
                      </form>
                  </motion.div>

                  {/* ========================================================================= */}
                  {/* RIGHT PANE: RECEIVED CERTIFICATES LIST */}
                  {/* ========================================================================= */}
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
                      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-2xl shadow-xl h-full flex flex-col min-h-[300px]">
                          <div className="p-4 md:p-5 border-b border-slate-800">
                              <h3 className="text-white font-black text-base md:text-lg tracking-wide flex items-center gap-2">
                                  <FaFileDownload className="text-green-400" /> My Certificates
                              </h3>
                              <p className="text-[10px] md:text-xs text-slate-400 mt-1 font-medium">Track and download issued PCCs.</p>
                          </div>
                          
                          <div className="p-4 md:p-5 flex-1 overflow-y-auto">
                              {applications.length === 0 ? (
                                  <div className="flex flex-col items-center justify-center text-center h-full opacity-50 py-10">
                                      <FaClock className="text-3xl md:text-4xl text-slate-500 mb-3" />
                                      <p className="text-xs md:text-sm font-bold text-slate-300">No Applications Found</p>
                                      <p className="text-[10px] md:text-xs text-slate-500 mt-1">Submit the form to request a PCC.</p>
                                  </div>
                              ) : (
                                  <div className="space-y-3 md:space-y-4">
                                      {applications.map(app => (
                                          <div key={app._id} className="bg-slate-800/50 border border-slate-700 p-3 md:p-4 rounded-xl relative overflow-hidden group">
                                              <div className={`absolute top-0 left-0 w-1 h-full ${app.status === 'Approved' ? 'bg-green-500' : app.status === 'Rejected' ? 'bg-red-500' : 'bg-amber-500'}`}></div>
                                              <div className="flex justify-between items-start mb-1.5 md:mb-2 pl-2">
                                                  <p className="text-xs md:text-sm font-bold text-white uppercase tracking-wider">PCC-{app._id.slice(-6).toUpperCase()}</p>
                                                  <span className={`text-[8px] md:text-[9px] px-2 py-0.5 rounded font-bold uppercase shrink-0 ${app.status === 'Approved' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : app.status === 'Rejected' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                                                      {app.status}
                                                  </span>
                                              </div>
                                              <p className="text-[10px] md:text-xs text-slate-400 pl-2 pr-1 truncate">Applied for: <span className="text-slate-200">{app.purpose}</span></p>
                                              <p className="text-[9px] md:text-[10px] text-slate-500 mt-1 pl-2 font-mono">{new Date(app.createdAt).toLocaleDateString()}</p>
                                              
                                              {app.status === 'Approved' && (
                                                  <button 
                                                      onClick={() => {
                                                          toast.success("Generating Secure PDF...", { icon: "📄" });
                                                          downloadPCCCertificate(app);
                                                      }}
                                                      className="mt-3 w-full bg-green-600/20 hover:bg-green-600/40 text-green-400 border border-green-500/30 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-widest transition flex items-center justify-center gap-2"
                                                  >
                                                      <FaFileDownload /> Download PDF
                                                  </button>
                                              )}
                                          </div>
                                      ))}
                                  </div>
                              )}
                          </div>
                      </div>
                  </motion.div>

              </div>
          </div>
      </div>

      <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 6px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(59, 130, 246, 0.4); border-radius: 10px; }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(59, 130, 246, 0.7); }
      `}</style>
    </div>
  );
};

export default PCCDashboard;