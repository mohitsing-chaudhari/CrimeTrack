import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FaTrash, FaPlus, FaShieldAlt } from "react-icons/fa";
import Navbar from "../../components/Navbar";
import { BASE_URL } from "../../config";

const ManageCrimeTypes = () => {
    const [crimeTypes, setCrimeTypes] = useState([]);
    const [newType, setNewType] = useState("");
    const [description, setDescription] = useState("");
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

    const fetchCrimeTypes = async () => {
        try {
            const { data } = await axios.get(`${BASE_URL}/api/metadata/crimetypes`, {
                headers: { Authorization: `Bearer ${userInfo.token}` }
            });
            setCrimeTypes(data);
        } catch (error) {
            toast.error("Failed to load Crime Types");
        }
    };

    useEffect(() => {
        fetchCrimeTypes();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newType) return toast.error("Crime Type Name is required");
        try {
            await axios.post(`${BASE_URL}/api/metadata/crimetypes`, 
                { name: newType, description },
                { headers: { Authorization: `Bearer ${userInfo.token}` }}
            );
            toast.success("Crime Type Added!");
            setNewType("");
            setDescription("");
            fetchCrimeTypes();
        } catch (error) {
            toast.error(error.response?.data?.message || "Error adding Crime Type");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this crime type?")) return;
        try {
            await axios.delete(`${BASE_URL}/api/metadata/crimetypes/${id}`, {
                headers: { Authorization: `Bearer ${userInfo.token}` }
            });
            toast.success("Crime Type Removed");
            fetchCrimeTypes();
        } catch (error) {
            toast.error("Failed to delete");
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 py-24">
                <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 uppercase mb-8 flex items-center gap-3">
                    <FaShieldAlt className="text-red-500" /> Manage Crime Types
                </h1>

                {/* Add Form */}
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 mb-8 shadow-xl">
                    <h3 className="text-lg font-bold mb-4 text-slate-300">Add New Crime Category</h3>
                    <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4">
                        <input 
                            type="text" 
                            placeholder="Crime Type (e.g. Cyber Fraud)" 
                            value={newType} 
                            onChange={(e) => setNewType(e.target.value)} 
                            className="flex-1 bg-slate-900 border border-slate-600 rounded-xl p-3 text-white outline-none focus:border-red-500"
                            required
                        />
                        <input 
                            type="text" 
                            placeholder="Description (Optional)" 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            className="flex-[2] bg-slate-900 border border-slate-600 rounded-xl p-3 text-white outline-none focus:border-red-500"
                        />
                        <button type="submit" className="bg-red-600 hover:bg-red-500 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
                            <FaPlus /> Add
                        </button>
                    </form>
                </div>

                {/* List Table */}
                <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-900 border-b border-slate-700">
                                <th className="p-4 text-slate-400 font-bold uppercase text-sm">Crime Type</th>
                                <th className="p-4 text-slate-400 font-bold uppercase text-sm">Description</th>
                                <th className="p-4 text-slate-400 font-bold uppercase text-sm text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {crimeTypes.map(type => (
                                <tr key={type._id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                                    <td className="p-4 font-bold text-white">{type.name}</td>
                                    <td className="p-4 text-slate-400 text-sm">{type.description || "N/A"}</td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => handleDelete(type._id)} className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {crimeTypes.length === 0 && (
                                <tr>
                                    <td colSpan="3" className="p-8 text-center text-slate-500">No Crime Types added yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageCrimeTypes;