// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { FaArrowLeft, FaUserTag, FaSearch, FaFileSignature, FaUser, FaMapMarkerAlt, FaPhoneAlt, FaIdCard } from "react-icons/fa";

// const ENDPOINT = "http://localhost:5000";

// const VerifyPCC = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
//     const [app, setApp] = useState(null);

//     useEffect(() => {
//         const fetchApplication = async () => {
//             try {
//                 const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//                 const { data } = await axios.get(`${ENDPOINT}/api/pcc/station-applications`, config);
//                 const foundApp = data.find(c => c._id === id);
//                 if (foundApp) setApp(foundApp);
//             } catch (error) {
//                 toast.error("Failed to load application.");
//             }
//         };
//         fetchApplication();
//     }, [id]);

//     if (!app) return <div className="h-screen bg-slate-900 flex items-center justify-center text-white">Loading Verification Data...</div>;

//     return (
//         <div className="min-h-screen bg-[#0f172a] text-slate-200 p-4 md:p-8">
//             <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 font-bold uppercase tracking-wider transition-colors">
//                 <FaArrowLeft /> Back to Inbox
//             </button>

//             <div className="max-w-6xl mx-auto">
//                 <div className="bg-slate-800 p-6 border border-slate-700 rounded-t-2xl flex flex-col md:flex-row justify-between items-center gap-4">
//                     <h2 className="text-2xl font-black text-white">PCC Background Verification</h2>
//                     <span className="text-teal-400 font-mono text-sm border border-teal-500/30 px-3 py-1.5 rounded bg-teal-500/10 shadow-inner">
//                         APP ID: #{app._id.slice(-8).toUpperCase()}
//                     </span>
//                 </div>

//                 <div className="bg-slate-900 border border-t-0 border-slate-700 rounded-b-2xl p-6 shadow-2xl grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
//                     {/* LEFT COLUMN: APPLICANT DETAILS */}
//                     <div className="lg:col-span-2 space-y-6">
//                         <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-inner">
//                             <img src={app.applicantPhoto} alt="Applicant" className="w-32 h-32 object-cover rounded-xl shadow-lg border-2 border-slate-600" />
//                             <div className="flex-1 text-center sm:text-left">
//                                 <h4 className="text-2xl font-black text-white mb-2">{app.fullName}</h4>
//                                 <p className="text-sm text-slate-400 mb-1">S/O: {app.fatherName}</p>
//                                 <p className="text-sm text-slate-400 flex justify-center sm:justify-start items-center gap-2"><FaUser className="text-teal-400"/> {app.gender} • {app.age} Years Old</p>
//                             </div>
//                         </div>

//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
//                                 <span className="text-[10px] uppercase text-slate-500 font-bold tracking-widest block mb-1">Contact Details</span>
//                                 <span className="text-base font-bold text-white flex items-center gap-2"><FaPhoneAlt className="text-teal-400"/> {app.mobile}</span>
//                             </div>
//                             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
//                                 <span className="text-[10px] uppercase text-slate-500 font-bold tracking-widest block mb-1">Application Purpose</span>
//                                 <span className="text-base font-bold text-white">{app.purpose}</span>
//                             </div>
//                             <div className="col-span-1 sm:col-span-2 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
//                                 <span className="text-[10px] uppercase text-slate-500 font-bold tracking-widest block mb-1">Residential Address</span>
//                                 <span className="text-base font-bold text-white flex items-center gap-2"><FaMapMarkerAlt className="text-amber-400 shrink-0"/> {app.address}</span>
//                             </div>
//                         </div>

//                         <div>
//                             <span className="text-[10px] uppercase text-slate-500 font-bold tracking-widest block mb-3">Identity Proofs (Aadhaar)</span>
//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                                 <a href={app.aadharFront} target="_blank" rel="noreferrer" className="block border-2 border-slate-700 rounded-xl overflow-hidden hover:border-teal-500 transition-colors shadow-lg">
//                                     <img src={app.aadharFront} className="w-full h-48 object-cover" alt="Front"/>
//                                 </a>
//                                 <a href={app.aadharBack} target="_blank" rel="noreferrer" className="block border-2 border-slate-700 rounded-xl overflow-hidden hover:border-teal-500 transition-colors shadow-lg">
//                                     <img src={app.aadharBack} className="w-full h-48 object-cover" alt="Back"/>
//                                 </a>
//                             </div>
//                         </div>
//                     </div>

