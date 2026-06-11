// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { FaArrowLeft, FaCheckCircle, FaExclamationTriangle, FaPlus, FaTrash, FaFileSignature, FaUser, FaIdCard } from "react-icons/fa";
// import { motion } from "framer-motion";

// const ENDPOINT = "http://localhost:5000";

// const GeneratePCC = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

//     const [application, setApplication] = useState(null);
//     const [path, setPath] = useState(null); // 'clear' or 'found'
    
//     // Form State
//     const [purpose, setPurpose] = useState("");
//     const [officerRemark, setOfficerRemark] = useState("");
//     const [crimeRecords, setCrimeRecords] = useState([{ date: "", ipcSection: "", remark: "" }]);
//     const [signature, setSignature] = useState(null);
//     const [signaturePreview, setSignaturePreview] = useState(null);
//     const [submitting, setSubmitting] = useState(false);

//     useEffect(() => {
//         const fetchApplication = async () => {
//             try {
//                 const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//                 const { data } = await axios.get(`${ENDPOINT}/api/pcc/station-applications`, config);
//                 const foundApp = data.find(c => c._id === id);
//                 if (foundApp) {
//                     setApplication(foundApp);
//                     setPurpose(foundApp.purpose || "");
//                 }
//             } catch (error) {
//                 toast.error("Failed to load application data.");
//             }
//         };
//         fetchApplication();
//     }, [id]);

//     const handleAddRecord = () => setCrimeRecords([...crimeRecords, { date: "", ipcSection: "", remark: "" }]);
//     const handleRemoveRecord = (index) => setCrimeRecords(crimeRecords.filter((_, i) => i !== index));
//     const handleRecordChange = (index, field, value) => {
//         const newRecords = [...crimeRecords];
//         newRecords[index][field] = value;
//         setCrimeRecords(newRecords);
//     };

//     const handleSignatureChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             setSignature(file);
//             setSignaturePreview(URL.createObjectURL(file));
//         }
//     };

//     // ✅ UPDATED: Real API integration replaces the simulation
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (!signature) return toast.error("Official Signature is mandatory.");
//         if (!purpose) return toast.error("Reason for certification is required.");

//         setSubmitting(true);
//         try {
//             const formData = new FormData();
//             formData.append("path", path);
//             formData.append("purpose", purpose);
//             if (path === 'clear') formData.append("officerRemark", officerRemark);
//             if (path === 'found') formData.append("crimeRecords", JSON.stringify(crimeRecords));
//             formData.append("signature", signature); // The file

//             const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            
//             await axios.put(`${ENDPOINT}/api/pcc/generate/${id}`, formData, config);
            
//             toast.success("Official Certificate Generated Successfully!");
            
//             // Redirect back to Police Dashboard
//             setTimeout(() => {
//                 navigate("/police"); 
//             }, 1500);

//         } catch (error) {
//             toast.error(error.response?.data?.message || "Failed to generate certificate.");
//             setSubmitting(false);
//         }
//     };

//     if (!application) return <div className="h-screen bg-slate-900 flex items-center justify-center text-white">Loading Verification Data...</div>;

//     const inputStyle = "w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-white focus:border-teal-500 outline-none";

//     return (
//         <div className="min-h-screen bg-[#0f172a] text-slate-200 p-4 md:p-8">
//             <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 font-bold uppercase tracking-wider">
//                 <FaArrowLeft /> Back to Inbox
//             </button>

//             <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
//                 <div className="bg-slate-800 p-6 border-b border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
//                     <div className="flex items-center gap-4">
//                         <img src={application.applicantPhoto} alt="Applicant" className="w-16 h-16 rounded-full object-cover border-2 border-slate-600" />
//                         <div>
//                             <h2 className="text-2xl font-black text-white">Generate PCC</h2>
//                             <p className="text-slate-400 text-sm font-medium">Applicant: {application.fullName}</p>
//                         </div>
//                     </div>
//                     <div className="text-right">
//                         <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Application ID</p>
//                         <p className="text-teal-400 font-mono font-bold">{application._id.slice(-8).toUpperCase()}</p>
//                     </div>
//                 </div>

//                 <div className="p-6 md:p-10">
                    
