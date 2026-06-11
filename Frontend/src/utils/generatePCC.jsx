// import jsPDF from "jspdf";
// import "jspdf-autotable";

// // ==========================================
// // 1. UTILITIES & CONFIG (From Reference)
// // ==========================================

// // Load Image from URL (Cloudinary / Local)
// const getBase64ImageFromURL = (url) => {
//     return new Promise((resolve) => {
//         if (!url || url === "undefined") return resolve(null);
//         const img = new Image();
//         img.setAttribute("crossOrigin", "anonymous");
//         img.onload = () => {
//             const canvas = document.createElement("canvas");
//             canvas.width = img.width;
//             canvas.height = img.height;
//             const ctx = canvas.getContext("2d");
//             ctx.drawImage(img, 0, 0);
//             resolve(canvas.toDataURL("image/png"));
//         };
//         img.onerror = () => resolve(null);
//         img.src = url;
//     });
// };

// // Draw Professional Border
// const drawPageBorder = (doc) => {
//     const width = doc.internal.pageSize.width;
//     const height = doc.internal.pageSize.height;
//     doc.setDrawColor(0);
//     doc.setLineWidth(0.8);
//     doc.rect(5, 5, width - 10, height - 10); // Heavy Outer
//     doc.setLineWidth(0.2);
//     doc.rect(7, 7, width - 14, height - 14); // Light Inner
// };

// // Standard Official Header
// const addHeader = async (doc, title, station) => {
//     const width = doc.internal.pageSize.width;
//     drawPageBorder(doc);

//     try {
//         const crimeTrackLogo = await getBase64ImageFromURL("/CrimeTrack.png");
//         const policeLogo = await getBase64ImageFromURL("/Chandrapur_Police.png");
//         if (crimeTrackLogo) doc.addImage(crimeTrackLogo, "PNG", 12, 10, 20, 20);
//         if (policeLogo) doc.addImage(policeLogo, "PNG", width - 32, 10, 20, 20);
//     } catch (e) { console.error("Logo Error", e); }

//     doc.setFont("times", "bold");
//     doc.setFontSize(16);
//     doc.text("MAHARASHTRA STATE POLICE", width / 2, 18, { align: "center" });
    
//     doc.setFontSize(11);
//     doc.setFont("times", "normal");
//     doc.text("GOVERNMENT OF MAHARASHTRA", width / 2, 24, { align: "center" });
    
//     doc.setFontSize(12);
//     doc.setFont("times", "bold");
//     doc.text(`POLICE STATION: ${(station || "HEADQUARTERS").toUpperCase()}`, width / 2, 30, { align: "center" });

//     // Gray Title Bar
//     doc.setFillColor(230, 230, 230);
//     doc.rect(10, 36, width - 20, 9, 'F');
//     doc.setDrawColor(0);
//     doc.rect(10, 36, width - 20, 9);
    
//     doc.setFontSize(13);
//     doc.text(title.toUpperCase(), width / 2, 42, { align: "center" });
// };

// // Smart Page Break
// const checkPageBreak = (doc, y, marginNeeded = 30) => {
//     const pageHeight = doc.internal.pageSize.height;
//     if (y + marginNeeded >= pageHeight - 15) {
//         doc.addPage();
//         drawPageBorder(doc);
//         return 20; // Reset Y
//     }
//     return y;
// };

// // Official Signature Block (Adapted for PCC)
// const addSignature = async (doc, y, officerName, designation, customSignatureUrl) => {
//     const pageWidth = doc.internal.pageSize.width;
//     const pageHeight = doc.internal.pageSize.height;
    
//     y = checkPageBreak(doc, y, 50);

//     try {
//         // Use custom signature (officer's uploaded sign) if passed, else fallback
//         const sigUrl = customSignatureUrl || "/digital_signature.png";
//         const signatureImg = await getBase64ImageFromURL(sigUrl);
//         if (signatureImg) {
//             doc.addImage(signatureImg, "PNG", pageWidth - 60, y, 30, 15);
//         } else {
//             doc.text("[Signed]", pageWidth - 50, y + 10);
//         }
//     } catch (e) {
//         doc.text("[Signed]", pageWidth - 50, y + 10);
//     }

//     y += 20;
//     doc.setFont("times", "bold");
//     doc.setFontSize(11);
//     doc.text(officerName || "Authorized Signatory", pageWidth - 20, y, { align: "right" });
//     y += 5;
//     doc.setFont("times", "normal");
//     doc.setFontSize(10);
//     doc.text(designation || "Issuing Officer", pageWidth - 20, y, { align: "right" });
//     y += 5;
//     doc.text("Maharashtra Police Department", pageWidth - 20, y, { align: "right" });
    
//     // Footer Timestamp
//     doc.setFontSize(8);
//     doc.setTextColor(100);
//     doc.text(`Generated via CrimeTrack | ${new Date().toLocaleString()}`, 15, pageHeight - 10);
//     doc.setTextColor(0);
// };


// // ==========================================
// // 2. PCC GENERATION FUNCTION
// // ==========================================

// export const downloadPCCCertificate = async (app) => {
//     // Note: Using default "mm" sizing to match reference format perfectly
//     const doc = new jsPDF(); 
    
//     await addHeader(doc, "POLICE CLEARANCE CERTIFICATE", app.selectedStation);

//     let y = 55;
//     doc.setFont("times", "normal");
//     doc.setFontSize(10);

//     // --- SECTION 1: REFERENCE INFO ---
//     doc.setLineWidth(0.1);
//     doc.rect(15, y, 180, 16);
//     doc.setFont("times", "bold");
//     doc.text("Reference No:", 20, y + 6);
//     doc.text("Date of Issue:", 90, y + 6);
//     doc.text("Application Purpose:", 140, y + 6);
    
//     doc.setFont("times", "normal");
//     doc.text(`PCC-${app._id.slice(-8).toUpperCase()}`, 20, y + 12); 
//     doc.text(new Date(app.updatedAt || new Date()).toLocaleDateString(), 90, y + 12);
    
//     // Handle long purpose text
//     const purposeText = doc.splitTextToSize(app.purpose || "General Verification", 50);
//     doc.text(purposeText, 140, y + 12);

//     y += 25;

//     // --- SECTION 2: APPLICANT PROFILE ---
//     doc.setFont("times", "bold");
//     doc.text("1. Applicant Profile:", 15, y);
//     y += 4;
    
//     const photo = await getBase64ImageFromURL(app.applicantPhoto);
    
//     doc.rect(15, y, 180, 50); 
//     doc.line(55, y, 55, y + 50); // Vertical Divider

//     // Applicant Photo
//     if (photo) {
//         doc.addImage(photo, "JPEG", 20, y + 5, 30, 40);
//     } else {
//         doc.setDrawColor(200);
//         doc.rect(20, y + 5, 30, 40);
//         doc.text("Photo", 30, y + 25);
//         doc.setDrawColor(0);
//     }

//     // Applicant Details
//     doc.setFont("times", "bold");
//     doc.text("Full Name:", 60, y + 8);
//     doc.setFont("times", "normal");
//     doc.text(app.fullName || "N/A", 85, y + 8);

//     doc.setFont("times", "bold");
//     doc.text("Father's Name:", 60, y + 15);
//     doc.setFont("times", "normal");
//     doc.text(app.fatherName || "N/A", 85, y + 15);

