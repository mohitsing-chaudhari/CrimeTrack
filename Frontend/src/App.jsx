
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; // ✅ Imported Here

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window (Shared by everyone)
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {
//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           {/* ✅ LEGAL AID ROUTES (Added BOTH versions to fix black screen) */}
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
          
//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
          
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
          
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
          
//           {/* --- SHARED CHAT --- */}
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />

//           {/* Fallback Routes */}
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* ✅ 404 ERROR PAGE (Agar koi galat link open kare toh ye dikhega) */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;











// import React, { useEffect } from "react"; // ✅ Imported useEffect
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client"; // ✅ Imported socket.io-client
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window (Shared by everyone)
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {

//   // ✅ GLOBAL SOCKET LOGIC (Fix for Status Issue)
//   // This ensures that as long as the website is open, the user is "Online".
//   // When they close the tab, the socket disconnects and Backend marks them "Offline".
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); // Connect to backend
//       socket.emit("register_officer", userInfo._id); // Register presence

//       return () => {
//         socket.disconnect(); // Cleanup on unmount
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
          
//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
          
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
          
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
          
//           {/* --- SHARED CHAT --- */}
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />

//           {/* Fallback Routes */}
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;













// import React, { useEffect } from "react"; // ✅ Imported useEffect
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client"; // ✅ Imported socket.io-client
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // ✅ NEW: Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window (Shared by everyone)
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {

//   // ✅ GLOBAL SOCKET LOGIC (Fix for Status Issue)
//   // This ensures that as long as the website is open, the user is "Online".
//   // When they close the tab, the socket disconnects and Backend marks them "Offline".
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); // Connect to backend
//       socket.emit("register_officer", userInfo._id); // Register presence

//       return () => {
//         socket.disconnect(); // Cleanup on unmount
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
          
//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
          
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />

//           {/* ✅ NEW: ONLINE MEETING ROUTES (Police) */}
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
          
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
          
//           {/* ✅ NEW: ONLINE MEETING ROUTES (Senior - Reusing Police Components) */}
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* ✅ NEW: ACTUAL VIDEO MEETING ROOM (Hidden from Nav) */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />

//           {/* --- SHARED CHAT --- */}
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />

//           {/* Fallback Routes */}
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;










// import React, { useEffect } from "react"; // ✅ Imported useEffect
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client"; // ✅ Imported socket.io-client
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // ✅ NEW: Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window (Shared by everyone)
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {

//   // ✅ GLOBAL SOCKET LOGIC (Fix for Status Issue)
//   // This ensures that as long as the website is open, the user is "Online".
//   // When they close the tab, the socket disconnects and Backend marks them "Offline".
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); // Connect to backend
//       socket.emit("register_officer", userInfo._id); // Register presence

//       return () => {
//         socket.disconnect(); // Cleanup on unmount
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
          
//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
          
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
          
//           {/* ✅ ADDED: Route for Citizen Meeting List (Fixes 404 Error) */}
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />

//           {/* ✅ NEW: ONLINE MEETING ROUTES (Police) */}
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
          
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
          
//           {/* ✅ NEW: ONLINE MEETING ROUTES (Senior - Reusing Police Components) */}
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* ✅ NEW: ACTUAL VIDEO MEETING ROOM (Hidden from Nav) */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />

//           {/* --- SHARED CHAT --- */}
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />

//           {/* Fallback Routes */}
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;






// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // ✅ NEW: Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window (Shared by everyone)
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {

//   // ✅ GLOBAL SOCKET LOGIC (Fix for Status Issue)
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); // Connect to backend
//       socket.emit("register_officer", userInfo._id); // Register presence

//       return () => {
//         socket.disconnect(); // Cleanup on unmount
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
          
//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
          
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
          
//           {/* ✅ ADDED: Route for Citizen Meeting List */}
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />

//           {/* ✅ NEW: ONLINE MEETING ROUTES (Police) - DISTINCT ROUTES */}
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
          
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
          
//           {/* ✅ NEW: ONLINE MEETING ROUTES (Senior) - DISTINCT ROUTES */}
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* ✅ NEW: ACTUAL VIDEO MEETING ROOM */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />

//           {/* --- SHARED CHAT --- */}
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />

//           {/* Fallback Routes */}
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;


















// //changes from 09 feb 
// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; // ✅ NEW: Imported Profile Page

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // ✅ NEW: Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window (Shared by everyone)
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {

//   // ✅ GLOBAL SOCKET LOGIC (Fix for Status Issue)
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); // Connect to backend
//       socket.emit("register_officer", userInfo._id); // Register presence

//       return () => {
//         socket.disconnect(); // Cleanup on unmount
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />

//           {/* ✅ NEW: Profile Page Route (Secure Edit) */}
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
          
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
          
//           {/* ✅ ADDED: Route for Citizen Meeting List */}
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />

//           {/* ✅ NEW: ONLINE MEETING ROUTES (Police) - DISTINCT ROUTES */}
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
          
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
          
//           {/* ✅ NEW: ONLINE MEETING ROUTES (Senior) - DISTINCT ROUTES */}
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* ✅ NEW: ACTUAL VIDEO MEETING ROOM */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />

//           {/* --- SHARED CHAT --- */}
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />

//           {/* Fallback Routes */}
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;

























// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; // ✅ NEW: Imported Admin Dashboard

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES (NEW) --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
          
//           {/* Data Manipulation */}
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
//           <Route path="/admin/data/users" element={<AdminDashboard defaultTab="data_users" />} />
//           <Route path="/admin/data/designations" element={<AdminDashboard defaultTab="data_designations" />} />
//           <Route path="/admin/data/sections" element={<AdminDashboard defaultTab="data_sections" />} />
//           <Route path="/admin/data/stations" element={<AdminDashboard defaultTab="data_stations" />} />

//           {/* Help Section */}
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />

//           {/* Forms Manipulation */}
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* Home Page Section */}
//           <Route path="/admin/home-content" element={<AdminDashboard defaultTab="home_content" />} />

//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* --- SHARED ROUTES --- */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;








// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon";

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; // ✅ Admin Dashboard Shell

// // ✅ Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // ✅ NEW: Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES (Full Structure) --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
          
//           {/* Data Manipulation Main Menu */}
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
          
//           {/* User Data Flow */}
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />

//           {/* ✅ NEW: Dynamic Data Management Pages */}
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />

//           {/* Help Section */}
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />

//           {/* Forms Manipulation */}
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* Home Page Section */}
//           <Route path="/admin/home-content" element={<AdminDashboard defaultTab="home_content" />} />

//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* --- SHARED ROUTES --- */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;



// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; // ✅ Added Navigate
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// // ✅ ADDED MISSING IMPORT
// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-right"
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//           },
//           success: { iconTheme: { primary: '#10B981', secondary: 'white' } },
//           error: { iconTheme: { primary: '#EF4444', secondary: 'white' } },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES (Full Structure) --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
          
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />

//           {/* Data Manipulation Main Menu */}
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
          
//           {/* User Data Flow */}
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />

//           {/* Dynamic Data Management Pages */}
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />

//           {/* Help Section */}
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />

//           {/* Forms Manipulation */}
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* ✅ OFFICIAL DOCUMENTS ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />

//           {/* --- SHARED ROUTES --- */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;
















// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; // ✅ Ensure this is imported
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// // ✅ ADDED MISSING IMPORT
// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       {/* ✅ GLOBAL TOASTER COMPONENT - MUST BE HERE */}
//       <Toaster 
//         position="top-center" // Changed to top-center for better visibility
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES (Full Structure) --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
          
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />

//           {/* Data Manipulation Main Menu */}
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
          
//           {/* User Data Flow */}
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />

//           {/* Dynamic Data Management Pages */}
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />

//           {/* Help Section */}
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />

//           {/* Forms Manipulation */}
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* ✅ OFFICIAL DOCUMENTS ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />

//           {/* --- SHARED ROUTES --- */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;












// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // ✅ NEW: Live Tracking Page
// import LiveTracking from "./pages/LiveTracking";

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// // ✅ ADDED MISSING IMPORT
// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       {/* ✅ GLOBAL TOASTER COMPONENT */}
//       <Toaster 
//         position="top-center" 
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES (Full Structure) --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
          
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />

//           {/* Data Manipulation Main Menu */}
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
          
//           {/* User Data Flow */}
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />

//           {/* Dynamic Data Management Pages */}
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />

//           {/* Help Section */}
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />

//           {/* Forms Manipulation */}
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- MAIN USER DASHBOARD ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/case-review/:id" element={<CaseReview />} />
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />

//           {/* ✅ LIVE TRACKING ROUTE */}
//           <Route path="/police/live-tracking/:id" element={<LiveTracking />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* ✅ OFFICIAL DOCUMENTS ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />

//           {/* --- SHARED ROUTES --- */}
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;











// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; // ✅ Ensure this path is correct
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Live Tracking Page
// import LiveTracking from "./pages/LiveTracking";

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-center" 
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- USER ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           {/* ✅ CASE REVIEW ROUTE - This is correct and works */}
//           <Route path="/case-review/:id" element={<CaseReview />} />
          
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
//           <Route path="/face-detect" element={<FaceDetection />} />
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />
//           <Route path="/police/live-tracking/:id" element={<LiveTracking />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* SHARED ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;










// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Live Tracking Page
// import LiveTracking from "./pages/LiveTracking";

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-center" 
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- USER ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           {/* ✅ CASE REVIEW ROUTE */}
//           <Route path="/case-review/:id" element={<CaseReview />} />
          
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
          
//           {/* ✅ UPDATED: Face Detection Route (Accepts optional ID) */}
//           <Route path="/face-detect/:id?" element={<FaceDetection />} />
          
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />
//           <Route path="/police/live-tracking/:id" element={<LiveTracking />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* SHARED ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;











// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import FaceSearch from "./components/policeDashboard/FaceSearch"; // ✅ IMPORTED NEW COMPONENT
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Live Tracking Page
// import LiveTracking from "./pages/LiveTracking";

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-center" 
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- USER ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           {/* ✅ CASE REVIEW ROUTE */}
//           <Route path="/case-review/:id" element={<CaseReview />} />
          
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
          
//           {/* ✅ UPDATED: Face Detection Route (Accepts optional ID) */}
//           <Route path="/face-detect/:id?" element={<FaceDetection />} />

//           {/* ✅ NEW: Face Search Route (Upload Image -> Search) */}
//           <Route path="/face-search" element={<FaceSearch />} />
          
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />
//           <Route path="/police/live-tracking/:id" element={<LiveTracking />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* SHARED ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;


















// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import FaceSearch from "./components/policeDashboard/FaceSearch";
// // ✅ IMPORTED NEW COMPONENTS FOR PCC
// import AadhaarSearch from "./components/policeDashboard/AadhaarSearch"; 
// import GeneratePCC from "./components/policeDashboard/GeneratePCC"; 
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Live Tracking Page
// import LiveTracking from "./pages/LiveTracking";

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-center" 
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- USER ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           {/* ✅ CASE REVIEW ROUTE */}
//           <Route path="/case-review/:id" element={<CaseReview />} />
          
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
          
//           <Route path="/face-detect/:id?" element={<FaceDetection />} />
//           <Route path="/face-search" element={<FaceSearch />} />
          
//           {/* ✅ NEW PCC MODULE ROUTES */}
//           <Route path="/aadhaar-search" element={<AadhaarSearch />} />
//           <Route path="/generate-pcc/:id" element={<GeneratePCC />} />
          
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />
//           <Route path="/police/live-tracking/:id" element={<LiveTracking />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* SHARED ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;















// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import FaceSearch from "./components/policeDashboard/FaceSearch";

// // ✅ IMPORTED NEW COMPONENTS FOR PCC
// import AadhaarSearch from "./components/policeDashboard/AadhaarSearch"; 
// import GeneratePCC from "./components/policeDashboard/GeneratePCC"; 
// import VerifyPCC from "./pages/VerifyPCC"; // ✅ Added VerifyPCC Import (Make sure the path matches where you saved it)
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // Live Tracking Page
// import LiveTracking from "./pages/LiveTracking";

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-center" 
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- USER ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           {/* ✅ CASE REVIEW ROUTE */}
//           <Route path="/case-review/:id" element={<CaseReview />} />
          
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
          
//           <Route path="/face-detect/:id?" element={<FaceDetection />} />
//           <Route path="/face-search" element={<FaceSearch />} />
          
//           {/* ✅ NEW PCC MODULE ROUTES */}
//           <Route path="/aadhaar-search" element={<AadhaarSearch />} />
//           <Route path="/generate-pcc/:id" element={<GeneratePCC />} />
//           <Route path="/police/pcc-verify/:id" element={<VerifyPCC />} /> {/* ✅ Added VerifyPCC Route */}
          
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />
//           <Route path="/police/live-tracking/:id" element={<LiveTracking />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* SHARED ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;












// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
// import { Toaster } from "react-hot-toast"; 
// import { io } from "socket.io-client";
// import ComingSoon from "./pages/ComingSoon"; 

// // Common Pages
// import Navbar from "./components/Navbar"; 
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import LegalAid from "./pages/LegalAid"; 
// import Profile from "./pages/Profile"; 

