const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Station = require('./models/Station');
const Designation = require('./models/Designation');
const LegalSection = require('./models/LegalSection');

dotenv.config();

// --- DATA FROM YOUR MOCK DATA FILE ---
const seniorDesignations = [
  "Director General of Police (DGP)", "Additional Director General of Police (ADGP)",
  "Inspector General of Police (IGP)", "Deputy Inspector General of Police (DIG)",
  "Superintendent of Police (SP)", "Additional Superintendent of Police (ASP)"
];

const regularDesignations = [
  "Deputy Superintendent of Police (DSP)", "Inspector", "Sub-Inspector (SI)",
  "Assistant Sub-Inspector (ASI)", "Head Constable", "Constable"
];

const policeStations = [
  { name: "Shivajinagar Police Station", city: "Shivajinagar", district: "Pune", location: { lat: 18.5362, lng: 73.8478, address: "FC Road, Shivajinagar, Pune, Maharashtra 411005" } },
  { name: "Deccan Gymkhana Police Station", city: "Deccan Gymkhana", district: "Pune", location: { lat: 18.5139, lng: 73.8405, address: "Prabhat Road, Deccan Gymkhana, Pune, Maharashtra 411004" } },
  { name: "Vishrambaug Police Station", city: "Sadashiv Peth", district: "Pune", location: { lat: 18.5144, lng: 73.8542, address: "Sadashiv Peth, Pune, Maharashtra 411030" } },
  { name: "Swargate Police Station", city: "Swargate", district: "Pune", location: { lat: 18.5008, lng: 73.8592, address: "Near Swargate ST Stand, Pune, Maharashtra 411002" } },
  { name: "Kothrud Police Station", city: "Kothrud", district: "Pune", location: { lat: 18.5125, lng: 73.8090, address: "Paud Road, Near Vanaz, Kothrud, Pune, Maharashtra 411029" } },
  { name: "Warje Malwadi Police Station", city: "Warje", district: "Pune", location: { lat: 18.4842, lng: 73.8155, address: "Warje Malwadi, Pune, Maharashtra 411058" } },
  { name: "Sinhagad Road Police Station", city: "Sinhagad Road", district: "Pune", location: { lat: 18.4805, lng: 73.8321, address: "Vadgaon Budruk, Sinhagad Road, Pune, Maharashtra 411041" } },
  { name: "Khadak Police Station", city: "Shukrawar Peth", district: "Pune", location: { lat: 18.5125, lng: 73.8540, address: "Shukrawar Peth, Pune, Maharashtra 411002" } },
  { name: "Faraskhana Police Station", city: "Budhwar Peth", district: "Pune", location: { lat: 18.5164, lng: 73.8558, address: "Budhwar Peth, Pune, Maharashtra 411002" } },
  { name: "Samarth Police Station", city: "Rasta Peth", district: "Pune", location: { lat: 18.5203, lng: 73.8697, address: "Rasta Peth, Pune, Maharashtra 411011" } },
  { name: "Chatushrungi Police Station", city: "Gokhalenagar", district: "Pune", location: { lat: 18.5461, lng: 73.8258, address: "Senapati Bapat Road, Gokhalenagar, Pune, Maharashtra 411016" } },
  { name: "Bund Garden Police Station", city: "Sangamwadi", district: "Pune", location: { lat: 18.5239, lng: 73.8703, address: "Bund Garden Road, Sangamwadi, Pune, Maharashtra 411001" } },
  { name: "Koregaon Park Police Station", city: "Koregaon Park", district: "Pune", location: { lat: 18.5358, lng: 73.8953, address: "Lane No. 4A, Koregaon Park, Pune, Maharashtra 411001" } },
  { name: "Lashkar Police Station", city: "Camp", district: "Pune", location: { lat: 18.5133, lng: 73.8806, address: "MG Road, Camp, Pune, Maharashtra 411001" } },
  { name: "Vimantal Police Station", city: "Viman Nagar", district: "Pune", location: { lat: 18.5612, lng: 73.9163, address: "Viman Nagar, Airport Road, Pune, Maharashtra 411014" } },
  { name: "Yerwada Police Station", city: "Yerwada", district: "Pune", location: { lat: 18.5528, lng: 73.8958, address: "Nagar Road, Yerwada, Pune, Maharashtra 411006" } },
  { name: "Hadapsar Police Station", city: "Hadapsar", district: "Pune", location: { lat: 18.5020, lng: 73.9290, address: "Solapur Road, Gadital, Hadapsar, Pune, Maharashtra 411028" } },
  { name: "Kondhwa Police Station", city: "Kondhwa", district: "Pune", location: { lat: 18.4735, lng: 73.8856, address: "Kondhwa Khurd, Pune, Maharashtra 411048" } },
  { name: "Wanowrie Police Station", city: "Wanowrie", district: "Pune", location: { lat: 18.4975, lng: 73.8932, address: "Wanowrie, Pune, Maharashtra 411040" } },
  { name: "Bibwewadi Police Station", city: "Bibwewadi", district: "Pune", location: { lat: 18.4652, lng: 73.8631, address: "Bibwewadi, Pune, Maharashtra 411037" } },
  { name: "Sahakarnagar Police Station", city: "Sahakarnagar", district: "Pune", location: { lat: 18.4768, lng: 73.8555, address: "Sahakarnagar, Pune, Maharashtra 411009" } },
  { name: "Bharati Vidyapeeth Police Station", city: "Katraj", district: "Pune", location: { lat: 18.4570, lng: 73.8551, address: "Dhankawadi / Katraj, Pune, Maharashtra 411043" } },
  { name: "Mundhwa Police Station", city: "Mundhwa", district: "Pune", location: { lat: 18.5342, lng: 73.9228, address: "Mundhwa, Pune, Maharashtra 411036" } },
  { name: "Kharadi Police Station", city: "Kharadi", district: "Pune", location: { lat: 18.5499, lng: 73.9521, address: "Kharadi, Pune, Maharashtra 411014" } },
  { name: "Baner Police Station", city: "Baner", district: "Pune", location: { lat: 18.5687, lng: 73.7749, address: "Baner Road, Baner, Pune, Maharashtra 411045" } },
  { name: "Wakad Police Station", city: "Wakad", district: "Pune", location: { lat: 18.6073, lng: 73.7653, address: "Datta Mandir Road, Wakad, Pune, Maharashtra 411057" } },
  { name: "Hinjewadi Police Station", city: "Hinjewadi", district: "Pune", location: { lat: 18.5945, lng: 73.7380, address: "Rajiv Gandhi Infotech Park Phase 1, Hinjewadi, Pune, Maharashtra 411057" } }
];