//     doc.setFont("times", "bold");
//     doc.text("Age / Gender:", 60, y + 22);
//     doc.setFont("times", "normal");
//     doc.text(`${app.age || "--"} Yrs / ${app.gender || "--"}`, 85, y + 22);

//     doc.setFont("times", "bold");
//     doc.text("Mobile No:", 60, y + 29);
//     doc.setFont("times", "normal");
//     doc.text(app.mobile || "N/A", 85, y + 29);

//     doc.setFont("times", "bold");
//     doc.text("Address:", 60, y + 36);
//     doc.setFont("times", "normal");
//     const addrText = doc.splitTextToSize(app.address || "N/A", 120);
//     doc.text(addrText, 85, y + 36);

//     y += 65;

//     // --- SECTION 3: VERIFICATION REPORT ---
//     doc.setFont("times", "bold");
//     doc.text("2. Background Verification Report:", 15, y);
//     y += 8;

//     if (app.status === "Approved" && (!app.crimeRecords || app.crimeRecords.length === 0)) {
        
//         // ✅ CLEAN RECORD
//         doc.setFillColor(235, 255, 235); // Light Green Banner
//         doc.rect(15, y, 180, 10, 'F');
//         doc.setTextColor(0, 128, 0); // Dark Green Text
//         doc.text("RESULT: NO CRIMINAL RECORD FOUND", 20, y + 7);
        
//         y += 18;
//         doc.setTextColor(0); // Reset to Black
//         doc.setFont("times", "normal");
//         const cleanText = `This is to certify that a thorough background check has been conducted on the aforementioned individual across the records of ${app.selectedStation || "the concerned police station"} and the central database. No adverse or criminal records have been found against this individual.`;
//         doc.text(doc.splitTextToSize(cleanText, 180), 15, y);
//         y += 20;

//         if (app.officerRemark) {
//             y = checkPageBreak(doc, y, 20);
//             doc.setFont("times", "bold");
//             doc.text("Official Remarks:", 15, y);
//             doc.setFont("times", "italic");
//             doc.text(doc.splitTextToSize(app.officerRemark, 180), 15, y + 6);
//             y += 15;
//         }

//     } else {
        
//         // ❌ FLAGGED RECORD (CRIME HISTORY FOUND)
//         doc.setFillColor(255, 235, 235); // Light Red Banner
//         doc.rect(15, y, 180, 10, 'F');
//         doc.setTextColor(200, 0, 0); // Dark Red Text
//         doc.text("RESULT: CRIMINAL RECORD(S) FOUND", 20, y + 7);
        
//         y += 15;
//         doc.setTextColor(0); // Reset to Black
//         doc.setFont("times", "normal");
//         doc.text("The following criminal records/FIRs are registered against the applicant:", 15, y);
//         y += 5;

//         // Create Table for Crime Records
//         const tableColumn = ["Date", "IPC Section", "Remarks / Details"];
//         const tableRows = [];

//         if (app.crimeRecords && app.crimeRecords.length > 0) {
//             app.crimeRecords.forEach(record => {
//                 tableRows.push([record.date || "N/A", record.ipcSection || "N/A", record.remark || "N/A"]);
//             });
//         } else {
//             tableRows.push(["--", "--", "Records exist but details not enumerated."]);
//         }

//         doc.autoTable({
//             startY: y,
//             head: [tableColumn],
//             body: tableRows,
//             theme: 'grid',
//             headStyles: { fillColor: [220, 38, 38], font: "times", fontStyle: "bold" },
//             styles: { font: "times", fontSize: 10 },
//             margin: { left: 15, right: 15 }
//         });
        
//         y = doc.lastAutoTable.finalY + 15;
//     }

//     // --- SECTION 4: DISCLAIMER ---
//     y = checkPageBreak(doc, y, 40);
//     doc.setFont("times", "bold");
//     doc.text("3. Disclaimer:", 15, y);
//     y += 5;
//     doc.setFont("times", "italic");
//     doc.setFontSize(9);
//     const disclaimer = "This certificate is issued based on the records available at the time of verification. It does not guarantee future conduct. Unauthorized modification or forgery of this document is a punishable offense under the Information Technology Act, 2000 and the Indian Penal Code.";
//     doc.text(doc.splitTextToSize(disclaimer, 180), 15, y);
    
//     y += 15;

//     // --- SECTION 5: SIGNATURE & SEAL ---
//     await addSignature(doc, y + 10, "Authorized Signatory", "Police Clearance Department", app.certificateUrl);

//     // --- SAVE PDF ---
//     doc.save(`PCC_${app.fullName.replace(/\s+/g, '_')}_${app._id.slice(-6).toUpperCase()}.pdf`);
// };



























// import jsPDF from "jspdf";
// import "jspdf-autotable";

// // ==========================================
// // 1. UTILITIES & CONFIG
// // ==========================================

// // Load Image from URL (Cloudinary / Local)
// const getBase64ImageFromURL = (url) => {
//     return new Promise((resolve) => {
//         if (!url || url === "undefined") return resolve(null);
//         const img = new Image();
//         img.setAttribute("crossOrigin", "anonymous");
//         img.onload = () => {
//             const canvas = document.createElement("canvas");
//             canvas.width = img.width;
//             canvas.height = img.height;
//             const ctx = canvas.getContext("2d");
//             ctx.drawImage(img, 0, 0);
//             resolve(canvas.toDataURL("image/png"));
//         };
//         img.onerror = () => resolve(null);
//         img.src = url;
//     });
// };

// // Draw Professional Border
// const drawPageBorder = (doc) => {
//     const width = doc.internal.pageSize.width;
//     const height = doc.internal.pageSize.height;
//     doc.setDrawColor(0);
//     doc.setLineWidth(0.8);
//     doc.rect(5, 5, width - 10, height - 10); // Heavy Outer
//     doc.setLineWidth(0.2);
//     doc.rect(7, 7, width - 14, height - 14); // Light Inner
// };

// // Standard Official Header
// const addHeader = async (doc, title, station) => {
//     const width = doc.internal.pageSize.width;
//     drawPageBorder(doc);

//     try {
//         const crimeTrackLogo = await getBase64ImageFromURL("/CrimeTrack.png");
//         const policeLogo = await getBase64ImageFromURL("/Chandrapur_Police.png");
//         if (crimeTrackLogo) doc.addImage(crimeTrackLogo, "PNG", 12, 10, 20, 20);
//         if (policeLogo) doc.addImage(policeLogo, "PNG", width - 32, 10, 20, 20);
//     } catch (e) { console.error("Logo Error", e); }

//     doc.setFont("times", "bold");
//     doc.setFontSize(16);
//     doc.text("MAHARASHTRA STATE POLICE", width / 2, 18, { align: "center" });
    
//     doc.setFontSize(11);
//     doc.setFont("times", "normal");
//     doc.text("GOVERNMENT OF MAHARASHTRA", width / 2, 24, { align: "center" });
    
//     doc.setFontSize(12);
//     doc.setFont("times", "bold");
//     doc.text(`POLICE STATION: ${(station || "HEADQUARTERS").toUpperCase()}`, width / 2, 30, { align: "center" });