// // Dashboards
// import UserDashboard from "./pages/UserDashboard";
// import PoliceDashboard from "./pages/PoliceDashboard";
// import SeniorDashboard from "./pages/SeniorDashboard";
// import AdminDashboard from "./pages/AdminDashboard"; 

// // Admin Specific Pages
// import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
// import AdminUserList from "./pages/admin/AdminUserList";
// import AdminUserProfile from "./pages/admin/AdminUserProfile";

// // Admin Data Management Pages
// import ManageDesignations from "./pages/admin/ManageDesignations";
// import ManageStations from "./pages/admin/ManageStations";
// import ManageSections from "./pages/admin/ManageSections";

// // Senior Dashboard Components
// import SeniorManageOfficers from "./pages/SeniorManageOfficers";
// import SeniorViewComplaints from "./pages/SeniorViewComplaints";
// import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// // Police Dashboard Components
// import FileFIR from "./components/policeDashboard/FileFIR";
// import PastCrimes from "./components/policeDashboard/PastCrimes";
// import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
// import FaceDetection from "./components/policeDashboard/FaceDetection";
// import FaceSearch from "./components/policeDashboard/FaceSearch";

// // ✅ IMPORTED NEW COMPONENTS FOR PCC
// import AadhaarSearch from "./components/policeDashboard/AadhaarSearch"; 
// import GeneratePCC from "./components/policeDashboard/GeneratePCC"; 
// import VerifyPCC from "./pages/VerifyPCC"; 
// import CaseReview from "./components/policeDashboard/CaseReview"; 
// import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
// import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// // ✅ FIX: CORRECTED FOLDER PATH TO "userDashboard"
// import PCCDashboard from "./components/userDashboard/PCCDashboard"; 

// // Live Tracking Page
// import LiveTracking from "./pages/LiveTracking";

// // Online Meeting Components
// import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
// import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
// import MeetingList from "./components/onlineMeeting/MeetingList";
// import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// // User Dashboard Components
// import UserCaseFile from "./pages/UserCaseFile"; 
// import UserChatDashboard from "./pages/UserChatDashboard"; 

// // Chat Window
// import DirectChatWindow from "./pages/DirectChatWindow";

// import NoticeLayout from "./components/common/NoticeLayout"; 

// const App = () => {

//   // Global Socket Logic
//   useEffect(() => {
//     const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
//     if (userInfo && userInfo._id) {
//       const socket = io("http://localhost:5000"); 
//       socket.emit("register_officer", userInfo._id); 

//       return () => {
//         socket.disconnect(); 
//       };
//     }
//   }, []);

//   return (
//     <Router>
//       <Toaster 
//         position="top-center" 
//         reverseOrder={false}
//         toastOptions={{
//           duration: 4000, 
//           style: {
//             background: '#1F2937', 
//             color: '#fff', 
//             padding: '16px',
//             borderRadius: '10px',
//             border: '1px solid #374151',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
//             fontSize: '14px',
//             fontWeight: 'bold',
//           },
//           success: { 
//             iconTheme: { primary: '#10B981', secondary: 'white' },
//             style: { border: '1px solid #10B981' }
//           },
//           error: { 
//             iconTheme: { primary: '#EF4444', secondary: 'white' },
//             style: { border: '1px solid #EF4444' }
//           },
//         }} 
//       />
      
//       <div className="flex flex-col min-h-screen bg-gray-900">
//         <Routes>
//           {/* --- PUBLIC ROUTES --- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
          
//           <Route path="/legal-aid" element={<LegalAid />} />
//           <Route path="/legalaid" element={<LegalAid />} />
//           <Route path="/profile" element={<Profile />} />
          
//           {/* --- 🛡️ ADMIN ROUTES --- */}
//           <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
//           <Route path="/admin/logs" element={<AdminDashboard defaultTab="logs" />} />
//           <Route path="/admin/home_content" element={<AdminDashboard defaultTab="home_content" />} />
//           <Route path="/admin/data" element={<AdminDashboard defaultTab="data" />} />
//           <Route path="/admin/data/users" element={<AdminUserDataMenu />} />
//           <Route path="/admin/data/users/:role" element={<AdminUserList />} />
//           <Route path="/admin/data/users/:role/:id" element={<AdminUserProfile />} />
//           <Route path="/admin/data/designations" element={<ManageDesignations />} />
//           <Route path="/admin/data/sections" element={<ManageSections />} />
//           <Route path="/admin/data/stations" element={<ManageStations />} />
//           <Route path="/admin/help" element={<AdminDashboard defaultTab="help" />} />
//           <Route path="/admin/forms" element={<AdminDashboard defaultTab="forms" />} />
//           <Route path="/admin/forms/signup" element={<AdminDashboard defaultTab="forms_signup" />} />
//           <Route path="/admin/forms/fir" element={<AdminDashboard defaultTab="forms_fir" />} />
//           <Route path="/admin/forms/ncr" element={<AdminDashboard defaultTab="forms_ncr" />} />

