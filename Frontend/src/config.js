

// // ✅ Render Backend URL (Live)
// export const BASE_URL = "http://localhost:5000";

// // ❌ Localhost (Commented out - Jab testing karni ho tab uncomment karein)
// // export const BASE_URL = "// export const BASE_URL = "http://localhost:5000";
// // export const BASE_URL = "http://localhost:5000"; // आपका बैकएंड पोर्ट";



// config.js

// config.js

// React/Vite khud detect karega ki aap local mode mein hain ya live server par
export const BASE_URL = import.meta.env.MODE === 'development'
  ? "http://localhost:5000" // Aapka local backend port
  : "https://crimetrack-api.onrender.com"; // Render backend

// ✅ FEATURE FLAGS: Set COMING_SOON_MODE = false to enable all modules.
// When COMING_SOON_MODE = true, only features set to `true` remain active;
// all other modules show a "Coming Soon" badge and open the Coming Soon page.
export const COMING_SOON_MODE = true;

export const ENABLED_FEATURES = {
  // Active 30% core features
  fileComplaint: true,       // Report a Crime / File Complaint
  myReportedCrimes: true,    // My Reported Crimes & Case File view
  legalAidChatbot: true,     // Legal Aid AI Chatbot
  sosAlert: true,            // Citizen Emergency SOS + Police Emergency Alerts
  policeComplaints: true,    // Police View Complaints & Case Review
  seniorComplaints: true,    // Senior Official Review Complaints & Case File

  // Remaining modules (Coming Soon when COMING_SOON_MODE = true)
  officialNotices: false,
  pcc: false,
  onlineMeetings: false,
  directChat: false,         // Police Connect / Citizen Connect
  trackStatus: false,
  legalDocs: false,
  helpSupport: false,
  fileFir: false,
  criminalHistory: false,
  surveillance: false,
  faceDetection: false,
  seniorManageOfficers: false,
  seniorLiveTracking: false,
  adminPanel: false,
};

export const isFeatureEnabled = (featureKey) => {
  if (!COMING_SOON_MODE) return true;
  if (!featureKey) return true;
  return Boolean(ENABLED_FEATURES[featureKey]);
};