//     // Gray Title Bar
//     doc.setFillColor(230, 230, 230);
//     doc.rect(10, 36, width - 20, 9, 'F');
//     doc.setDrawColor(0);
//     doc.rect(10, 36, width - 20, 9);
    
//     doc.setFontSize(13);
//     doc.text(title.toUpperCase(), width / 2, 42, { align: "center" });
// };

// // Smart Page Break
// const checkPageBreak = (doc, y, marginNeeded = 30) => {
//     const pageHeight = doc.internal.pageSize.height;
//     if (y + marginNeeded >= pageHeight - 15) {
//         doc.addPage();
//         drawPageBorder(doc);
//         return 20; // Reset Y
//     }
//     return y;
// };

// // ✅ UPDATED: Official Signature Block with Proper Alignment
// const addSignature = async (doc, y, officerName, designation, signatureUrl, station) => {
//     const pageWidth = doc.internal.pageSize.width;
//     const pageHeight = doc.internal.pageSize.height;
    
//     y = checkPageBreak(doc, y, 60);

//     // 1. Signature Image (Top)
//     try {
//         if (signatureUrl) {
//             // Centered slightly above the name text
//             doc.addImage(signatureUrl, "PNG", pageWidth - 70, y, 50, 20);
//         }
//     } catch (e) {}

//     y += 25;
    
//     // 2. Police Name with Prefix (Bold)
//     doc.setFont("times", "bold");
//     doc.setFontSize(11);
//     doc.text(officerName, pageWidth - 15, y, { align: "right" }); 
    
//     y += 5;
    
//     // 3. Designation (Normal)
//     doc.setFontSize(10);
//     doc.setFont("times", "normal");
//     doc.text(designation, pageWidth - 15, y, { align: "right" }); 
    
//     y += 5;
    
//     // 4. Police Station (Normal)
//     // Ensures "Police Station" isn't repeated if the variable already contains it
//     const stationText = station.toLowerCase().includes("police station") ? station : `Police Station: ${station}`;
//     doc.text(stationText, pageWidth - 15, y, { align: "right" }); 
    
//     y += 5;
    
//     // 5. Department Name (Normal)
//     doc.text("Maharashtra Police Department", pageWidth - 15, y, { align: "right" });
    
//     // Footer Timestamp
//     doc.setFontSize(8);
//     doc.setTextColor(100);
//     doc.text(`Generated via CrimeTrack | ${new Date().toLocaleString()}`, 15, pageHeight - 10);
//     doc.setTextColor(0);
// };


// // ==========================================
// // 2. PCC GENERATION FUNCTION
// // ==========================================

// export const downloadPCCCertificate = async (app) => {
//     const doc = new jsPDF(); 
    
//     await addHeader(doc, "POLICE CLEARANCE CERTIFICATE", app.selectedStation);

//     let y = 55;
//     doc.setFont("times", "normal");
//     doc.setFontSize(10);

//     // --- SECTION 1: REFERENCE INFO ---
//     doc.setLineWidth(0.1);
//     doc.rect(15, y, 180, 16);
//     doc.setFont("times", "bold");
//     doc.text("Reference No:", 20, y + 6);
//     doc.text("Date of Issue:", 90, y + 6);
//     doc.text("Application Purpose:", 140, y + 6);
    
//     doc.setFont("times", "normal");
//     doc.text(`PCC-${app._id.slice(-8).toUpperCase()}`, 20, y + 12); 
//     doc.text(new Date(app.updatedAt || new Date()).toLocaleDateString(), 90, y + 12);
    
//     const purposeText = doc.splitTextToSize(app.purpose || "General Verification", 50);
//     doc.text(purposeText, 140, y + 12);

//     y += 25;

//     // --- SECTION 2: APPLICANT PROFILE ---
//     doc.setFont("times", "bold");
//     doc.text("1. Applicant Profile:", 15, y);
//     y += 4;
    
//     const photo = await getBase64ImageFromURL(app.applicantPhoto);
    
//     doc.rect(15, y, 180, 50); 
//     doc.line(55, y, 55, y + 50); 

//     if (photo) {
//         doc.addImage(photo, "JPEG", 20, y + 5, 30, 40);
//     } else {
//         doc.setDrawColor(200);
//         doc.rect(20, y + 5, 30, 40);
//         doc.text("Photo", 30, y + 25);
//         doc.setDrawColor(0);
//     }

//     doc.setFont("times", "bold");
//     doc.text("Full Name:", 60, y + 8);
//     doc.setFont("times", "normal");
//     doc.text(app.fullName || "N/A", 85, y + 8);

//     doc.setFont("times", "bold");
//     doc.text("Father's Name:", 60, y + 15);
//     doc.setFont("times", "normal");
//     doc.text(app.fatherName || "N/A", 85, y + 15);

//     doc.setFont("times", "bold");
//     doc.text("Age / Gender:", 60, y + 22);
//     doc.setFont("times", "normal");
//     doc.text(`${app.age || "--"} Yrs / ${app.gender || "--"}`, 85, y + 22);

//     doc.setFont("times", "bold");
//     doc.text("Mobile No:", 60, y + 29);
//     doc.setFont("times", "normal");
//     doc.text(app.mobile || "N/A", 85, y + 29);

//     doc.setFont("times", "bold");
//     doc.text("Address:", 60, y + 36);
//     doc.setFont("times", "normal");
//     const addrText = doc.splitTextToSize(app.address || "N/A", 120);
//     doc.text(addrText, 85, y + 36);

//     y += 65;

//     // --- SECTION 3: VERIFICATION REPORT ---
//     doc.setFont("times", "bold");
//     doc.text("2. Background Verification Report:", 15, y);
//     y += 8;

//     if (app.status === "Approved" && (!app.crimeRecords || app.crimeRecords.length === 0)) {
//         doc.setFillColor(235, 255, 235); 
//         doc.rect(15, y, 180, 10, 'F');
//         doc.setTextColor(0, 128, 0); 
//         doc.text("RESULT: NO CRIMINAL RECORD FOUND", 20, y + 7);
        
//         y += 18;
//         doc.setTextColor(0); 
//         doc.setFont("times", "normal");
//         const cleanText = `This is to certify that a thorough background check has been conducted on the aforementioned individual across the records of ${app.selectedStation || "the concerned police station"} and the central database. No adverse or criminal records have been found against this individual.`;
//         doc.text(doc.splitTextToSize(cleanText, 180), 15, y);
//         y += 20;

//         if (app.officerRemark) {
//             y = checkPageBreak(doc, y, 20);
//             doc.setFont("times", "bold");
//             doc.text("Official Remarks:", 15, y);
//             doc.setFont("times", "italic");
//             doc.text(doc.splitTextToSize(app.officerRemark, 180), 15, y + 6);
//             y += 15;
//         }
//     } else {
//         doc.setFillColor(255, 235, 235); 
//         doc.rect(15, y, 180, 10, 'F');
//         doc.setTextColor(200, 0, 0); 
//         doc.text("RESULT: CRIMINAL RECORD(S) FOUND", 20, y + 7);
        
//         y += 15;
//         doc.setTextColor(0); 
//         doc.setFont("times", "normal");
//         doc.text("The following criminal records/FIRs are registered against the applicant:", 15, y);
//         y += 5;

