import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Interests() {
    const [received, setReceived] = useState([]);
    const [sent, setSent] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('received');

    useEffect(() => {
        fetchInterests();
    }, []);

    const fetchInterests = async () => {
        setLoading(true);
        try {
            const [receivedRes, sentRes] = await Promise.all([
                api.get('/interest/received'),
                api.get('/interest/sent')
            ]);
            setReceived(receivedRes.data);
            setSent(sentRes.data);
        } catch (error) {
            toast.error('Failed to fetch interests');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.put(`/interest/${id}`, { status });
            toast.success(`Interest ${status}`);
            fetchInterests(); // Refresh lists
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to update interest');
        }
    };

    const getStatusBadge = (status) => {
        if (status === 'pending') return <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded border border-yellow-200 uppercase tracking-wide font-semibold">Pending</span>;
        if (status === 'accepted') return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded border border-green-200 uppercase tracking-wide font-semibold">Accepted</span>;
        if (status === 'rejected') return <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded border border-red-200 uppercase tracking-wide font-semibold">Rejected</span>;
        return null;
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-6">Manage Interests</h2>

            {/* Tabs */}
            <div className="flex border-b mb-6">
                <button
                    className={`px-6 py-3 font-semibold text-lg ${activeTab === 'received' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('received')}
                >
                    Received Interests ({received.length})
                </button>
                <button
                    className={`px-6 py-3 font-semibold text-lg ${activeTab === 'sent' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveTab('sent')}
                >
                    Sent Interests ({sent.length})
                </button>
            </div>

            {loading ? (
                <div className="text-center py-10 text-gray-500">Loading interests...</div>
            ) : (
                <div className="space-y-4">

                    {/* Active List */}
                    {(activeTab === 'received' ? received : sent).length === 0 ? (
                        <div className="bg-white p-10 text-center rounded-xl shadow-sm border border-gray-100 text-gray-500">
                            No interests found in this tab.
                        </div>
                    ) : (
                        (activeTab === 'received' ? received : sent).map(interest => (
                            <div key={interest.interest_id} className="bg-white p-4 rounded-lg shadow-sm border flex items-center justify-between hover:shadow-md transition-shadow">

                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden shrink-0">
                                        <img
                                            src={interest.photo ? `http://localhost/metrimony${interest.photo}` : 'https://via.placeholder.com/150'}
                                            alt={interest.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <Link to={`/profile/${interest.profile_id}`} className="font-bold text-lg text-primary hover:underline">{interest.name}</Link>
                                        <div className="text-sm text-gray-500">{interest.age} yrs • {interest.job_title || 'N/A'}</div>
                                        <div className="text-xs text-gray-400 mt-1">Sent at: {new Date(interest.sent_at).toLocaleDateString()}</div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-2 shrink-0 ml-4">
                                    {getStatusBadge(interest.status)}

                                    {activeTab === 'received' && interest.status === 'pending' && (
                                        <div className="flex gap-2 mt-2">
                                            <button
                                                onClick={() => handleUpdateStatus(interest.interest_id, 'accepted')}
                                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                                            >
                                                Accept
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(interest.interest_id, 'rejected')}
                                                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded text-sm font-medium transition-colors"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                </div>

                            </div>
                        ))
                    )}

                </div>
            )}
        </div>
    );
}