//                     {!path ? (
//                         <div className="text-center py-10">
//                             <h3 className="text-xl font-bold text-white mb-8 uppercase tracking-widest">Select Background Verification Result</h3>
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
//                                 <button 
//                                     onClick={() => setPath('clear')}
//                                     className="bg-slate-800 border border-green-500/50 hover:bg-green-500/10 p-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 group"
//                                 >
//                                     <FaCheckCircle className="text-5xl text-green-500 group-hover:scale-110 transition-transform" />
//                                     <span className="text-lg font-black text-green-400 uppercase tracking-wide">Clean Record</span>
//                                     <span className="text-xs text-slate-400">No Criminal History Found</span>
//                                 </button>
                                
//                                 <button 
//                                     onClick={() => setPath('found')}
//                                     className="bg-slate-800 border border-red-500/50 hover:bg-red-500/10 p-8 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 group"
//                                 >
//                                     <FaExclamationTriangle className="text-5xl text-red-500 group-hover:scale-110 transition-transform" />
//                                     <span className="text-lg font-black text-red-400 uppercase tracking-wide">Record Exists</span>
//                                     <span className="text-xs text-slate-400">History of FIRs Found</span>
//                                 </button>
//                             </div>
//                         </div>
//                     ) : (
//                         <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="space-y-8">
                            
//                             <div className="flex justify-between items-center border-b border-slate-700 pb-4">
//                                 <h3 className={`text-xl font-black uppercase tracking-widest ${path === 'clear' ? 'text-green-400' : 'text-red-400'}`}>
//                                     {path === 'clear' ? 'Issuing Clean PCC' : 'Issuing Flagged PCC'}
//                                 </h3>
//                                 <button type="button" onClick={() => setPath(null)} className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded hover:text-white">Change Path</button>
//                             </div>

//                             {/* COMMON: Purpose */}
//                             <div>
//                                 <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Reason for Certification</label>
//                                 <input value={purpose} onChange={(e) => setPurpose(e.target.value)} className={inputStyle} required />
//                             </div>

//                             {/* PATH A: CLEAR */}
//                             {path === 'clear' && (
//                                 <div>
//                                     <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Official Remark (Optional)</label>
//                                     <textarea 
//                                         value={officerRemark} 
//                                         onChange={(e) => setOfficerRemark(e.target.value)} 
//                                         className={`${inputStyle} h-24 resize-none`} 
//                                         placeholder="e.g. Cleared for Visa application based on station records."
//                                     />
//                                 </div>
//                             )}

//                             {/* PATH B: RECORD EXISTS */}
//                             {path === 'found' && (
//                                 <div className="space-y-4 bg-red-900/10 border border-red-500/20 p-6 rounded-xl">
//                                     <h4 className="text-red-400 font-bold uppercase tracking-widest text-sm mb-4">Add Crime Records</h4>
//                                     {crimeRecords.map((record, index) => (
//                                         <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-slate-900 p-4 rounded-lg border border-slate-700">
//                                             <div className="col-span-1">
//                                                 <label className="block text-[10px] text-slate-400 uppercase mb-1">Date</label>
//                                                 <input type="date" value={record.date} onChange={(e) => handleRecordChange(index, 'date', e.target.value)} className={inputStyle} required />
//                                             </div>
//                                             <div className="col-span-1">
//                                                 <label className="block text-[10px] text-slate-400 uppercase mb-1">IPC Section</label>
//                                                 <input type="text" placeholder="e.g. 420" value={record.ipcSection} onChange={(e) => handleRecordChange(index, 'ipcSection', e.target.value)} className={inputStyle} />
//                                             </div>
//                                             <div className="col-span-2 flex gap-2">
//                                                 <div className="flex-1">
//                                                     <label className="block text-[10px] text-slate-400 uppercase mb-1">Remark</label>
//                                                     <input type="text" placeholder="Details of crime..." value={record.remark} onChange={(e) => handleRecordChange(index, 'remark', e.target.value)} className={inputStyle} required />
//                                                 </div>
//                                                 {crimeRecords.length > 1 && (
//                                                     <button type="button" onClick={() => handleRemoveRecord(index)} className="bg-red-500/20 hover:bg-red-500/40 text-red-500 p-3 rounded-lg transition h-fit mb-[1px]">
//                                                         <FaTrash />
//                                                     </button>
//                                                 )}
//                                             </div>
//                                         </div>
//                                     ))}
//                                     <button type="button" onClick={handleAddRecord} className="flex items-center gap-2 text-red-400 text-xs font-bold hover:text-red-300 transition">
//                                         <FaPlus /> ADD ANOTHER RECORD
//                                     </button>
//                                 </div>
//                             )}