//         const tableColumn = ["Date", "IPC Section", "Remarks / Details"];
//         const tableRows = [];

//         if (app.crimeRecords && app.crimeRecords.length > 0) {
//             app.crimeRecords.forEach(record => {
//                 tableRows.push([record.date || "N/A", record.ipcSection || "N/A", record.remark || "N/A"]);
//             });
//         } else {
//             tableRows.push(["--", "--", "Records exist but details not enumerated."]);
//         }

//         doc.autoTable({
//             startY: y,
//             head: [tableColumn],
//             body: tableRows,
//             theme: 'grid',
//             headStyles: { fillColor: [220, 38, 38], font: "times", fontStyle: "bold" },
//             styles: { font: "times", fontSize: 10 },
//             margin: { left: 15, right: 15 }
//         });
        
//         y = doc.lastAutoTable.finalY + 15;
//     }

//     // --- SECTION 4: DISCLAIMER ---
//     y = checkPageBreak(doc, y, 40);
//     doc.setFont("times", "bold");
//     doc.text("3. Disclaimer:", 15, y);
//     y += 5;
//     doc.setFont("times", "italic");
//     doc.setFontSize(9);
//     const disclaimer = "This certificate is issued based on the records available at the time of verification. It does not guarantee future conduct. Unauthorized modification or forgery of this document is a punishable offense under the Information Technology Act, 2000 and the Indian Penal Code.";
//     doc.text(doc.splitTextToSize(disclaimer, 180), 15, y);
    
//     y += 15;

//     // --- SECTION 5: SMART DYNAMIC SIGNATURE ---
    
//     // ✅ Fetch current logged-in officer data from LocalStorage as a powerful fallback
//     const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
    
//     // SMART LOGIC: Prioritize DB Data -> If null, use LocalStorage -> If null, use Default
//     let authName = "Authorized Signatory";
//     if (app.approvedBy && app.approvedBy.name) {
//         authName = app.approvedBy.name; // From DB
//     } else if (userInfo.name) {
//         // From LocalStorage (Includes Prefix like Mr. / Insp.)
//         authName = `${userInfo.title || ''} ${userInfo.name}`.trim(); 
//     }

//     const authRank = app.approvedBy?.designation || userInfo.designation || "Issuing Officer";
//     const authStation = app.approvedBy?.station || userInfo.station || app.selectedStation || "Headquarters";

//     await addSignature(doc, y + 10, authName, authRank, app.certificateUrl, authStation);

//     // --- SAVE PDF ---
//     doc.save(`PCC_${app.fullName.replace(/\s+/g, '_')}_${app._id.slice(-6).toUpperCase()}.pdf`);
// };








// import jsPDF from "jspdf";
// import "jspdf-autotable";

// // ==========================================
// // 1. UTILITIES & CONFIG
// // ==========================================

// // Load Image from URL (Crash Proof)
// const getBase64ImageFromURL = (url) => {
//     return new Promise((resolve) => {
//         if (!url || url === "undefined" || url === "null") return resolve(null);
//         const img = new Image();
//         img.setAttribute("crossOrigin", "anonymous");
//         img.onload = () => {
//             try {
//                 const canvas = document.createElement("canvas");
//                 canvas.width = img.width;
//                 canvas.height = img.height;
//                 const ctx = canvas.getContext("2d");
//                 ctx.drawImage(img, 0, 0);
//                 resolve(canvas.toDataURL("image/png")); 
//             } catch (e) {
//                 resolve(null);
//             }
//         };
//         img.onerror = () => resolve(null);
//         img.src = url;
//     });
// };

// // ELEGANT CERTIFICATE BORDER
// const drawCertificateBorder = (doc) => {
//     const w = doc.internal.pageSize.width;
//     const h = doc.internal.pageSize.height;
    
//     // Outer Thick Border (Navy Blue)
//     doc.setDrawColor(10, 25, 47);
//     doc.setLineWidth(2.5);
//     doc.rect(15, 15, w - 30, h - 30);
    
//     // Inner Thin Border
//     doc.setLineWidth(0.5);
//     doc.rect(20, 20, w - 40, h - 40);

//     // Corner Accents
//     const cornerSize = 10;
//     doc.setLineWidth(1.5);
//     doc.line(15, 15 + cornerSize, 25, 15);
//     doc.line(w - 15 - cornerSize, 15, w - 15, 15 + cornerSize);
//     doc.line(15, h - 15 - cornerSize, 25, h - 15);
//     doc.line(w - 15 - cornerSize, h - 15, w - 15, h - 15 - cornerSize);
// };

// // ==========================================
// // 2. PCC GENERATION FUNCTION
// // ==========================================

// export const downloadPCCCertificate = async (app) => {
//     try {
//         const doc = new jsPDF("p", "pt", "a4"); 
//         const pageWidth = doc.internal.pageSize.width;
//         const pageHeight = doc.internal.pageSize.height;

//         // SAFE DATA VARIABLES
//         const safeName = app.fullName || "Applicant";
//         const safeFather = app.fatherName || "N/A";
//         const safePurpose = app.purpose || "General Verification";
//         const safeAge = app.age || "--";
//         const safeGender = app.gender || "--";
//         const safeAddress = app.address || "N/A";
//         const safeStation = app.selectedStation || "Headquarters";
//         const safeId = app._id ? app._id.slice(-8).toUpperCase() : "PENDING";
//         const issueDate = app.updatedAt ? new Date(app.updatedAt).toLocaleDateString('en-GB') : new Date().toLocaleDateString('en-GB');

//         // Draw Official Border
//         drawCertificateBorder(doc);

//         // WATERMARK
//         try {
//             const policeLogo = await getBase64ImageFromURL("/Chandrapur_Police.png");
//             if (policeLogo) {
//                 doc.setGState(new doc.GState({ opacity: 0.06 })); 
//                 doc.addImage(policeLogo, "PNG", pageWidth / 2 - 150, pageHeight / 2 - 150, 300, 300);
//                 doc.setGState(new doc.GState({ opacity: 1.0 })); 
//             }
//         } catch (e) {}

//         // --- HEADER SECTION ---
//         let y = 55;
        
//         try {
//             const crimeTrackLogo = await getBase64ImageFromURL("/CrimeTrack.png");
//             const policeLogo = await getBase64ImageFromURL("/Chandrapur_Police.png");
//             if (crimeTrackLogo) doc.addImage(crimeTrackLogo, "PNG", 40, y - 20, 55, 55);
//             if (policeLogo) doc.addImage(policeLogo, "PNG", pageWidth - 95, y - 20, 55, 55);
//         } catch (e) {}

//         doc.setFont("times", "bold");
//         doc.setFontSize(20);
//         doc.setTextColor(10, 25, 47);
//         doc.text("GOVERNMENT OF MAHARASHTRA", pageWidth / 2, y, { align: "center" });
        
//         y += 22;
//         doc.setFontSize(15);
//         doc.text("STATE POLICE DEPARTMENT", pageWidth / 2, y, { align: "center" });
        
//         y += 18;
//         doc.setFontSize(11);
//         doc.setFont("times", "bold");
//         doc.text(`ISSUING AUTHORITY: ${safeStation.toUpperCase()}`, pageWidth / 2, y, { align: "center" });

