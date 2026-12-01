import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import ProfileCard from '../components/ProfileCard';
import toast from 'react-hot-toast';

export default function Search() {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filters
    const [filters, setFilters] = useState({
        raasi: '',
        star: '',
        gothram: '',
        age_min: '18',
        age_max: '60'
    });

    const fetchProfiles = async () => {
        setLoading(true);
        try {
            // Build query string
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value) params.append(key, value);
            });

            const response = await api.get(`/search?${params.toString()}`);
            setProfiles(response.data);
        } catch (error) {
            if (error.response?.status === 403) {
                toast.error(error.response.data.error || 'Pending admin approval to search.');
            } else {
                toast.error('Failed to fetch profiles');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfiles();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Initial load

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const applyFilters = (e) => {
        e.preventDefault();
        fetchProfiles();
    };

    const handleSendInterest = async (toUserId) => {
        try {
            const res = await api.post('/interest/send', { to_user_id: toUserId });
            toast.success(res.data.message);
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to send interest');
        }
    };

    return (
        <div className="flex flex-col md:flex-row gap-8 min-h-[70vh]">

            {/* Sidebar Filters */}
            <div className="w-full md:w-1/4 bg-white p-6 rounded-xl shadow-md border border-gray-100 shrink-0 h-fit">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 border-b pb-2 text-primary">
                    Filters <span className="text-sm font-normal text-gray-500 tamil-text">(தேடல்)</span>
                </h2>

                <form onSubmit={applyFilters} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold mb-1">Age Range</label>
                        <div className="flex items-center gap-2">
                            <input type="number" name="age_min" value={filters.age_min} onChange={handleFilterChange} className="input-field py-1" min="18" max="100" />
                            <span>to</span>
                            <input type="number" name="age_max" value={filters.age_max} onChange={handleFilterChange} className="input-field py-1" min="18" max="100" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1 tamil-text">Raasi (இராசி)</label>
                        <select name="raasi" value={filters.raasi} onChange={handleFilterChange} className="input-field py-1.5 tamil-text">
                            <option value="">All</option>
                            {['மேஷம்', 'ரிஷபம்', 'மிதுனம்', 'கடகம்', 'சிம்மம்', 'கன்னி', 'துலாம்', 'விருச்சிகம்', 'தனுசு', 'மகரம்', 'கும்பம்', 'மீனம்'].map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1 tamil-text">Natchathiram (நட்சத்திரம்)</label>
                        <input type="text" name="star" value={filters.star} onChange={handleFilterChange} className="input-field py-1.5" placeholder="e.g. அஸ்வினி" />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1 tamil-text">Gothram (கோத்திரம்)</label>
                        <input type="text" name="gothram" value={filters.gothram} onChange={handleFilterChange} className="input-field py-1.5" placeholder="Search by gothram..." />
                    </div>

                    <button type="submit" className="w-full btn-accent mt-4">
                        Apply Filters
                    </button>
                </form>
            </div>

            {/* Results Grid */}
            <div className="w-full md:w-3/4">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    Matched Profiles <span className="text-primary">({profiles?.length || 0})</span>
                </h2>

                {loading ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6 animate-pulse">
                        {[1, 2, 3, 4].map(n => (
                            <div key={n} className="bg-white rounded-xl shadow-sm border p-4 h-48 flex gap-4">
                                <div className="w-1/3 bg-gray-200 rounded"></div>
                                <div className="w-2/3 space-y-3 py-2">
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                    <div className="h-16 bg-gray-100 rounded mt-4"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : profiles.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                        {profiles.map(profile => (
                            <ProfileCard
                                key={profile.id}
                                profile={profile}
                                onSendInterest={handleSendInterest}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">No Profiles Found</h3>
                        <p className="text-gray-500">Try adjusting your filters to see more results.</p>
                    </div>
                )}
            </div>

        </div>
    );
}