//                             {/* COMMON: Signature */}
//                             <div className="pt-4">
//                                 <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Upload Issuing Officer Signature <span className="text-red-500">*</span></label>
//                                 <div className="flex items-center gap-4">
//                                     <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg border border-slate-600 font-bold text-sm transition flex items-center gap-2">
//                                         <FaFileSignature /> Choose File
//                                         <input type="file" accept="image/*" onChange={handleSignatureChange} className="hidden" />
//                                     </label>
//                                     {signaturePreview && <img src={signaturePreview} alt="Signature" className="h-12 bg-white px-2 rounded border border-slate-500" />}
//                                 </div>
//                             </div>

//                             {/* SUBMIT */}
//                             <div className="pt-8 border-t border-slate-700">
//                                 <button type="submit" disabled={submitting} className={`w-full py-4 text-white font-black uppercase tracking-widest rounded-xl shadow-lg transition-transform transform hover:scale-[1.01] active:scale-95 ${path === 'clear' ? 'bg-gradient-to-r from-green-600 to-emerald-500' : 'bg-gradient-to-r from-red-600 to-rose-500'}`}>
//                                     {submitting ? "GENERATING PDF..." : "GENERATE OFFICIAL CERTIFICATE"}
//                                 </button>
//                             </div>
//                         </motion.form>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default GeneratePCC;



import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FaArrowLeft, FaCheckCircle, FaExclamationTriangle, FaPlus, FaTrash, FaFileSignature, FaUser, FaIdCard, FaChevronDown, FaDatabase } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

// ✅ IMPORT THE BACKGROUND IMAGE
import dashboardBg from '../../assets/dashboard-bg.png'; 

const ENDPOINT = "http://localhost:5000";

