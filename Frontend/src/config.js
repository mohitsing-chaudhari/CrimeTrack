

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