//           {/* --- USER ROUTES --- */}
//           <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
//           <Route path="/user/report" element={<UserDashboard defaultTab="report" />} />
//           <Route path="/user/track" element={<UserDashboard defaultTab="status" />} />
//           <Route path="/user/history" element={<UserDashboard defaultTab="my_complaints" />} />
//           <Route path="/user/case-file/:id" element={<UserCaseFile />} />
//           <Route path="/user/messages" element={<UserChatDashboard />} />
//           <Route path="/user/meetings" element={<UserDashboard defaultTab="meetings" />} />
//           <Route path="/apply-pcc" element={<PCCDashboard />} /> 

//           {/* --- POLICE ROUTES --- */}
//           <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
//           <Route path="/police/complaints" element={<PoliceDashboard defaultTab="complaints" />} />
//           <Route path="/police/connect" element={<PoliceConnect />} />
//           <Route path="/police/citizen-connect" element={<CitizenConnect />} />
          
//           {/* ✅ CASE REVIEW ROUTE */}
//           <Route path="/case-review/:id" element={<CaseReview />} />
          
//           <Route path="/file-fir" element={<FileFIR />} />
//           <Route path="/history" element={<PastCrimes />} />
//           <Route path="/suspicious" element={<SuspiciousActivity />} />
          
//           <Route path="/face-detect/:id?" element={<FaceDetection />} />
//           <Route path="/face-search" element={<FaceSearch />} />
          
//           {/* ✅ NEW PCC MODULE ROUTES */}
//           <Route path="/aadhaar-search" element={<AadhaarSearch />} />
//           <Route path="/generate-pcc/:id" element={<GeneratePCC />} />
//           <Route path="/police/pcc-verify/:id" element={<VerifyPCC />} /> 
          
//           <Route path="/police/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/police/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/police/meeting/list" element={<MeetingList />} />
//           <Route path="/police/live-tracking/:id" element={<LiveTracking />} />

//           {/* --- SENIOR ROUTES --- */}
//           <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
//           <Route path="/senior/complaints" element={<SeniorDashboard defaultTab="complaints" />} />
//           <Route path="/senior/case-file/:id" element={<SeniorCaseFile />} />
//           <Route path="/senior/view-complaints" element={<SeniorViewComplaints />} /> 
//           <Route path="/senior/manage-officers" element={<SeniorManageOfficers />} />
//           <Route path="/senior/citizen-connect" element={<CitizenConnect />} />
//           <Route path="/coming-soon" element={<ComingSoon />} />
//           <Route path="/senior/online-meeting" element={<MeetingDashboard />} />
//           <Route path="/senior/meeting/citizen" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/police" element={<ScheduleMeeting />} />
//           <Route path="/senior/meeting/list" element={<MeetingList />} />

//           {/* SHARED ROUTES */}
//           <Route path="/official-docs/:section" element={<NoticeLayout />} />
//           <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />
//           <Route path="/meeting/room/:roomName" element={<JitsiRoom />} />
//           <Route path="/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/citizen/chat/:partnerId" element={<DirectChatWindow />} />
//           <Route path="/track-location" element={<PoliceDashboard />} />
//           <Route path="/contacts" element={<PoliceDashboard />} />

//           {/* 404 ERROR PAGE */}
//           <Route path="*" element={
//             <div className="flex flex-col items-center justify-center min-h-screen text-white">
//               <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
//               <p className="text-gray-400">Please check the URL or go back home.</p>
//             </div>
//           } />
//         </Routes>
//       </div>
//     </Router>
//   );
// };

// export default App;











import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
import { Toaster } from "react-hot-toast"; 
import { io } from "socket.io-client";
import ComingSoon from "./pages/ComingSoon"; 

// Common Pages
import Navbar from "./components/Navbar"; 
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import LegalAid from "./pages/LegalAid"; 
import Profile from "./pages/Profile"; 

