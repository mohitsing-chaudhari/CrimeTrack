import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaFileContract, FaIdCard } from "react-icons/fa";
import SkeletonLoader from "../common/SkeletonLoader";

const ENDPOINT = "http://localhost:5000";

const PCCInbox = ({ currentUser }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();

  useEffect(() => {
      fetchApplications();
  }, []);

  const fetchApplications = async () => {
      try {
          const userInfo = JSON.parse(localStorage.getItem("userInfo"));
          const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
          const { data } = await axios.get(`${ENDPOINT}/api/pcc/station-applications`, config);
          setApplications(data);
      } catch (error) {
          toast.error("Failed to fetch PCC applications.");
      } finally {
          setLoading(false);
      }
  };

  const getStatusColor = (status) => {
      if (status === 'Approved') return 'text-green-400 bg-green-500/20 border-green-500/30';
      if (status === 'Rejected') return 'text-red-400 bg-red-500/20 border-red-500/30';
      return 'text-amber-400 bg-amber-500/20 border-amber-500/30';
  };

  return (
    <div className="text-slate-200">
      <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
          <div>
              <h2 className="text-2xl font-black text-white flex items-center gap-3 tracking-wide">
                  <FaFileContract className="text-teal-400" /> PCC Applications Inbox
              </h2>
              <p className="text-xs text-slate-400 mt-1">Verify citizen backgrounds and issue clearance certificates.</p>
          </div>
          <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-600 font-mono text-sm shadow-inner hidden md:block">
              Station: <span className="text-teal-400 font-bold">{currentUser.station}</span>
          </div>
      </div>

      {loading ? (
          <SkeletonLoader count={3} />
      ) : applications.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-700 rounded-xl bg-slate-800/30">
              <p className="text-slate-500 font-bold uppercase tracking-widest">No Pending Applications</p>
          </div>
      ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {applications.map((app) => (
                  <motion.div 
                      key={app._id}
                      whileHover={{ scale: 1.01 }}
                      // ✅ FIX: Seeda naye page (route) par bhej raha hai
                      onClick={() => navigate(`/police/pcc-verify/${app._id}`)}
                      className="bg-slate-800/60 border border-slate-700 p-4 rounded-xl shadow-lg cursor-pointer hover:border-teal-500/50 transition-all flex gap-4"
                  >
                      <img src={app.applicantPhoto} alt="Applicant" className="w-24 h-24 object-cover rounded-lg border border-slate-600 shadow-md" />
                      <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                              <h3 className="text-lg font-bold text-white line-clamp-1">{app.fullName}</h3>
                              <span className={`text-[10px] px-2 py-0.5 rounded border font-bold uppercase tracking-wider ${getStatusColor(app.status)}`}>
                                  {app.status}
                              </span>
                          </div>
                          <p className="text-xs text-slate-400 mb-2 flex items-center gap-1 line-clamp-1"><FaIdCard /> {app.purpose}</p>
                          <p className="text-[10px] font-mono text-slate-500">ID: {app._id.slice(-8).toUpperCase()}</p>
                          <p className="text-[10px] font-mono text-slate-500">Applied: {new Date(app.createdAt).toLocaleDateString()}</p>
                      </div>
                  </motion.div>
              ))}
          </div>
      )}
    </div>
  );
};

export default PCCInbox;