//         // --- TITLE BANNER ---
//         y += 45;
//         doc.setFontSize(22);
//         doc.setFont("times", "bold");
//         doc.setFillColor(10, 25, 47);
//         doc.rect(pageWidth / 2 - 220, y - 24, 440, 34, 'F');
//         doc.setTextColor(255, 255, 255);
//         doc.text("POLICE CLEARANCE CERTIFICATE", pageWidth / 2, y, { align: "center" });
//         doc.setTextColor(0, 0, 0); 

//         // --- REFERENCE & DATE ---
//         y += 45;
//         doc.setFontSize(11);
//         doc.setFont("times", "bold");
//         doc.text("Certificate No:", 50, y);
//         doc.setFont("times", "normal");
//         doc.text(`PCC-${safeId}`, 130, y);

//         doc.setFont("times", "bold");
//         doc.text("Date of Issue:", pageWidth - 180, y);
//         doc.setFont("times", "normal");
//         doc.text(issueDate, pageWidth - 100, y);

//         y += 15;
//         doc.setLineWidth(1);
//         doc.line(40, y, pageWidth - 40, y); 

//         // --- APPLICANT PHOTO ---
//         const photoY = y + 20;
//         const photoX = pageWidth - 130;
//         try {
//             const photo = await getBase64ImageFromURL(app.applicantPhoto);
//             if (photo) {
//                 doc.setDrawColor(50);
//                 doc.setLineWidth(1.5);
//                 doc.rect(photoX - 2, photoY - 2, 84, 104); 
//                 doc.addImage(photo, "PNG", photoX, photoY, 80, 100);
//             } else {
//                 doc.setDrawColor(200);
//                 doc.rect(photoX, photoY, 80, 100);
//                 doc.text("Photo", photoX + 25, photoY + 50);
//             }
//         } catch (e) {}

//         // --- CERTIFICATE PROSE (OFFICIAL LANGUAGE) ---
//         y += 40;
//         doc.setFontSize(18);
//         doc.setFont("times", "bolditalic");
//         doc.text("To Whomsoever It May Concern", pageWidth / 2, y, { align: "center" });

//         y += 40;
//         doc.setFontSize(13);
//         doc.setFont("times", "normal");
        
//         // Intro Paragraph (Auto-wrapping & Justified)
//         const introText = "This is to officially certify that the background, identity, and criminal history of the following individual have been meticulously verified as per the records available with the Maharashtra State Police Department.";
//         doc.text(introText, 50, y, { maxWidth: pageWidth - 200, align: "justify", lineHeightFactor: 1.5 });
        
//         y += 60;

//         // Structured Applicant Details Block
//         doc.setFontSize(12);
//         const lineSpacing = 20;
        
//         doc.setFont("times", "bold");
//         doc.text("Applicant Name", 50, y); doc.text(":", 180, y); 
//         doc.setFont("times", "normal"); doc.text(safeName.toUpperCase(), 195, y);
        
//         y += lineSpacing;
//         doc.setFont("times", "bold");
//         doc.text("Son/Daughter/Spouse of", 50, y); doc.text(":", 180, y); 
//         doc.setFont("times", "normal"); doc.text(safeFather.toUpperCase(), 195, y);
        
//         y += lineSpacing;
//         doc.setFont("times", "bold");
//         doc.text("Age & Gender", 50, y); doc.text(":", 180, y); 
//         doc.setFont("times", "normal"); doc.text(`${safeAge} Years, ${safeGender}`, 195, y);
        
//         y += lineSpacing;
//         doc.setFont("times", "bold");
//         doc.text("Aadhaar Number", 50, y); doc.text(":", 180, y); 
//         doc.setFont("times", "normal"); doc.text(`XXXXXXXX${app.aadharBack ? "XXXX" : "XXXX"}`, 195, y);
        
//         y += lineSpacing;
//         doc.setFont("times", "bold");
//         doc.text("Residential Address", 50, y); doc.text(":", 180, y); 
//         doc.setFont("times", "normal"); 
//         doc.text(doc.splitTextToSize(safeAddress, pageWidth - 250), 195, y);

//         // Calculate Y offset based on address length
//         const addressLines = doc.splitTextToSize(safeAddress, pageWidth - 250).length;
//         y += (addressLines * 15) + 30; // Extra padding below details

//         // Scope & Purpose Paragraph
//         doc.setFontSize(13);
//         const scopeText = `A comprehensive and rigorous background verification has been conducted. This scrutiny encompassed the local station records at ${safeStation}, district-level crime registries, and the integrated central criminal database of the State Police.\n\nThis clearance is issued explicitly for the purpose of ${safePurpose.toUpperCase()}. Based on the thorough verification process concluded on ${issueDate}, the official findings are declared as follows:`;
        
//         doc.text(scopeText, 50, y, { maxWidth: pageWidth - 100, align: "justify", lineHeightFactor: 1.5 });
        
//         y += 100; // Drop down for the Result Box

//         // --- VERIFICATION RESULT BOX ---
//         if (app.status === "Approved" && (!app.crimeRecords || app.crimeRecords.length === 0)) {
//             doc.setFillColor(245, 255, 245); 
//             doc.setDrawColor(34, 197, 94); // Green
//             doc.setLineWidth(1.5);
//             doc.rect(50, y - 20, pageWidth - 100, 45, 'FD'); 
            
//             doc.setTextColor(15, 80, 15); 
//             doc.setFontSize(15);
//             doc.setFont("times", "bold");
//             doc.text("CERTIFIED: NO ADVERSE OR CRIMINAL RECORDS FOUND.", pageWidth / 2, y + 8, { align: "center" });
            
//             y += 50;
//             doc.setTextColor(0); 
//             if (app.officerRemark) {
//                 doc.setFontSize(12);
//                 doc.text("Official Remarks:", 50, y);
//                 doc.setFont("times", "italic");
//                 doc.text(doc.splitTextToSize(`"${app.officerRemark}"`, pageWidth - 160), 140, y);
//                 y += 30;
//             }
//         } else {
//             doc.setFillColor(255, 245, 245); 
//             doc.setDrawColor(220, 38, 38); // Red
//             doc.setLineWidth(1.5);
//             doc.rect(50, y - 20, pageWidth - 100, 45, 'FD'); 
            
//             doc.setTextColor(180, 0, 0); 
//             doc.setFontSize(14);
//             doc.setFont("times", "bold");
//             doc.text("ATTENTION: THE FOLLOWING CRIMINAL RECORD(S) EXIST.", pageWidth / 2, y + 8, { align: "center" });
            
//             y += 45;
//             doc.setTextColor(0); 

//             const tableColumn = ["Date", "IPC / Legal Section", "Description / Remarks"];
//             const tableRows = [];

//             if (app.crimeRecords && app.crimeRecords.length > 0) {
//                 app.crimeRecords.forEach(record => {
//                     tableRows.push([record.date || "N/A", record.ipcSection || "N/A", record.remark || "N/A"]);
//                 });
//             } else {
//                 tableRows.push(["--", "--", "Records exist but details not enumerated."]);
//             }

//             doc.autoTable({
//                 startY: y,
//                 head: [tableColumn],
//                 body: tableRows,
//                 theme: 'grid',
//                 headStyles: { fillColor: [220, 38, 38], font: "times", fontStyle: "bold", halign: "center" },
//                 styles: { font: "times", fontSize: 11, cellPadding: 6 },
//                 margin: { left: 50, right: 50 }
//             });
            
