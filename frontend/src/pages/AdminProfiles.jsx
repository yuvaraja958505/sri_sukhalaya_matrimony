import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export default function AdminProfiles() {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({
        status: 'pending', // pending, approved, all
        raasi: '',
        star: ''
    });

    const fetchProfiles = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.status !== 'all') params.append('status', filters.status);
            if (filters.raasi) params.append('raasi', filters.raasi);
            if (filters.star) params.append('star', filters.star);

            const res = await api.get(`/admin/profiles?${params.toString()}`);
            setProfiles(res.data);
        } catch (error) {
            toast.error('Failed to load profiles');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfiles();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filters]);

    const handleApprove = async (id) => {
        try {
            await api.put(`/admin/approve/${id}`);
            toast.success('Profile approved');
            fetchProfiles();
        } catch (error) {
            toast.error('Failed to approve profile');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to permanently delete this profile and user?')) return;
        try {
            await api.delete(`/admin/profile/${id}`);
            toast.success('Profile deleted');
            fetchProfiles();
        } catch (error) {
            toast.error('Failed to delete profile');
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Manage Profiles</h2>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-6 flex flex-wrap gap-4 items-end">
                <div>
                    <label className="block text-sm font-semibold mb-1 text-gray-600">Status</label>
                    <select
                        className="input-field py-1.5"
                        value={filters.status}
                        onChange={e => setFilters({ ...filters, status: e.target.value })}
                    >
                        <option value="pending">Pending Approval</option>
                        <option value="approved">Approved</option>
                        <option value="all">All</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-1 text-gray-600">Raasi</label>
                    <select
                        className="input-field py-1.5 tamil-text"
                        value={filters.raasi}
                        onChange={e => setFilters({ ...filters, raasi: e.target.value })}
                    >
                        <option value="">All</option>
                        {['மேஷம்', 'ரிஷபம்', 'மிதுனம்', 'கடகம்', 'சிம்மம்', 'கன்னி', 'துலாம்', 'விருச்சிகம்', 'தனுசு', 'மகரம்', 'கும்பம்', 'மீனம்'].map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-1 text-gray-600">Star</label>
                    <input
                        type="text"
                        className="input-field py-1.5"
                        placeholder="Search star..."
                        value={filters.star}
                        onChange={e => setFilters({ ...filters, star: e.target.value })}
                    />
                </div>

                <button onClick={fetchProfiles} className="btn-primary py-1.5 px-6 ml-auto">Refresh</button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-700 uppercase text-sm border-b">
                                <th className="p-4 font-semibold">Profile</th>
                                <th className="p-4 font-semibold">Details</th>
                                <th className="p-4 font-semibold">Astrology</th>
                                <th className="p-4 font-semibold">Date Registered</th>
                                <th className="p-4 font-semibold">Status</th>
                                <th className="p-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {loading ? (
                                <tr><td colSpan="6" className="p-8 text-center text-gray-500">Loading profiles...</td></tr>
                            ) : profiles.length === 0 ? (
                                <tr><td colSpan="6" className="p-8 text-center text-gray-500">No profiles found matching current filters.</td></tr>
                            ) : (
                                profiles.map(profile => (
                                    <tr key={profile.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={profile.photo ? `http://localhost/metrimony${profile.photo}` : 'https://via.placeholder.com/40'}
                                                    alt=""
                                                    className="w-10 h-10 rounded-full object-cover text-[8px]"
                                                />
                                                <div>
                                                    <p className="font-bold text-gray-800">{profile.name}</p>
                                                    <p className="text-xs text-gray-500">{profile.serial_no}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm">{profile.age} yrs</p>
                                            <p className="text-sm text-gray-600 truncate max-w-[150px]">{profile.job_title || '-'}</p>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm tamil-text">{profile.raasi || '-'}</p>
                                            <p className="text-sm text-gray-600 tamil-text truncate max-w-[150px]">{profile.natchathiram || '-'}</p>
                                        </td>
                                        <td className="p-4 text-sm text-gray-600">
                                            {new Date(profile.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs font-semibold uppercase ${profile.is_approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {profile.is_approved ? 'Approved' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link to={`/profile/${profile.id}`} className="text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1 rounded text-sm transition-colors border border-blue-100">
                                                    View
                                                </Link>
                                                {!profile.is_approved && (
                                                    <button
                                                        onClick={() => handleApprove(profile.id)}
                                                        className="text-green-600 hover:text-green-800 bg-green-50 px-3 py-1 rounded text-sm transition-colors border border-green-100"
                                                    >
                                                        Approve
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(profile.id)}
                                                    className="text-red-600 hover:text-red-800 bg-red-50 px-3 py-1 rounded text-sm transition-colors border border-red-100"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