//                     {/* RIGHT COLUMN: ACTION BUTTONS */}
//                     <div className="lg:col-span-1 bg-black/40 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4 h-fit shadow-xl">
//                         <h4 className="text-sm font-black text-white uppercase tracking-widest border-b border-slate-700 pb-3 mb-2 flex items-center gap-2">
//                             <FaIdCard className="text-teal-400" /> Actions Required
//                         </h4>
                        
//                         <button onClick={() => navigate("/face-search", { state: { targetImage: app.applicantPhoto } })} className="w-full bg-slate-800 hover:bg-blue-600/20 text-blue-400 hover:border-blue-500 border border-slate-700 py-5 rounded-xl font-bold flex flex-col items-center justify-center gap-3 transition-all group shadow-md hover:-translate-y-1">
//                             <FaUserTag className="text-3xl group-hover:scale-110 transition-transform" />
//                             <span className="text-xs uppercase tracking-widest">1. Scan Face Record</span>
//                         </button>

//                         <button onClick={() => navigate("/aadhaar-search", { state: { targetApp: app } })} className="w-full bg-slate-800 hover:bg-amber-600/20 text-amber-400 hover:border-amber-500 border border-slate-700 py-5 rounded-xl font-bold flex flex-col items-center justify-center gap-3 transition-all group shadow-md hover:-translate-y-1">
//                             <FaSearch className="text-3xl group-hover:scale-110 transition-transform" />
//                             <span className="text-xs uppercase tracking-widest">2. Scan Aadhaar Record</span>
//                         </button>

//                         <div className="my-2 border-t border-slate-700 border-dashed"></div>

//                         <button onClick={() => navigate(`/generate-pcc/${app._id}`)} className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white border border-teal-500 py-6 rounded-xl font-black flex flex-col items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transform hover:-translate-y-1">
//                             <FaFileSignature className="text-4xl" />
//                             <span className="text-sm uppercase tracking-widest">3. Generate Final PCC</span>
//                         </button>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// // export default VerifyPCC;

















// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { motion } from "framer-motion";
// import { FaArrowLeft, FaUserTag, FaSearch, FaFileSignature, FaUser, FaMapMarkerAlt, FaPhoneAlt, FaIdCard, FaSpinner } from "react-icons/fa";

// // ✅ IMPORT THE SAME BACKGROUND AS POLICE DASHBOARD
// import dashboardBg from '../assets/dashboard-bg.png'; // Make sure this path is correct based on your folder structure

// const ENDPOINT = "http://localhost:5000";

// const VerifyPCC = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
//     const [app, setApp] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const fetchApplication = async () => {
//             try {
//                 const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//                 const { data } = await axios.get(`${ENDPOINT}/api/pcc/station-applications`, config);
//                 const foundApp = data.find(c => c._id === id);
//                 if (foundApp) {
//                     setApp(foundApp);
//                 } else {
//                     toast.error("Application not found.");
//                 }
//             } catch (error) {
//                 toast.error("Failed to load application data.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchApplication();
//     }, [id]);

//     if (loading) {
//         return (
//             <div className="h-screen w-screen bg-slate-900 flex flex-col items-center justify-center text-white">
//                 <FaSpinner className="text-4xl text-teal-500 animate-spin mb-4" />
//                 <h2 className="text-xl font-bold tracking-widest uppercase">Fetching Records...</h2>
//             </div>
//         );
//     }

//     if (!app) {
//         return (
//             <div className="h-screen w-screen bg-slate-900 flex flex-col items-center justify-center text-white">
//                 <h2 className="text-2xl font-bold text-red-500 mb-4">Verification Data Unavailable</h2>
//                 <button onClick={() => navigate(-1)} className="px-6 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition">Go Back</button>
//             </div>
//         );
//     }

//     return (
//         <div className="h-screen w-screen flex flex-col font-sans text-slate-200 relative overflow-hidden">
            
//             {/* --- 1. BACKGROUND IMAGE (Same as Police Dashboard) --- */}
//             <div className="fixed inset-0 z-0">
//                 <img src={dashboardBg} alt="Background" className="fixed inset-0 w-full h-full object-cover opacity-80 z-0" />
//                 <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-black/80 to-black/95"></div>
//             </div>