//             y = doc.lastAutoTable.finalY + 20;
//         }


//         // --- VALIDITY & LEGAL CONSTRAINTS ---
//         y = checkPageBreak(doc, y, 180); // Strict check: Ensure Validity AND Signature fit on the same page!
        
//         doc.setFont("times", "bold");
//         doc.setFontSize(11);
//         doc.text("Validity & Legal Constraints:", 50, y);
        
//         y += 15;
//         doc.setFont("times", "italic");
//         doc.setFontSize(9);
//         doc.setTextColor(60, 60, 60);
//         const validityText = "1. This clearance reflects the status of records strictly up to the date of issuance and is considered valid for a standard period of six (6) months.\n2. It does not certify or guarantee the future conduct of the individual.\n3. Any unauthorized alteration, tampering, or forgery of this document is a punishable offense under the Information Technology Act, 2000 and the Indian Penal Code.";
//         doc.text(validityText, 50, y, { maxWidth: pageWidth - 100, align: "justify", lineHeightFactor: 1.5 });
        
//         y += 60; // Push down for signatures

//         // --- 🌟 SIGNATURE & SEAL BLOCK (BUG FIXES APPLIED) ---
//         const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
        
//         let authName = "Station In-Charge";
//         let authRank = "Authorized Signatory";
//         let authStation = safeStation;

//         // ✅ CRITICAL BUG FIX: Never show Citizen's name in Police Signature Block!
//         if (app.approvedBy && app.approvedBy.name) {
//             // New records: Fetch correct Police data from Database
//             authName = app.approvedBy.name;
//             authRank = app.approvedBy.designation || "Issuing Officer";
//             authStation = app.approvedBy.station || safeStation;
//         } else if (userInfo.role && userInfo.role !== 'citizen') {
//             // If a Police Officer is downloading an older record, use their details
//             authName = `${userInfo.title || ''} ${userInfo.name}`.trim();
//             authRank = userInfo.designation || "Issuing Officer";
//             authStation = userInfo.station || safeStation;
//         } 
//         // If Citizen downloads an old record, it keeps "Station In-Charge" (defined above)

//         // Clean up redundant titles (Fixes "Mr. Mr.")
//         authName = authName.replace(/^(Mr\.\s*|Mrs\.\s*|Ms\.\s*|Dr\.\s*)+/gi, '').trim();

//         // Print Date & Place (Left Side)
//         doc.setTextColor(0, 0, 0);
//         doc.setFont("times", "bold");
//         doc.setFontSize(11);
//         doc.text("Date:", 50, y + 30);
//         doc.setFont("times", "normal");
//         doc.text(issueDate, 90, y + 30);
        
//         doc.setFont("times", "bold");
//         doc.text("Place:", 50, y + 45);
//         doc.setFont("times", "normal");
//         doc.text(authStation, 90, y + 45);

//         // Add round seal graphic (Center-Left)
//         try {
//             const sealImg = await getBase64ImageFromURL("/Police_Seal.png"); 
//             if (sealImg) {
//                 doc.addImage(sealImg, "PNG", pageWidth / 2 - 35, y, 70, 70);
//             }
//         } catch(e) {}

//         // Signature Image (Right Side)
//         try {
//             if (app.certificateUrl && app.certificateUrl !== "null") {
//                 const signatureImg = await getBase64ImageFromURL(app.certificateUrl);
//                 if (signatureImg) {
//                     doc.addImage(signatureImg, "PNG", pageWidth - 180, y - 10, 100, 35);
//                 }
//             } else {
//                 // Placeholder text if no signature image exists
//                 doc.setFont("times", "italic");
//                 doc.setTextColor(150);
//                 doc.text("[ Digitally Verified ]", pageWidth - 50, y + 15, { align: "right" });
//                 doc.setTextColor(0);
//             }
//         } catch (e) {}

//         y += 40; // Move down for text below signature image
        
//         // ✅ Officer Name
//         doc.setFont("times", "bold");
//         doc.setFontSize(12);
//         doc.text(authName.toUpperCase(), pageWidth - 50, y, { align: "right" }); 
        
//         // ✅ Officer Designation
//         y += 15;
//         doc.setFont("times", "normal");
//         doc.setFontSize(10);
//         doc.text(authRank, pageWidth - 50, y, { align: "right" }); 
        
//         // ✅ Station
//         y += 12;
//         const stationText = authStation.toLowerCase().includes("police station") ? authStation : `Police Station: ${authStation}`;
//         doc.text(stationText, pageWidth - 50, y, { align: "right" }); 
        
//         // Department
//         y += 12;
//         doc.text("MAHARASHTRA POLICE", pageWidth - 50, y, { align: "right" });

//         // --- SAVE PDF ---
//         const safeFileName = safeName.replace(/\s+/g, '_');
//         doc.save(`Official_PCC_${safeFileName}_${safeId}.pdf`);

//     } catch (error) {
//         console.error("PDF Generation Error Caught:", error);
//         throw error; 
//     }
// };







import jsPDF from "jspdf";
import "jspdf-autotable";

// ==========================================
// 1. UTILITIES & CONFIG
// ==========================================

// Load Image from URL (Crash Proof)
const getBase64ImageFromURL = (url) => {
    return new Promise((resolve) => {
        if (!url || url === "undefined" || url === "null") return resolve(null);
        const img = new Image();
        img.setAttribute("crossOrigin", "anonymous");
        img.onload = () => {
            try {
                const canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0);
                resolve(canvas.toDataURL("image/png")); 
            } catch (e) {
                resolve(null);
            }
        };
        img.onerror = () => resolve(null);
        img.src = url;
    });
};

// 🌟 PREMIUM CERTIFICATE BORDER
const drawCertificateBorder = (doc) => {
    const w = doc.internal.pageSize.width;
    const h = doc.internal.pageSize.height;
    
    // Outer Thick Navy Border
    doc.setDrawColor(10, 25, 47);
    doc.setLineWidth(3);
    doc.rect(15, 15, w - 30, h - 30);
    
    // Inner Double Thin Borders
    doc.setLineWidth(0.5);
    doc.rect(20, 20, w - 40, h - 40);
    doc.rect(23, 23, w - 46, h - 46);

    // Elegant Corner Brackets
    doc.setLineWidth(1.5);
    const cSize = 15;
    // Top Left
    doc.line(15, 15 + cSize, 15 + cSize, 15);
    // Top Right
    doc.line(w - 15 - cSize, 15, w - 15, 15 + cSize);
    // Bottom Left
    doc.line(15, h - 15 - cSize, 15 + cSize, h - 15);
    // Bottom Right
    doc.line(w - 15 - cSize, h - 15, w - 15, h - 15 - cSize);
};

// 🌟 SMART PAGINATION SYSTEM
const checkPageBreak = (doc, currentY, requiredSpace) => {
    const pageHeight = doc.internal.pageSize.height;
    if (currentY + requiredSpace > pageHeight - 40) {
        doc.addPage();
        drawCertificateBorder(doc);
        return 50; // Return new Y position for the new page
    }
    return currentY;
};