const GeneratePCC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};

    const [application, setApplication] = useState(null);
    const [path, setPath] = useState(null); 
    
    // Form State
    const [purpose, setPurpose] = useState("");
    const [officerRemark, setOfficerRemark] = useState("");
    const [crimeRecords, setCrimeRecords] = useState([{ date: "", ipcSection: "", remark: "" }]);
    const [signature, setSignature] = useState(null);
    const [signaturePreview, setSignaturePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    // ✅ STATE FOR IPC SECTIONS
    const [ipcList, setIpcList] = useState([]);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                
                // 1. Fetch Application Data
                const appRes = await axios.get(`${ENDPOINT}/api/pcc/station-applications`, config);
                const foundApp = appRes.data.find(c => c._id === id);
                if (foundApp) {
                    setApplication(foundApp);
                    setPurpose(foundApp.purpose || "");
                }

                // 2. Fetch IPC Sections
                try {
                    const metaRes = await axios.get(`${ENDPOINT}/api/metadata/all`);
                    let fetchedSections = [];
                    
                    if (metaRes.data?.legal?.ipc?.length > 0) fetchedSections.push(...metaRes.data.legal.ipc);
                    if (metaRes.data?.legal?.ncr?.length > 0) fetchedSections.push(...metaRes.data.legal.ncr);
                    
                    if (fetchedSections.length > 0) {
                        setIpcList(fetchedSections);
                    } else {
                        throw new Error("Empty sections from DB"); 
                    }
                } catch (metaErr) {
                    // FALLBACK DATA IF DB IS EMPTY
                    setIpcList([
                        "IPC 302 (Murder)", "IPC 307 (Attempt to Murder)", 
                        "IPC 354 (Assault)", "IPC 376 (Rape)", 
                        "IPC 378 (Theft)", "IPC 390 (Robbery)", 
                        "IPC 420 (Cheating & Fraud)", "IPC 498A (Domestic Violence)"
                    ]);
                }

            } catch (error) {
                toast.error("Failed to load initial data.");
            }
        };
        fetchInitialData();
    }, [id]);

    const handleAddRecord = () => setCrimeRecords([...crimeRecords, { date: "", ipcSection: "", remark: "" }]);
    const handleRemoveRecord = (index) => setCrimeRecords(crimeRecords.filter((_, i) => i !== index));
    
    const handleRecordChange = (index, field, value) => {
        const newRecords = [...crimeRecords];
        newRecords[index][field] = value;
        setCrimeRecords(newRecords);
    };

    const handleSignatureChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSignature(file);
            setSignaturePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!signature) return toast.error("Official Signature is mandatory.");
        if (!purpose) return toast.error("Reason for certification is required.");

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append("path", path);
            formData.append("purpose", purpose);
            if (path === 'clear') formData.append("officerRemark", officerRemark);
            if (path === 'found') formData.append("crimeRecords", JSON.stringify(crimeRecords));
            formData.append("signature", signature);

            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            
            await axios.put(`${ENDPOINT}/api/pcc/generate/${id}`, formData, config);
            
            toast.success("Official Certificate Generated Successfully!");
            
            setTimeout(() => navigate("/police"), 1500);

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to generate certificate.");
            setSubmitting(false);
        }
    };

    if (!application) return <div className="h-screen bg-slate-900 flex items-center justify-center text-white font-mono uppercase tracking-widest animate-pulse">Loading Verification Data...</div>;

    const inputStyle = "w-full bg-slate-800/80 backdrop-blur-sm border border-slate-600 rounded-lg p-3 text-white focus:border-teal-500 outline-none transition-all";

    return (
        <div className="min-h-screen font-sans text-slate-200 relative overflow-hidden flex flex-col">
            
            {/* ✅ BACKGROUND IMAGE LAYER */}
            <div className="fixed inset-0 z-0">
                <img src={dashboardBg} alt="Background" className="fixed inset-0 w-full h-full object-cover opacity-80 z-0" />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-black/80 to-[#0a192f]/95"></div>
            </div>

            {/* ✅ Removed Global Overlay from here, moved it inside the Dropdown logic to fix the scroll bug */}

            <div className="relative z-10 flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8">
                <div className="max-w-5xl mx-auto">
                    
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-teal-400 mb-6 font-bold uppercase tracking-wider transition-all hover:-translate-x-1">
                        <FaArrowLeft /> Back to Inbox
                    </button>

                    <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                        
                        {/* Header */}
                        <div className="bg-[#0a192f]/80 p-6 border-b border-cyan-500/20 flex flex-col md:flex-row justify-between items-center gap-4 shadow-lg rounded-t-2xl">
                            <div className="flex items-center gap-5">
                                <img src={application.applicantPhoto} alt="Applicant" className="w-16 h-16 rounded-full object-cover border-2 border-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.3)]" />
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase tracking-widest drop-shadow-md">Generate PCC</h2>
                                    <p className="text-teal-400 text-sm font-bold flex items-center gap-2 mt-1">
                                        <FaUser /> Applicant: <span className="text-slate-200 font-medium">{application.fullName}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="text-right bg-black/40 px-4 py-2 rounded-xl border border-slate-700/50">
                                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Application ID</p>
                                <p className="text-teal-400 font-mono font-bold text-lg">{application._id.slice(-8).toUpperCase()}</p>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-6 md:p-10 relative">
                            {!path ? (
                                <div className="text-center py-10">
                                    <h3 className="text-xl font-bold text-white mb-8 uppercase tracking-widest drop-shadow-md">Select Background Verification Result</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                                        <button 
                                            onClick={() => setPath('clear')}
                                            className="bg-slate-800/80 backdrop-blur-md border-2 border-green-500/40 hover:border-green-500 hover:bg-green-500/10 p-8 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.2)] group"
                                        >
                                            <FaCheckCircle className="text-6xl text-green-500 group-hover:scale-110 transition-transform drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                                            <span className="text-xl font-black text-green-400 uppercase tracking-widest">Clean Record</span>
                                            <span className="text-xs text-slate-400 font-medium">No Criminal History Found</span>
                                        </button>
                                        
                                        <button 
                                            onClick={() => setPath('found')}
                                            className="bg-slate-800/80 backdrop-blur-md border-2 border-red-500/40 hover:border-red-500 hover:bg-red-500/10 p-8 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)] group"
                                        >
                                            <FaExclamationTriangle className="text-6xl text-red-500 group-hover:scale-110 transition-transform drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
                                            <span className="text-xl font-black text-red-400 uppercase tracking-widest">Record Exists</span>
                                            <span className="text-xs text-slate-400 font-medium">History of FIRs Found</span>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="space-y-8">
                                    
                                    <div className="flex justify-between items-center border-b border-slate-700/50 pb-4">
                                        <h3 className={`text-xl font-black uppercase tracking-widest flex items-center gap-3 ${path === 'clear' ? 'text-green-400' : 'text-red-400'}`}>
                                            {path === 'clear' ? <FaCheckCircle /> : <FaExclamationTriangle />}
                                            {path === 'clear' ? 'Issuing Clean PCC' : 'Issuing Flagged PCC'}
                                        </h3>
                                        <button type="button" onClick={() => setPath(null)} className="text-xs font-bold uppercase tracking-wider bg-slate-800 border border-slate-600 text-slate-300 px-4 py-2 rounded-lg hover:text-white hover:bg-slate-700 transition">Change Path</button>
                                    </div>

                                    {/* Purpose */}
                                    <div className="bg-black/30 p-5 rounded-xl border border-slate-700/50">
                                        <label className="block text-xs font-bold text-teal-400 uppercase tracking-widest mb-2">Reason for Certification</label>
                                        <input value={purpose} onChange={(e) => setPurpose(e.target.value)} className={inputStyle} required placeholder="e.g., Job Employment, Visa..." />
                                    </div>

                                    {/* PATH A: CLEAR */}
                                    {path === 'clear' && (
                                        <div className="bg-black/30 p-5 rounded-xl border border-slate-700/50">
                                            <label className="block text-xs font-bold text-teal-400 uppercase tracking-widest mb-2">Official Remark (Optional)</label>
                                            <textarea 
                                                value={officerRemark} 
                                                onChange={(e) => setOfficerRemark(e.target.value)} 
                                                className={`${inputStyle} h-24 resize-none`} 
                                                placeholder="e.g. Applicant cleared background check successfully..."
                                            />
                                        </div>
                                    )}

                                    {/* PATH B: RECORD EXISTS */}
                                    {path === 'found' && (
                                        <div className="space-y-4 bg-red-950/20 border border-red-500/30 p-6 rounded-2xl shadow-inner">
                                            <h4 className="text-red-400 font-black uppercase tracking-widest text-sm mb-4 flex items-center gap-2 border-b border-red-900/50 pb-2">
                                                <FaDatabase /> Enter Criminal Records
                                            </h4>
                                            
                                            {crimeRecords.map((record, index) => (
                                                <div 
                                                    key={index} 
                                                    // Dynamic z-index so the active dropdown overlays everything
                                                    className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-[#0a192f]/60 p-5 rounded-xl border border-slate-700/50 relative shadow-lg"
                                                    style={{ zIndex: activeDropdown === index ? 50 : 10 }}
                                                >
                                                    <div className="col-span-1 relative">
                                                        <label className="block text-[10px] text-slate-400 font-bold tracking-widest uppercase mb-1">Date of Crime</label>
                                                        <input 
                                                            type="date" 
                                                            value={record.date} 
                                                            onChange={(e) => handleRecordChange(index, 'date', e.target.value)} 
                                                            className={`${inputStyle} [color-scheme:dark]`} 
                                                            required 
                                                        />
                                                    </div>
                                                    
                                                    {/* ✅ ANIMATED IPC DROPDOWN - FULLY FIXED */}
                                                    <div className="col-span-1 relative">
                                                        <label className="block text-[10px] text-slate-400 font-bold tracking-widest uppercase mb-1">IPC Section</label>
                                                        <div 
                                                            className={`${inputStyle} cursor-pointer flex justify-between items-center select-none bg-slate-900`}
                                                            onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                                                        >
                                                            <span className={record.ipcSection ? 'text-white' : 'text-slate-500'}>
                                                                {record.ipcSection || "Select IPC..."}
                                                            </span>
                                                            <FaChevronDown className={`text-slate-400 transition-transform duration-300 ${activeDropdown === index ? 'rotate-180 text-teal-400' : ''}`} />
                                                        </div>

                                                        {/* Dropdown Menu Layer */}
                                                        <AnimatePresence>
                                                            {activeDropdown === index && (
                                                                <>
                                                                    {/* LOCAL OVERLAY: Blocks clicks behind it but ONLY active when dropdown is open */}
                                                                    <div 
                                                                        className="fixed inset-0 z-40 cursor-default" 
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setActiveDropdown(null);
                                                                        }} 
                                                                    />
                                                                    
                                                                    {/* THE ACTUAL DROPDOWN LIST */}
                                                                    <motion.div
                                                                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                                        exit={{ opacity: 0, y: -15, scale: 0.95 }}
                                                                        transition={{ duration: 0.3, ease: "easeOut" }} // SMOOTH & SLOW ANIMATION
                                                                        className="absolute top-[calc(100%+8px)] left-0 w-full bg-[#050b14] border border-teal-500/50 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-h-60 overflow-y-auto overscroll-contain custom-scrollbar z-50 flex flex-col"
                                                                    >
                                                                        {ipcList.length > 0 ? ipcList.map((sec, i) => (
                                                                            <div 
                                                                                key={i} 
                                                                                className="p-4 text-sm text-slate-300 font-medium hover:bg-teal-500/20 hover:text-teal-300 cursor-pointer transition-colors border-b border-white/5 last:border-0"
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    handleRecordChange(index, 'ipcSection', sec);
                                                                                    setActiveDropdown(null);
                                                                                }}
                                                                            >
                                                                                {sec}
                                                                            </div>
                                                                        )) : (
                                                                            <div className="p-4 text-sm text-slate-500 italic text-center">Loading Sections...</div>
                                                                        )}
                                                                    </motion.div>
                                                                </>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>

                                                    <div className="col-span-2 flex gap-3">
                                                        <div className="flex-1">
                                                            <label className="block text-[10px] text-slate-400 font-bold tracking-widest uppercase mb-1">Crime Description</label>
                                                            <input type="text" placeholder="Details of the offense..." value={record.remark} onChange={(e) => handleRecordChange(index, 'remark', e.target.value)} className={inputStyle} required />
                                                        </div>
                                                        {crimeRecords.length > 1 && (
                                                            <button type="button" onClick={() => handleRemoveRecord(index)} className="bg-red-500/10 border border-red-500/30 hover:bg-red-500 hover:text-white text-red-500 px-4 rounded-xl transition-all shadow-md h-[46px] mb-[2px]">
                                                                <FaTrash />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                            <button type="button" onClick={handleAddRecord} className="flex items-center justify-center gap-2 bg-red-900/40 hover:bg-red-900/60 border border-red-500/30 text-red-300 text-xs font-bold tracking-widest px-6 py-3 rounded-xl transition-all shadow-md w-full">
                                                <FaPlus /> ADD ANOTHER RECORD
                                            </button>
                                        </div>
                                    )}

                                    {/* Signature */}
                                    <div className="bg-black/30 p-5 rounded-xl border border-slate-700/50">
                                        <label className="block text-xs font-bold text-teal-400 uppercase tracking-widest mb-3">Upload Issuing Officer Signature <span className="text-red-500">*</span></label>
                                        <div className="flex items-center gap-4">
                                            <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl border border-slate-600 font-bold text-sm transition-all shadow-md flex items-center gap-2">
                                                <FaFileSignature className="text-teal-400" /> Choose File
                                                <input type="file" accept="image/*" onChange={handleSignatureChange} className="hidden" />
                                            </label>
                                            {signaturePreview && (
                                                <motion.img initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={signaturePreview} alt="Signature" className="h-14 bg-white/90 px-3 py-1 rounded-xl border-2 border-teal-500 shadow-lg object-contain" />
                                            )}
                                        </div>
                                    </div>

                                    {/* SUBMIT BUTTON */}
                                    <div className="pt-4 border-t border-slate-700/50">
                                        <button type="submit" disabled={submitting} className={`w-full py-5 text-white font-black uppercase tracking-widest rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-all transform hover:scale-[1.01] active:scale-95 flex justify-center items-center gap-3 ${path === 'clear' ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 border border-teal-400' : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 border border-red-400'}`}>
                                            {submitting ? "GENERATING SECURE PDF..." : "GENERATE OFFICIAL CERTIFICATE"}
                                        </button>
                                    </div>

                                </motion.form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(20,184,166,0.3); border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(20,184,166,0.8); }
            `}</style>
        </div>
    );
};

export default GeneratePCC;