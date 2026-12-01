import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalProfiles: 0,
        pendingApproval: 0,
        approvedToday: 0,
        totalUsers: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/dashboard');
            setStats(res.data);
        } catch (error) {
            console.error('Failed to load dashboard stats');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-20">Loading dashboard...</div>;

    return (
        <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h2>

            <div className="grid md:grid-cols-4 gap-6 mb-10">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-l-4 border-l-primary flex flex-col justify-center items-center text-center hover:shadow-md transition-shadow">
                    <span className="text-gray-500 text-sm font-semibold mb-1 uppercase tracking-wider">Total Profiles</span>
                    <span className="text-4xl font-bold text-gray-800">{stats.totalProfiles}</span>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-l-4 border-l-yellow-500 flex flex-col justify-center items-center text-center hover:shadow-md transition-shadow">
                    <span className="text-gray-500 text-sm font-semibold mb-1 uppercase tracking-wider">Pending Approval</span>
                    <span className="text-4xl font-bold text-yellow-600">{stats.pendingApproval}</span>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-l-4 border-l-green-500 flex flex-col justify-center items-center text-center hover:shadow-md transition-shadow">
                    <span className="text-gray-500 text-sm font-semibold mb-1 uppercase tracking-wider">Approved Today</span>
                    <span className="text-4xl font-bold text-green-600">{stats.approvedToday}</span>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-l-4 border-l-blue-500 flex flex-col justify-center items-center text-center hover:shadow-md transition-shadow">
                    <span className="text-gray-500 text-sm font-semibold mb-1 uppercase tracking-wider">Total Users</span>
                    <span className="text-4xl font-bold text-blue-600">{stats.totalUsers}</span>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-8 text-center max-w-2xl mx-auto mt-12">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Quick Actions</h3>
                <p className="text-gray-600 mb-6 font-body">Navigate to the profiles management section to review, approve, or reject new user registrations.</p>
                <Link to="/admin/profiles" className="btn-accent px-8 py-3 text-lg rounded-full">
                    Manage All Profiles
                </Link>
            </div>

        </div>
    );
}
