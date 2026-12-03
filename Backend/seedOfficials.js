const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Station = require('./models/Station');

dotenv.config();

const DEFAULT_PASSWORD = 'Admin@123';
const DEFAULT_ID_PHOTO = 'uploads/pune-police-id.png';

const policeProfiles = [
  { title: 'Mr.', firstName: 'Rajesh', lastName: 'Kulkarni', gender: 'Male', designation: 'Inspector' },
  { title: 'Mrs.', firstName: 'Sneha', lastName: 'Deshmukh', gender: 'Female', designation: 'Sub-Inspector (SI)' },
  { title: 'Mr.', firstName: 'Vikram', lastName: 'Patil', gender: 'Male', designation: 'Deputy Superintendent of Police (DSP)' },
  { title: 'Ms.', firstName: 'Pooja', lastName: 'Joshi', gender: 'Female', designation: 'Inspector' },
  { title: 'Mr.', firstName: 'Sandeep', lastName: 'Shinde', gender: 'Male', designation: 'Sub-Inspector (SI)' },
  { title: 'Mr.', firstName: 'Amol', lastName: 'Pawar', gender: 'Male', designation: 'Assistant Sub-Inspector (ASI)' },
  { title: 'Mrs.', firstName: 'Priya', lastName: 'Kadam', gender: 'Female', designation: 'Inspector' },
  { title: 'Mr.', firstName: 'Nitin', lastName: 'Bhosale', gender: 'Male', designation: 'Head Constable' },
  { title: 'Mr.', firstName: 'Sachin', lastName: 'Gaikwad', gender: 'Male', designation: 'Sub-Inspector (SI)' },
  { title: 'Ms.', firstName: 'Anjali', lastName: 'Sawant', gender: 'Female', designation: 'Assistant Sub-Inspector (ASI)' },
  { title: 'Mr.', firstName: 'Prashant', lastName: 'More', gender: 'Male', designation: 'Inspector' },
  { title: 'Mr.', firstName: 'Tushar', lastName: 'Jagtap', gender: 'Male', designation: 'Constable' },
  { title: 'Mrs.', firstName: 'Kavita', lastName: 'Salunkhe', gender: 'Female', designation: 'Deputy Superintendent of Police (DSP)' },
  { title: 'Mr.', firstName: 'Mahesh', lastName: 'Chavan', gender: 'Male', designation: 'Inspector' },
  { title: 'Mr.', firstName: 'Rohan', lastName: 'Kamble', gender: 'Male', designation: 'Sub-Inspector (SI)' },
  { title: 'Ms.', firstName: 'Neha', lastName: 'Mane', gender: 'Female', designation: 'Assistant Sub-Inspector (ASI)' },
  { title: 'Mr.', firstName: 'Ganesh', lastName: 'Thorat', gender: 'Male', designation: 'Inspector' },
  { title: 'Mr.', firstName: 'Deepak', lastName: 'Jadhav', gender: 'Male', designation: 'Head Constable' },
  { title: 'Mrs.', firstName: 'Manisha', lastName: 'Raut', gender: 'Female', designation: 'Sub-Inspector (SI)' },
  { title: 'Mr.', firstName: 'Akash', lastName: 'Pisal', gender: 'Male', designation: 'Constable' },
  { title: 'Mr.', firstName: 'Sagar', lastName: 'Kale', gender: 'Male', designation: 'Inspector' },
  { title: 'Ms.', firstName: 'Shraddha', lastName: 'Phadke', gender: 'Female', designation: 'Sub-Inspector (SI)' },
  { title: 'Mr.', firstName: 'Omkar', lastName: 'Desai', gender: 'Male', designation: 'Assistant Sub-Inspector (ASI)' },
  { title: 'Mr.', firstName: 'Yogesh', lastName: 'Ghodke', gender: 'Male', designation: 'Inspector' },
  { title: 'Mrs.', firstName: 'Pallavi', lastName: 'Nimbalkar', gender: 'Female', designation: 'Deputy Superintendent of Police (DSP)' },
  { title: 'Mr.', firstName: 'Kiran', lastName: 'Sonawane', gender: 'Male', designation: 'Sub-Inspector (SI)' },
  { title: 'Mr.', firstName: 'Aditya', lastName: 'Gokhale', gender: 'Male', designation: 'Inspector' },
];

const toStationSlug = (stationName) =>
  stationName
    .toLowerCase()
    .replace(/\bpolice station\b/g, '')
    .replace(/[^a-z0-9]+/g, '')
    .trim();