// ==========================================
// 2. PCC GENERATION FUNCTION
// ==========================================

export const downloadPCCCertificate = async (app) => {
    try {
        const doc = new jsPDF("p", "pt", "a4"); 
        const pageWidth = doc.internal.pageSize.width;
        const pageHeight = doc.internal.pageSize.height;

        // SAFE DATA VARIABLES
        const safeName = app.fullName || "Applicant";
        const safeFather = app.fatherName || "N/A";
        const safePurpose = app.purpose || "General Verification";
        const safeAge = app.age || "--";
        const safeGender = app.gender || "--";
        const safeAddress = app.address || "N/A";
        const safeStation = app.selectedStation || "Headquarters";
        const safeId = app._id ? app._id.slice(-8).toUpperCase() : "PENDING";
        const issueDate = app.updatedAt ? new Date(app.updatedAt).toLocaleDateString('en-GB') : new Date().toLocaleDateString('en-GB');

        // Draw initial border
        drawCertificateBorder(doc);

        // WATERMARK (Background Logo)
        try {
            const policeLogo = await getBase64ImageFromURL("/Chandrapur_Police.png");
            if (policeLogo) {
                doc.setGState(new doc.GState({ opacity: 0.05 })); // Very light
                doc.addImage(policeLogo, "PNG", pageWidth / 2 - 150, pageHeight / 2 - 150, 300, 300);
                doc.setGState(new doc.GState({ opacity: 1.0 })); 
            }
        } catch (e) {}

        // --- HEADER SECTION ---
        let y = 50;
        try {
            const crimeTrackLogo = await getBase64ImageFromURL("/CrimeTrack.png");
            const policeLogo = await getBase64ImageFromURL("/Chandrapur_Police.png");
            if (crimeTrackLogo) doc.addImage(crimeTrackLogo, "PNG", 45, y - 15, 50, 50);
            if (policeLogo) doc.addImage(policeLogo, "PNG", pageWidth - 95, y - 15, 50, 50);
        } catch (e) {}

        doc.setFont("times", "bold");
        doc.setFontSize(20);
        doc.setTextColor(10, 25, 47);
        doc.text("GOVERNMENT OF MAHARASHTRA", pageWidth / 2, y, { align: "center" });
        
        y += 22;
        doc.setFontSize(14);
        doc.text("STATE POLICE DEPARTMENT", pageWidth / 2, y, { align: "center" });
        
        y += 18;
        doc.setFontSize(11);
        doc.text(`ISSUING AUTHORITY: ${safeStation.toUpperCase()}`, pageWidth / 2, y, { align: "center" });

        // --- TITLE BANNER ---
        y += 40;
        doc.setFontSize(22);
        doc.setFont("times", "bold");
        doc.setFillColor(10, 25, 47);
        doc.rect(pageWidth / 2 - 220, y - 24, 440, 34, 'F');
        doc.setTextColor(255, 255, 255);
        doc.text("POLICE CLEARANCE CERTIFICATE", pageWidth / 2, y, { align: "center" });
        doc.setTextColor(0, 0, 0); 

        // --- REFERENCE & DATE ---
        y += 40;
        doc.setFontSize(11);
        doc.setFont("times", "bold");
        doc.text("Certificate No:", 50, y);
        doc.setFont("times", "normal");
        doc.text(`PCC-${safeId}`, 130, y);

        doc.setFont("times", "bold");
        doc.text("Date of Issue:", pageWidth - 180, y);
        doc.setFont("times", "normal");
        doc.text(issueDate, pageWidth - 100, y);

        y += 15;
        doc.setLineWidth(1);
        doc.line(40, y, pageWidth - 40, y); 

        // --- APPLICANT PHOTO ---
        const photoY = y + 25;
        const photoX = pageWidth - 130;
        try {
            const photo = await getBase64ImageFromURL(app.applicantPhoto);
            if (photo) {
                doc.setDrawColor(50);
                doc.setLineWidth(1.5);
                doc.rect(photoX - 2, photoY - 2, 84, 104); 
                doc.addImage(photo, "PNG", photoX, photoY, 80, 100);
            }
        } catch (e) {}

        // --- CERTIFICATE PROSE (OFFICIAL LANGUAGE) ---
        y += 45;
        doc.setFontSize(18);
        doc.setFont("times", "bolditalic");
        doc.text("To Whomsoever It May Concern", pageWidth / 2, y, { align: "center" });

        y += 35;
        doc.setFontSize(12);
        doc.setFont("times", "normal");
        
        // ✅ BUG FIXED: STRICT MAX-WIDTH SET TO PREVENT OVERFLOW
        const introText = "This is to officially certify that the background, identity, and criminal history of the following individual have been meticulously verified as per the records available with the Maharashtra State Police Department.";
        const introWidth = pageWidth - 200; // Limits text to not hit the photo
        doc.text(introText, 50, y, { maxWidth: introWidth, align: "justify" });
        y += (doc.splitTextToSize(introText, introWidth).length * 15) + 15;

        // Structured Applicant Details Block
        doc.setFontSize(11);
        const lineSpacing = 18;
        
        doc.setFont("times", "bold");
        doc.text("Applicant Name", 50, y); doc.text(":", 180, y); 
        doc.setFont("times", "normal"); doc.text(safeName.toUpperCase(), 195, y);
        
        y += lineSpacing;
        doc.setFont("times", "bold");
        doc.text("Son/Daughter/Spouse of", 50, y); doc.text(":", 180, y); 
        doc.setFont("times", "normal"); doc.text(safeFather.toUpperCase(), 195, y);
        
        y += lineSpacing;
        doc.setFont("times", "bold");
        doc.text("Age & Gender", 50, y); doc.text(":", 180, y); 
        doc.setFont("times", "normal"); doc.text(`${safeAge} Years, ${safeGender}`, 195, y);
        
        y += lineSpacing;
        doc.setFont("times", "bold");
        doc.text("Aadhaar Number", 50, y); doc.text(":", 180, y); 
        doc.setFont("times", "normal"); doc.text(`XXXXXXXX${app.aadharBack ? "XXXX" : "XXXX"}`, 195, y);
        
        y += lineSpacing;
        doc.setFont("times", "bold");
        doc.text("Residential Address", 50, y); doc.text(":", 180, y); 
        doc.setFont("times", "normal"); 
        
        // ✅ STRICT WIDTH FOR ADDRESS TO PREVENT GOING OUTSIDE
        const addressWidth = pageWidth - 245; 
        doc.text(safeAddress, 195, y, { maxWidth: addressWidth });
        y += (doc.splitTextToSize(safeAddress, addressWidth).length * 15) + 20; 

        // Scope Paragraph
        y = checkPageBreak(doc, y, 60); 
        doc.setFontSize(12);
        
        const safeTextWidth = pageWidth - 100; // Perfect margin for both left (50) and right (50)
        
        const scopeText = `A comprehensive and rigorous background verification has been conducted. This scrutiny encompassed the local station records at ${safeStation}, district-level crime registries, and the integrated central criminal database of the State Police.`;
        doc.text(scopeText, 50, y, { maxWidth: safeTextWidth, align: "justify" });
        y += (doc.splitTextToSize(scopeText, safeTextWidth).length * 15) + 10;

        // Purpose Paragraph
        const purposeText = `This clearance is issued explicitly for the purpose of: ${safePurpose.toUpperCase()}. Based on the thorough verification process concluded on ${issueDate}, the official findings are declared as follows:`;
        doc.text(purposeText, 50, y, { maxWidth: safeTextWidth, align: "justify" });
        y += (doc.splitTextToSize(purposeText, safeTextWidth).length * 15) + 25; 

        // --- VERIFICATION RESULT BOX ---
        y = checkPageBreak(doc, y, 100); 
        
        if (app.status === "Approved" && (!app.crimeRecords || app.crimeRecords.length === 0)) {
            doc.setFillColor(245, 255, 245); 
            doc.setDrawColor(34, 197, 94); // Green
            doc.setLineWidth(1.5);
            doc.rect(50, y, pageWidth - 100, 40, 'FD'); 
            
            doc.setTextColor(15, 80, 15); 
            doc.setFontSize(14);
            doc.setFont("times", "bold");
            doc.text("CERTIFIED: NO ADVERSE OR CRIMINAL RECORDS FOUND.", pageWidth / 2, y + 25, { align: "center" });
            
            y += 60;
            doc.setTextColor(0); 
            if (app.officerRemark) {
                y = checkPageBreak(doc, y, 30);
                doc.setFontSize(11);
                doc.text("Official Remarks:", 50, y);
                doc.setFont("times", "italic");
                doc.text(`"${app.officerRemark}"`, 140, y, { maxWidth: pageWidth - 190 });
                y += (doc.splitTextToSize(`"${app.officerRemark}"`, pageWidth - 190).length * 15) + 15;
            }
        } else {
            doc.setFillColor(255, 245, 245); 
            doc.setDrawColor(220, 38, 38); // Red
            doc.setLineWidth(1.5);
            doc.rect(50, y, pageWidth - 100, 40, 'FD'); 
            
            doc.setTextColor(180, 0, 0); 
            doc.setFontSize(14);
            doc.setFont("times", "bold");
            doc.text("ATTENTION: THE FOLLOWING CRIMINAL RECORD(S) EXIST.", pageWidth / 2, y + 25, { align: "center" });
            
            y += 55;
            doc.setTextColor(0); 

            const tableColumn = ["Date", "IPC / Legal Section", "Description / Remarks"];
            const tableRows = [];

            if (app.crimeRecords && app.crimeRecords.length > 0) {
                app.crimeRecords.forEach(record => {
                    tableRows.push([record.date || "N/A", record.ipcSection || "N/A", record.remark || "N/A"]);
                });
            } else {
                tableRows.push(["--", "--", "Records exist but details not enumerated."]);
            }

            doc.autoTable({
                startY: y,
                head: [tableColumn],
                body: tableRows,
                theme: 'grid',
                headStyles: { fillColor: [220, 38, 38], font: "times", fontStyle: "bold", halign: "center" },
                styles: { font: "times", fontSize: 10, cellPadding: 5 },
                margin: { left: 50, right: 50 }
            });
            
            y = doc.lastAutoTable.finalY + 20;
        }

        // --- VALIDITY & LEGAL CONSTRAINTS ---
        y = checkPageBreak(doc, y, 180); 
        
        doc.setFont("times", "bold");
        doc.setFontSize(11);
        doc.text("Validity & Legal Constraints:", 50, y);
        
        y += 15;
        doc.setFont("times", "italic");
        doc.setFontSize(9);
        doc.setTextColor(60, 60, 60);
        const validityText = "1. This clearance reflects the status of records strictly up to the date of issuance and is considered valid for a standard period of six (6) months.\n2. It does not certify or guarantee the future conduct of the individual.\n3. Any unauthorized alteration, tampering, or forgery of this document is a punishable offense under the Information Technology Act, 2000 and the Indian Penal Code.";
        
        // ✅ STRICT MAX WIDTH FOR LEGAL TEXT
        doc.text(validityText, 50, y, { maxWidth: safeTextWidth, align: "justify" });
        
        y += (doc.splitTextToSize(validityText, safeTextWidth).length * 12) + 40; 

        // --- 🌟 SIGNATURE & SEAL BLOCK ---
        const userInfo = JSON.parse(localStorage.getItem("userInfo")) || {};
        
        let authName = "Station In-Charge";
        let authRank = "Authorized Signatory";
        let authStation = safeStation;

        if (app.approvedBy && app.approvedBy.name) {
            authName = app.approvedBy.name;
            authRank = app.approvedBy.designation || "Issuing Officer";
            authStation = app.approvedBy.station || safeStation;
        } else if (userInfo.role && userInfo.role !== 'citizen') {
            authName = `${userInfo.title || ''} ${userInfo.name}`.trim();
            authRank = userInfo.designation || "Issuing Officer";
            authStation = userInfo.station || safeStation;
        } 

        // Clean up redundant titles 
        authName = authName.replace(/^(Mr\.\s*|Mrs\.\s*|Ms\.\s*|Dr\.\s*)+/gi, '').trim();

        // Print Date & Place
        doc.setTextColor(0, 0, 0);
        doc.setFont("times", "bold");
        doc.setFontSize(11);
        doc.text("Date:", 50, y + 30);
        doc.setFont("times", "normal");
        doc.text(issueDate, 90, y + 30);
        
        doc.setFont("times", "bold");
        doc.text("Place:", 50, y + 45);
        doc.setFont("times", "normal");
        doc.text(authStation, 90, y + 45);

        // Add round seal graphic 
        try {
            const sealImg = await getBase64ImageFromURL("/Police_Seal.png"); 
            if (sealImg) {
                doc.addImage(sealImg, "PNG", pageWidth / 2 - 35, y, 70, 70);
            }
        } catch(e) {}

        // Signature Image
        try {
            if (app.certificateUrl && app.certificateUrl !== "null") {
                const signatureImg = await getBase64ImageFromURL(app.certificateUrl);
                if (signatureImg) {
                    doc.addImage(signatureImg, "PNG", pageWidth - 180, y - 10, 100, 35);
                }
            } else {
                doc.setFont("times", "italic");
                doc.setTextColor(150);
                doc.text("[ Digitally Verified ]", pageWidth - 50, y + 15, { align: "right" });
                doc.setTextColor(0);
            }
        } catch (e) {}

        y += 40; 
        
        // Officer Details
        doc.setFont("times", "bold");
        doc.setFontSize(12);
        doc.text(authName.toUpperCase(), pageWidth - 50, y, { align: "right" }); 
        
        y += 15;
        doc.setFont("times", "normal");
        doc.setFontSize(10);
        doc.text(authRank, pageWidth - 50, y, { align: "right" }); 
        
        y += 12;
        const stationText = authStation.toLowerCase().includes("police station") ? authStation : `Police Station: ${authStation}`;
        doc.text(stationText, pageWidth - 50, y, { align: "right" }); 
        
        y += 12;
        doc.text("MAHARASHTRA POLICE", pageWidth - 50, y, { align: "right" });

        // --- SAVE PDF ---
        const safeFileName = safeName.replace(/\s+/g, '_');
        doc.save(`Official_PCC_${safeFileName}_${safeId}.pdf`);

    } catch (error) {
        console.error("PDF Generation Error Caught:", error);
        throw error; 
    }
};