// Dashboards
import UserDashboard from "./pages/UserDashboard";
import PoliceDashboard from "./pages/PoliceDashboard";
import SeniorDashboard from "./pages/SeniorDashboard";
import AdminDashboard from "./pages/AdminDashboard"; 

// Admin Specific Pages
import AdminUserDataMenu from "./pages/admin/AdminUserDataMenu";
import AdminUserList from "./pages/admin/AdminUserList";
import AdminUserProfile from "./pages/admin/AdminUserProfile";

// Admin Data Management Pages
import ManageDesignations from "./pages/admin/ManageDesignations";
import ManageStations from "./pages/admin/ManageStations";
import ManageSections from "./pages/admin/ManageSections";
import ManageCrimeTypes from "./pages/admin/ManageCrimeTypes"; // ✅ ADDED: ManageCrimeTypes Import

// Senior Dashboard Components
import SeniorManageOfficers from "./pages/SeniorManageOfficers";
import SeniorViewComplaints from "./pages/SeniorViewComplaints";
import SeniorCaseFile from "./components/policeDashboard/SeniorCaseFile"; 

// Police Dashboard Components
import FileFIR from "./components/policeDashboard/FileFIR";
import PastCrimes from "./components/policeDashboard/PastCrimes";
import SuspiciousActivity from "./components/policeDashboard/SuspiciousActivity";
import FaceDetection from "./components/policeDashboard/FaceDetection";
import FaceSearch from "./components/policeDashboard/FaceSearch";

// ✅ IMPORTED NEW COMPONENTS FOR PCC
import AadhaarSearch from "./components/policeDashboard/AadhaarSearch"; 
import GeneratePCC from "./components/policeDashboard/GeneratePCC"; 
import VerifyPCC from "./pages/VerifyPCC"; 
import CaseReview from "./components/policeDashboard/CaseReview"; 
import PoliceConnect from "./components/policeDashboard/PoliceConnect"; 
import CitizenConnect from "./components/policeDashboard/CitizenConnect"; 

// ✅ FIX: CORRECTED FOLDER PATH TO "userDashboard"
import PCCDashboard from "./components/userDashboard/PCCDashboard"; 

// Live Tracking Page
import LiveTracking from "./pages/LiveTracking";

// Online Meeting Components
import MeetingDashboard from "./components/onlineMeeting/MeetingDashboard";
import ScheduleMeeting from "./components/onlineMeeting/ScheduleMeeting";
import MeetingList from "./components/onlineMeeting/MeetingList";
import JitsiRoom from "./components/onlineMeeting/JitsiRoom";

// User Dashboard Components
import UserCaseFile from "./pages/UserCaseFile"; 
import UserChatDashboard from "./pages/UserChatDashboard"; 

// Chat Window
import DirectChatWindow from "./pages/DirectChatWindow";

import NoticeLayout from "./components/common/NoticeLayout"; 
import { isFeatureEnabled } from "./config";

const FeatureGate = ({ feature, label, children }) =>
  isFeatureEnabled(feature) ? children : <ComingSoon featureName={label} />;