const seedOfficials = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB...');

    const stations = await Station.find({ district: 'Pune' }).sort({ name: 1 });
    if (stations.length === 0) {
      throw new Error('No Pune stations found in MongoDB. Run `node seeder.js` first.');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, salt);

    const allStationNames = stations.map((s) => s.name);
    const createdPolice = [];
    const createdSenior = [];

    // 1. Seed one Police Official per Pune Station
    for (let i = 0; i < stations.length; i++) {
      const stationName = stations[i].name;
      const profile = policeProfiles[i % policeProfiles.length];
      const slug = toStationSlug(stationName);
      const email = `${slug}@punepolice.gov.in`;
      const mobile = `98220${String(10001 + i).padStart(5, '0')}`;
      const aadhar = `411005${String(100001 + i).padStart(6, '0')}`;

      const doc = await User.findOneAndUpdate(
        { email },
        {
          $set: {
            role: 'police',
            title: profile.title,
            firstName: profile.firstName,
            lastName: profile.lastName,
            email,
            password: hashedPassword,
            mobile,
            gender: profile.gender,
            aadhar,
            idPhoto: DEFAULT_ID_PHOTO,
            station: stationName,
            designation: profile.designation,
            secretCode: 'POLICE123',
            isOnline: false,
          },
        },
        { upsert: true, returnDocument: 'after' }
      );

      createdPolice.push({
        name: `${doc.title} ${doc.firstName} ${doc.lastName}`,
        designation: doc.designation,
        station: doc.station,
        email: doc.email,
      });
    }

    // 2. Seed Senior Officials across all 6 Senior Designations
    const mid = Math.ceil(allStationNames.length / 2);
    const zoneWest = allStationNames.filter((n) =>
      ['Shivajinagar', 'Deccan', 'Kothrud', 'Warje', 'Sinhagad', 'Chatushrungi', 'Baner', 'Wakad', 'Hinjewadi'].some((k) => n.includes(k))
    );
    const zoneEast = allStationNames.filter((n) =>
      ['Bund Garden', 'Koregaon', 'Lashkar', 'Vimantal', 'Yerwada', 'Hadapsar', 'Mundhwa', 'Kharadi', 'Wanowrie'].some((k) => n.includes(k))
    );
    const zoneCentralSouth = allStationNames.filter((n) => !zoneWest.includes(n) && !zoneEast.includes(n));

    const seniorProfiles = [
      {
        title: 'Mr.',
        firstName: 'Amitesh',
        lastName: 'Kumar',
        gender: 'Male',
        email: 'dgp.pune@punepolice.gov.in',
        designation: 'Director General of Police (DGP)',
        stationList: allStationNames,
      },
      {
        title: 'Mrs.',
        firstName: 'Rashmi',
        lastName: 'Shukla',
        gender: 'Female',
        email: 'adgp.pune@punepolice.gov.in',
        designation: 'Additional Director General of Police (ADGP)',
        stationList: allStationNames,
      },
      {
        title: 'Mr.',
        firstName: 'Pravin',
        lastName: 'Pawar',
        gender: 'Male',
        email: 'igp.pune@punepolice.gov.in',
        designation: 'Inspector General of Police (IGP)',
        stationList: allStationNames.slice(0, mid),
      },
      {
        title: 'Ms.',
        firstName: 'Meera',
        lastName: 'Borwankar',
        gender: 'Female',
        email: 'dig.pune@punepolice.gov.in',
        designation: 'Deputy Inspector General of Police (DIG)',
        stationList: allStationNames.slice(mid),
      },
      {
        title: 'Mr.',
        firstName: 'Sandeep',
        lastName: 'Karnik',
        gender: 'Male',
        email: 'sp.pune@punepolice.gov.in',
        designation: 'Superintendent of Police (SP)',
        stationList: zoneWest.length ? zoneWest : allStationNames.slice(0, 9),
      },
      {
        title: 'Mrs.',
        firstName: 'Tejaswi',
        lastName: 'Satpute',
        gender: 'Female',
        email: 'asp.pune@punepolice.gov.in',
        designation: 'Additional Superintendent of Police (ASP)',
        stationList: [...zoneEast, ...zoneCentralSouth].length ? [...zoneEast, ...zoneCentralSouth] : allStationNames.slice(9),
      },
    ];

    for (let i = 0; i < seniorProfiles.length; i++) {
      const s = seniorProfiles[i];
      const mobile = `98230${String(20001 + i).padStart(5, '0')}`;
      const aadhar = `411001${String(200001 + i).padStart(6, '0')}`;

      const doc = await User.findOneAndUpdate(
        { email: s.email },
        {
          $set: {
            role: 'senior',
            title: s.title,
            firstName: s.firstName,
            lastName: s.lastName,
            email: s.email,
            password: hashedPassword,
            mobile,
            gender: s.gender,
            aadhar,
            idPhoto: DEFAULT_ID_PHOTO,
            station: s.stationList.join(', '),
            designation: s.designation,
            secretCode: 'HIGHCOMMAND_2025',
            isOnline: false,
          },
        },
        { upsert: true, returnDocument: 'after' }
      );

      createdSenior.push({
        name: `${doc.title} ${doc.firstName} ${doc.lastName}`,
        designation: doc.designation,
        stationsCount: s.stationList.length,
        email: doc.email,
      });
    }

    console.log(`\n👮 Seeded ${createdPolice.length} Police Officials (Password: ${DEFAULT_PASSWORD} | Secret Code: POLICE123):`);
    console.table(createdPolice);

    console.log(`\n🎖️ Seeded ${createdSenior.length} Senior Officials (Password: ${DEFAULT_PASSWORD} | Secret Code: HIGHCOMMAND_2025):`);
    console.table(createdSenior);

    process.exit(0);
  } catch (error) {
    console.error(`❌ Error seeding officials: ${error.message}`);
    process.exit(1);
  }
};

seedOfficials();