//             {/* --- 2. STICKY TOP HEADER / BACK BUTTON --- */}
//             <div className="w-full bg-slate-900/80 backdrop-blur-xl border-b border-slate-700 p-4 shadow-lg sticky top-0 z-50 flex items-center justify-between">
//                 <button 
//                     onClick={() => navigate(-1)} 
//                     className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-teal-600/20 hover:border-teal-500/50 hover:text-teal-400 border border-slate-600 text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all shadow-md active:scale-95"
//                 >
//                     <FaArrowLeft /> Back to Inbox
//                 </button>
//                 <div className="hidden md:flex items-center gap-2 text-slate-400 text-sm font-mono">
//                     <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse shadow-[0_0_8px_#14b8a6]"></span>
//                     Secure Verification Mode Active
//                 </div>
//             </div>

//             {/* --- 3. SCROLLABLE MAIN CONTENT --- */}
//             <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 relative z-10 w-full">
//                 <motion.div 
//                     initial={{ opacity: 0, y: 20 }} 
//                     animate={{ opacity: 1, y: 0 }} 
//                     transition={{ duration: 0.4 }}
//                     className="max-w-6xl mx-auto pb-10"
//                 >
                    
//                     {/* Content Header */}
//                     <div className="bg-slate-800/80 backdrop-blur-md p-6 border border-slate-700 rounded-t-2xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-xl">
//                         <h2 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
//                             <FaIdCard className="text-teal-400" /> PCC Background Verification
//                         </h2>
//                         <span className="text-teal-400 font-mono font-bold text-sm md:text-base border border-teal-500/30 px-4 py-2 rounded-lg bg-teal-500/10 shadow-inner tracking-widest">
//                             APP ID: #{app._id.slice(-8).toUpperCase()}
//                         </span>
//                     </div>

//                     {/* Content Body Grid */}
//                     <div className="bg-slate-900/70 backdrop-blur-md border border-t-0 border-slate-700 rounded-b-2xl p-6 shadow-2xl grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
//                         {/* LEFT COLUMN: APPLICANT DETAILS */}
//                         <div className="lg:col-span-2 space-y-6">
                            
//                             {/* Profile Header */}
//                             <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-inner">
//                                 <img src={app.applicantPhoto} alt="Applicant" className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)] border-2 border-slate-600" />
//                                 <div className="flex-1 text-center sm:text-left flex flex-col justify-center h-full">
//                                     <h4 className="text-3xl font-black text-white mb-2">{app.fullName}</h4>
//                                     <p className="text-slate-400 mb-1 font-medium">S/O: <span className="text-slate-200">{app.fatherName}</span></p>
//                                     <p className="text-slate-400 flex justify-center sm:justify-start items-center gap-2 font-medium">
//                                         <FaUser className="text-teal-400"/> {app.gender} • {app.age} Years Old
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Details Grid */}
//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                                 <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 hover:border-teal-500/30 transition-colors">
//                                     <span className="text-[10px] uppercase text-teal-400 font-bold tracking-widest block mb-2">Contact Details</span>
//                                     <span className="text-lg font-bold text-white flex items-center gap-3"><FaPhoneAlt className="text-slate-500"/> {app.mobile}</span>
//                                 </div>
//                                 <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 hover:border-teal-500/30 transition-colors">
//                                     <span className="text-[10px] uppercase text-teal-400 font-bold tracking-widest block mb-2">Application Purpose</span>
//                                     <span className="text-lg font-bold text-white">{app.purpose}</span>
//                                 </div>
//                                 <div className="col-span-1 sm:col-span-2 bg-slate-800/50 p-5 rounded-xl border border-slate-700 hover:border-teal-500/30 transition-colors">
//                                     <span className="text-[10px] uppercase text-teal-400 font-bold tracking-widest block mb-2">Residential Address</span>
//                                     <span className="text-base font-bold text-white flex items-start gap-3 leading-relaxed">
//                                         <FaMapMarkerAlt className="text-amber-400 mt-1 shrink-0 text-xl"/> {app.address}
//                                     </span>
//                                 </div>
//                             </div>