const App = () => {

  // Global Socket Logic
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    
    if (userInfo && userInfo._id) {
      const socket = io("http://localhost:5000"); 
      socket.emit("register_officer", userInfo._id); 

      return () => {
        socket.disconnect(); 
      };
    }
  }, []);

  return (
    <Router>
      <Toaster 
        position="top-center" 
        reverseOrder={false}
        toastOptions={{
          duration: 4000, 
          style: {
            background: '#1F2937', 
            color: '#fff', 
            padding: '16px',
            borderRadius: '10px',
            border: '1px solid #374151',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
            fontSize: '14px',
            fontWeight: 'bold',
          },
          success: { 
            iconTheme: { primary: '#10B981', secondary: 'white' },
            style: { border: '1px solid #10B981' }
          },
          error: { 
            iconTheme: { primary: '#EF4444', secondary: 'white' },
            style: { border: '1px solid #EF4444' }
          },
        }} 
      />
      
      <div className="flex flex-col min-h-screen bg-gray-900">
        <Routes>
          {/* --- PUBLIC ROUTES --- */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/legal-aid" element={<FeatureGate feature="legalAidChatbot" label="Legal Aid Chatbot"><LegalAid /></FeatureGate>} />
          <Route path="/legalaid" element={<FeatureGate feature="legalAidChatbot" label="Legal Aid Chatbot"><LegalAid /></FeatureGate>} />
          <Route path="/profile" element={<Profile />} />
          
          {/* --- 🛡️ ADMIN ROUTES --- */}
          <Route path="/admin" element={<AdminDashboard defaultTab="menu" />} />
          <Route path="/admin/logs" element={<FeatureGate feature="adminPanel" label="System Logs"><AdminDashboard defaultTab="logs" /></FeatureGate>} />
          <Route path="/admin/home_content" element={<FeatureGate feature="adminPanel" label="Home Page Manager"><AdminDashboard defaultTab="home_content" /></FeatureGate>} />
          <Route path="/admin/data" element={<FeatureGate feature="adminPanel" label="Data Manipulation"><AdminDashboard defaultTab="data" /></FeatureGate>} />
          <Route path="/admin/data/users" element={<FeatureGate feature="adminPanel" label="User Data"><AdminUserDataMenu /></FeatureGate>} />
          <Route path="/admin/data/users/:role" element={<FeatureGate feature="adminPanel" label="User Data"><AdminUserList /></FeatureGate>} />
          <Route path="/admin/data/users/:role/:id" element={<FeatureGate feature="adminPanel" label="User Profile"><AdminUserProfile /></FeatureGate>} />
          <Route path="/admin/data/designations" element={<FeatureGate feature="adminPanel" label="Designations"><ManageDesignations /></FeatureGate>} />
          <Route path="/admin/data/sections" element={<FeatureGate feature="adminPanel" label="Legal Sections"><ManageSections /></FeatureGate>} />
          <Route path="/admin/data/stations" element={<FeatureGate feature="adminPanel" label="Police Stations"><ManageStations /></FeatureGate>} />
          <Route path="/admin/data/crimetypes" element={<FeatureGate feature="adminPanel" label="Crime Types"><ManageCrimeTypes /></FeatureGate>} /> {/* ✅ ADDED: Crime Types Route */}
          <Route path="/admin/help" element={<FeatureGate feature="adminPanel" label="Help & Reviews"><AdminDashboard defaultTab="help" /></FeatureGate>} />
          <Route path="/admin/forms" element={<FeatureGate feature="adminPanel" label="Forms Management"><AdminDashboard defaultTab="forms" /></FeatureGate>} />
          <Route path="/admin/forms/signup" element={<FeatureGate feature="adminPanel" label="Forms Management"><AdminDashboard defaultTab="forms_signup" /></FeatureGate>} />
          <Route path="/admin/forms/fir" element={<FeatureGate feature="adminPanel" label="Forms Management"><AdminDashboard defaultTab="forms_fir" /></FeatureGate>} />
          <Route path="/admin/forms/ncr" element={<FeatureGate feature="adminPanel" label="Forms Management"><AdminDashboard defaultTab="forms_ncr" /></FeatureGate>} />

          {/* --- USER ROUTES --- */}
          <Route path="/user" element={<UserDashboard defaultTab="menu" />} />
          <Route path="/user/report" element={<FeatureGate feature="fileComplaint" label="Report a Crime"><UserDashboard defaultTab="report" /></FeatureGate>} />
          <Route path="/user/track" element={<FeatureGate feature="trackStatus" label="Track Status"><UserDashboard defaultTab="status" /></FeatureGate>} />
          <Route path="/user/history" element={<FeatureGate feature="myReportedCrimes" label="My Reported Crimes"><UserDashboard defaultTab="my_complaints" /></FeatureGate>} />
          <Route path="/user/case-file/:id" element={<FeatureGate feature="myReportedCrimes" label="My Reported Crimes"><UserCaseFile /></FeatureGate>} />
          <Route path="/user/messages" element={<FeatureGate feature="directChat" label="Police Connect"><UserChatDashboard /></FeatureGate>} />
          <Route path="/user/meetings" element={<FeatureGate feature="onlineMeetings" label="Online Meetings"><UserDashboard defaultTab="meetings" /></FeatureGate>} />
          <Route path="/apply-pcc" element={<FeatureGate feature="pcc" label="Police Clearance (PCC)"><PCCDashboard /></FeatureGate>} /> 

          {/* --- POLICE ROUTES --- */}
          <Route path="/police" element={<PoliceDashboard defaultTab="menu" />} />
          <Route path="/police/complaints" element={<FeatureGate feature="policeComplaints" label="View Complaints"><PoliceDashboard defaultTab="complaints" /></FeatureGate>} />
          <Route path="/police/connect" element={<FeatureGate feature="directChat" label="Police Connect"><PoliceConnect /></FeatureGate>} />
          <Route path="/police/citizen-connect" element={<FeatureGate feature="directChat" label="Citizen Connect"><CitizenConnect /></FeatureGate>} />
          
          {/* ✅ CASE REVIEW ROUTE */}
          <Route path="/case-review/:id" element={<FeatureGate feature="policeComplaints" label="Case Review"><CaseReview /></FeatureGate>} />
          
          <Route path="/file-fir" element={<FeatureGate feature="fileFir" label="File FIR / NCR"><FileFIR /></FeatureGate>} />
          <Route path="/history" element={<FeatureGate feature="criminalHistory" label="Criminal History"><PastCrimes /></FeatureGate>} />
          <Route path="/suspicious" element={<FeatureGate feature="surveillance" label="Surveillance"><SuspiciousActivity /></FeatureGate>} />
          
          <Route path="/face-detect/:id?" element={<FeatureGate feature="faceDetection" label="Face Detection"><FaceDetection /></FeatureGate>} />
          <Route path="/face-search" element={<FeatureGate feature="faceDetection" label="Face Detection"><FaceSearch /></FeatureGate>} />
          
          {/* ✅ NEW PCC MODULE ROUTES */}
          <Route path="/aadhaar-search" element={<FeatureGate feature="pcc" label="PCC Verification"><AadhaarSearch /></FeatureGate>} />
          <Route path="/generate-pcc/:id" element={<FeatureGate feature="pcc" label="PCC Verification"><GeneratePCC /></FeatureGate>} />
          <Route path="/police/pcc-verify/:id" element={<FeatureGate feature="pcc" label="PCC Verification"><VerifyPCC /></FeatureGate>} /> 
          
          <Route path="/police/online-meeting" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><MeetingDashboard /></FeatureGate>} />
          <Route path="/police/meeting/citizen" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><ScheduleMeeting /></FeatureGate>} />
          <Route path="/police/meeting/police" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><ScheduleMeeting /></FeatureGate>} />
          <Route path="/police/meeting/list" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><MeetingList /></FeatureGate>} />
          <Route path="/police/live-tracking/:id" element={<FeatureGate feature="sosAlert" label="SOS Live Tracking"><LiveTracking /></FeatureGate>} />

          {/* --- SENIOR ROUTES --- */}
          <Route path="/senior" element={<SeniorDashboard defaultTab="menu" />} />
          <Route path="/senior/complaints" element={<FeatureGate feature="seniorComplaints" label="Review Complaints"><SeniorDashboard defaultTab="complaints" /></FeatureGate>} />
          <Route path="/senior/case-file/:id" element={<FeatureGate feature="seniorComplaints" label="Review Complaints"><SeniorCaseFile /></FeatureGate>} />
          <Route path="/senior/view-complaints" element={<FeatureGate feature="seniorComplaints" label="Review Complaints"><SeniorViewComplaints /></FeatureGate>} /> 
          <Route path="/senior/manage-officers" element={<FeatureGate feature="seniorManageOfficers" label="Manage Officers"><SeniorManageOfficers /></FeatureGate>} />
          <Route path="/senior/citizen-connect" element={<FeatureGate feature="directChat" label="Citizen Connect"><CitizenConnect /></FeatureGate>} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="/senior/online-meeting" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><MeetingDashboard /></FeatureGate>} />
          <Route path="/senior/meeting/citizen" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><ScheduleMeeting /></FeatureGate>} />
          <Route path="/senior/meeting/police" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><ScheduleMeeting /></FeatureGate>} />
          <Route path="/senior/meeting/list" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><MeetingList /></FeatureGate>} />

          {/* SHARED ROUTES */}
          <Route path="/official-docs/:section" element={<FeatureGate feature="officialNotices" label="Official Notices"><NoticeLayout /></FeatureGate>} />
          <Route path="/official-docs" element={<Navigate to="/official-docs/inbox" replace />} />
          <Route path="/meeting/room/:roomName" element={<FeatureGate feature="onlineMeetings" label="Online Meeting"><JitsiRoom /></FeatureGate>} />
          <Route path="/chat/:partnerId" element={<FeatureGate feature="directChat" label="Direct Chat"><DirectChatWindow /></FeatureGate>} />
          <Route path="/citizen/chat/:partnerId" element={<FeatureGate feature="directChat" label="Direct Chat"><DirectChatWindow /></FeatureGate>} />
          <Route path="/track-location" element={<PoliceDashboard />} />
          <Route path="/contacts" element={<PoliceDashboard />} />

          {/* 404 ERROR PAGE */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-screen text-white">
              <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
              <p className="text-gray-400">Please check the URL or go back home.</p>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;