const ipcSections = [
  "IPC 107 – Abetment", "IPC 120B – Criminal Conspiracy", "IPC 121 – Waging War Against State",
  "IPC 302 – Punishment for Murder", "IPC 307 – Attempt to Murder", "IPC 375 – Rape",
  "IPC 376 – Punishment for Rape", "IPC 379 – Theft", "IPC 420 – Cheating"
  // ... Add rest of your IPC list here if you want all of them
];

const ncrOffenses = [
  "Voluntarily Causing Hurt (Sec 323 IPC)", "Intentional Insult (Sec 504 IPC)",
  "Criminal Intimidation (Sec 506 IPC)", "Simple Cheating (Sec 417 IPC)",
  "Lost Property (Mobile/Documents)"
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB...');

    // Clear existing data to avoid duplicates
    await Station.deleteMany();
    await Designation.deleteMany();
    await LegalSection.deleteMany();

    // Prepare Data
    const stations = policeStations;
    
    const designations = [
      ...seniorDesignations.map(title => ({ title, roleType: 'senior' })),
      ...regularDesignations.map(title => ({ title, roleType: 'police' }))
    ];

    const sections = [
      ...ipcSections.map(sectionName => ({ sectionName, category: 'IPC' })),
      ...ncrOffenses.map(sectionName => ({ sectionName, category: 'NCR' }))
    ];

    // Insert Data
    await Station.insertMany(stations);
    await Designation.insertMany(designations);
    await LegalSection.insertMany(sections);

    console.log('🎉 Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();