//                             {/* Aadhaar Proofs */}
//                             <div className="pt-2">
//                                 <span className="text-xs uppercase text-slate-400 font-bold tracking-widest block mb-3 border-b border-slate-700 pb-2">Identity Proofs (Aadhaar)</span>
//                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                                     <a href={app.aadharFront} target="_blank" rel="noreferrer" className="block relative group rounded-xl overflow-hidden shadow-lg border border-slate-700">
//                                         <div className="absolute inset-0 bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm z-10">
//                                             <span className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-xl">VIEW FULL SCREEN</span>
//                                         </div>
//                                         <img src={app.aadharFront} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500" alt="Aadhaar Front"/>
//                                     </a>
//                                     <a href={app.aadharBack} target="_blank" rel="noreferrer" className="block relative group rounded-xl overflow-hidden shadow-lg border border-slate-700">
//                                         <div className="absolute inset-0 bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm z-10">
//                                             <span className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-xl">VIEW FULL SCREEN</span>
//                                         </div>
//                                         <img src={app.aadharBack} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500" alt="Aadhaar Back"/>
//                                     </a>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* RIGHT COLUMN: ACTION BUTTONS */}
//                         <div className="lg:col-span-1">
//                             <div className="bg-black/60 p-6 rounded-2xl border border-slate-800 flex flex-col gap-5 sticky top-6 shadow-2xl">
//                                 <h4 className="text-sm font-black text-white uppercase tracking-widest border-b border-slate-700 pb-3 mb-1 flex items-center gap-2">
//                                     <FaFileSignature className="text-teal-400 text-lg" /> Verification Actions
//                                 </h4>
                                
//                                 <button onClick={() => navigate("/face-search", { state: { targetImage: app.applicantPhoto } })} className="w-full bg-slate-800 hover:bg-blue-900/40 text-blue-400 hover:text-blue-300 border border-slate-700 hover:border-blue-500 py-6 rounded-xl font-bold flex flex-col items-center justify-center gap-3 transition-all group shadow-md hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:-translate-y-1">
//                                     <FaUserTag className="text-4xl group-hover:scale-110 transition-transform duration-300" />
//                                     <span className="text-xs uppercase tracking-widest">1. Scan Face Record</span>
//                                 </button>

//                                 <button onClick={() => navigate("/aadhaar-search", { state: { targetApp: app } })} className="w-full bg-slate-800 hover:bg-amber-900/40 text-amber-400 hover:text-amber-300 border border-slate-700 hover:border-amber-500 py-6 rounded-xl font-bold flex flex-col items-center justify-center gap-3 transition-all group shadow-md hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:-translate-y-1">
//                                     <FaSearch className="text-4xl group-hover:scale-110 transition-transform duration-300" />
//                                     <span className="text-xs uppercase tracking-widest">2. Scan Aadhaar Record</span>
//                                 </button>

//                                 <div className="my-1 border-t border-slate-700 border-dashed"></div>

//                                 <button onClick={() => navigate(`/generate-pcc/${app._id}`)} className="w-full bg-gradient-to-br from-teal-600 to-emerald-700 hover:from-teal-500 hover:to-emerald-600 text-white border border-teal-500 py-6 rounded-xl font-black flex flex-col items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] transform hover:-translate-y-1">
//                                     <FaFileSignature className="text-5xl drop-shadow-md" />
//                                     <span className="text-sm uppercase tracking-widest drop-shadow-md">3. Generate Final PCC</span>
//                                 </button>
//                             </div>
//                         </div>

//                     </div>
//                 </motion.div>
//             </div>
//         </div>
//     );
// };

// export default VerifyPCC;











import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { FaArrowLeft, FaUserTag, FaSearch, FaFileSignature, FaUser, FaMapMarkerAlt, FaPhoneAlt, FaIdCard, FaSpinner } from "react-icons/fa";

// ✅ IMPORT THE SAME BACKGROUND AS POLICE DASHBOARD
import dashboardBg from '../assets/dashboard-bg.png'; // Make sure this path is correct based on your folder structure

const ENDPOINT = "http://localhost:5000";

const VerifyPCC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
    const [app, setApp] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplication = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                const { data } = await axios.get(`${ENDPOINT}/api/pcc/station-applications`, config);
                const foundApp = data.find(c => c._id === id);
                if (foundApp) {
                    setApp(foundApp);
                } else {
                    toast.error("Application not found.");
                }
            } catch (error) {
                toast.error("Failed to load application data.");
            } finally {
                setLoading(false);
            }
        };
        fetchApplication();
    }, [id]);

    if (loading) {
        return (
            <div className="h-screen w-screen bg-slate-900 flex flex-col items-center justify-center text-white">
                <FaSpinner className="text-4xl text-teal-500 animate-spin mb-4" />
                <h2 className="text-xl font-bold tracking-widest uppercase">Fetching Records...</h2>
            </div>
        );
    }

    if (!app) {
        return (
            <div className="h-screen w-screen bg-slate-900 flex flex-col items-center justify-center text-white">
                <h2 className="text-2xl font-bold text-red-500 mb-4">Verification Data Unavailable</h2>
                <button onClick={() => navigate(-1)} className="px-6 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition">Go Back</button>
            </div>
        );
    }

    return (
        <div className="h-screen w-screen flex flex-col font-sans text-slate-200 relative overflow-hidden">
            
            {/* --- 1. BACKGROUND IMAGE (Same as Police Dashboard) --- */}
            <div className="fixed inset-0 z-0">
                <img src={dashboardBg} alt="Background" className="fixed inset-0 w-full h-full object-cover opacity-80 z-0" />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-black/80 to-black/95"></div>
            </div>

            {/* --- 2. STICKY TOP HEADER / BACK BUTTON --- */}
            <div className="w-full bg-slate-900/80 backdrop-blur-xl border-b border-slate-700 p-4 shadow-lg sticky top-0 z-50 flex items-center justify-between">
                <button 
                    onClick={() => navigate(-1)} 
                    className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-teal-600/20 hover:border-teal-500/50 hover:text-teal-400 border border-slate-600 text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all shadow-md active:scale-95"
                >
                    <FaArrowLeft /> Back to Inbox
                </button>
                <div className="hidden md:flex items-center gap-2 text-slate-400 text-sm font-mono">
                    <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse shadow-[0_0_8px_#14b8a6]"></span>
                    Secure Verification Mode Active
                </div>
            </div>

            {/* --- 3. SCROLLABLE MAIN CONTENT --- */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 relative z-10 w-full">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.4 }}
                    className="max-w-6xl mx-auto pb-10"
                >
                    
                    {/* Content Header */}
                    <div className="bg-slate-800/80 backdrop-blur-md p-6 border border-slate-700 rounded-t-2xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-xl">
                        <h2 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
                            <FaIdCard className="text-teal-400" /> PCC Background Verification
                        </h2>
                        <span className="text-teal-400 font-mono font-bold text-sm md:text-base border border-teal-500/30 px-4 py-2 rounded-lg bg-teal-500/10 shadow-inner tracking-widest">
                            APP ID: #{app._id.slice(-8).toUpperCase()}
                        </span>
                    </div>

                    {/* Content Body Grid */}
                    <div className="bg-slate-900/70 backdrop-blur-md border border-t-0 border-slate-700 rounded-b-2xl p-6 shadow-2xl grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
                        {/* LEFT COLUMN: APPLICANT DETAILS */}
                        <div className="lg:col-span-2 space-y-6">
                            
                            {/* Profile Header */}
                            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-inner">
                                <img src={app.applicantPhoto} alt="Applicant" className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)] border-2 border-slate-600" />
                                <div className="flex-1 text-center sm:text-left flex flex-col justify-center h-full">
                                    <h4 className="text-3xl font-black text-white mb-2">{app.fullName}</h4>
                                    <p className="text-slate-400 mb-1 font-medium">S/O: <span className="text-slate-200">{app.fatherName}</span></p>
                                    <p className="text-slate-400 flex justify-center sm:justify-start items-center gap-2 font-medium">
                                        <FaUser className="text-teal-400"/> {app.gender} • {app.age} Years Old
                                    </p>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 hover:border-teal-500/30 transition-colors">
                                    <span className="text-[10px] uppercase text-teal-400 font-bold tracking-widest block mb-2">Contact Details</span>
                                    <span className="text-lg font-bold text-white flex items-center gap-3"><FaPhoneAlt className="text-slate-500"/> {app.mobile}</span>
                                </div>
                                <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 hover:border-teal-500/30 transition-colors">
                                    <span className="text-[10px] uppercase text-teal-400 font-bold tracking-widest block mb-2">Application Purpose</span>
                                    <span className="text-lg font-bold text-white">{app.purpose}</span>
                                </div>
                                <div className="col-span-1 sm:col-span-2 bg-slate-800/50 p-5 rounded-xl border border-slate-700 hover:border-teal-500/30 transition-colors">
                                    <span className="text-[10px] uppercase text-teal-400 font-bold tracking-widest block mb-2">Residential Address</span>
                                    <span className="text-base font-bold text-white flex items-start gap-3 leading-relaxed">
                                        <FaMapMarkerAlt className="text-amber-400 mt-1 shrink-0 text-xl"/> {app.address}
                                    </span>
                                </div>
                            </div>

                            {/* Aadhaar Proofs */}
                            <div className="pt-2">
                                <span className="text-xs uppercase text-slate-400 font-bold tracking-widest block mb-3 border-b border-slate-700 pb-2">Identity Proofs (Aadhaar)</span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <a href={app.aadharFront} target="_blank" rel="noreferrer" className="block relative group rounded-xl overflow-hidden shadow-lg border border-slate-700">
                                        <div className="absolute inset-0 bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm z-10">
                                            <span className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-xl">VIEW FULL SCREEN</span>
                                        </div>
                                        <img src={app.aadharFront} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500" alt="Aadhaar Front"/>
                                    </a>
                                    <a href={app.aadharBack} target="_blank" rel="noreferrer" className="block relative group rounded-xl overflow-hidden shadow-lg border border-slate-700">
                                        <div className="absolute inset-0 bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm z-10">
                                            <span className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-xl">VIEW FULL SCREEN</span>
                                        </div>
                                        <img src={app.aadharBack} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500" alt="Aadhaar Back"/>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: ACTION BUTTONS */}
                        <div className="lg:col-span-1">
                            <div className="bg-black/60 p-6 rounded-2xl border border-slate-800 flex flex-col gap-5 sticky top-6 shadow-2xl">
                                <h4 className="text-sm font-black text-white uppercase tracking-widest border-b border-slate-700 pb-3 mb-1 flex items-center gap-2">
                                    <FaFileSignature className="text-teal-400 text-lg" /> Verification Actions
                                </h4>
                                
                                {/* ✅ UPDATED: Navigates to existing Face Detect with location.state */}
                                <button 
                                    onClick={() => navigate("/face-detect", { 
                                        state: { 
                                            targetImage: app.applicantPhoto, 
                                            applicantName: app.fullName, 
                                            gender: app.gender, 
                                            age: app.age, 
                                            appId: app._id 
                                        } 
                                    })} 
                                    className="w-full bg-slate-800 hover:bg-blue-900/40 text-blue-400 hover:text-blue-300 border border-slate-700 hover:border-blue-500 py-6 rounded-xl font-bold flex flex-col items-center justify-center gap-3 transition-all group shadow-md hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:-translate-y-1"
                                >
                                    <FaUserTag className="text-4xl group-hover:scale-110 transition-transform duration-300" />
                                    <span className="text-xs uppercase tracking-widest">1. Scan Face Record</span>
                                </button>

                                <button onClick={() => navigate("/aadhaar-search", { state: { targetApp: app } })} className="w-full bg-slate-800 hover:bg-amber-900/40 text-amber-400 hover:text-amber-300 border border-slate-700 hover:border-amber-500 py-6 rounded-xl font-bold flex flex-col items-center justify-center gap-3 transition-all group shadow-md hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:-translate-y-1">
                                    <FaSearch className="text-4xl group-hover:scale-110 transition-transform duration-300" />
                                    <span className="text-xs uppercase tracking-widest">2. Scan Aadhaar Record</span>
                                </button>

                                <div className="my-1 border-t border-slate-700 border-dashed"></div>

                                <button onClick={() => navigate(`/generate-pcc/${app._id}`)} className="w-full bg-gradient-to-br from-teal-600 to-emerald-700 hover:from-teal-500 hover:to-emerald-600 text-white border border-teal-500 py-6 rounded-xl font-black flex flex-col items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] transform hover:-translate-y-1">
                                    <FaFileSignature className="text-5xl drop-shadow-md" />
                                    <span className="text-sm uppercase tracking-widest drop-shadow-md">3. Generate Final PCC</span>
                                </button>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default VerifyPCC;