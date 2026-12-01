import { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export default function MyProfile() {
    const { user } = useAuthStore();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});

    useEffect(() => {
        fetchMyProfile();
    }, []);

    const fetchMyProfile = async () => {
        try {
            const res = await api.get('/profile');
            setProfile(res.data);
            setFormData(res.data);
        } catch (error) {
            toast.error('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // In a real app we'd split update routes for profile/horoscope logic here,
            // For simplicity, we just trigger the profile update route using subset of fields
            await api.put('/profile', {
                gothram: formData.gothram, vamsam: formData.vamsam, name: formData.name,
                age: formData.age, height: formData.height, education: formData.education,
                job_title: formData.job_title, income_per_month: formData.income_per_month,
                income_per_year: formData.income_per_year, father_name: formData.father_name,
                mother_name: formData.mother_name, family_name: formData.family_name
            });
            toast.success('Profile updated successfully');
            setIsEditing(false);
            fetchMyProfile();
        } catch (error) {
            toast.error('Failed to update profile');
        }
    };

    if (loading) return <div className="text-center py-20">Loading your profile...</div>;

    return (
        <div className="max-w-4xl mx-auto">

            {!user.is_approved && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 shadow-sm">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-yellow-700 font-semibold">
                                Your profile is pending admin approval. You will not be visible in search results and cannot browse other profiles until approved.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-md p-6 md:p-10 border border-gray-100">
                <div className="flex justify-between items-center mb-8 border-b pb-4">
                    <h2 className="text-3xl font-bold text-primary">My Profile Overview</h2>
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="btn-outline px-6 py-2"
                    >
                        {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                    </button>
                </div>

                {isEditing ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div><label className="block mb-1 font-semibold">Name</label><input type="text" name="name" className="input-field" value={formData.name || ''} onChange={handleChange} required /></div>
                            <div><label className="block mb-1 font-semibold">Age</label><input type="number" name="age" className="input-field" value={formData.age || ''} onChange={handleChange} /></div>
                            <div><label className="block mb-1 font-semibold">Job</label><input type="text" name="job_title" className="input-field" value={formData.job_title || ''} onChange={handleChange} /></div>
                            <div><label className="block mb-1 font-semibold">Education</label><input type="text" name="education" className="input-field" value={formData.education || ''} onChange={handleChange} /></div>
                            <div><label className="block mb-1 font-semibold">Income/Year</label><input type="text" name="income_per_year" className="input-field" value={formData.income_per_year || ''} onChange={handleChange} /></div>
                            <div><label className="block mb-1 font-semibold">Height</label><input type="text" name="height" className="input-field" value={formData.height || ''} onChange={handleChange} /></div>
                        </div>
                        <button type="submit" className="btn-primary w-full py-3 text-lg mt-4">Save Changes</button>
                    </form>
                ) : (
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div><span className="text-sm text-gray-500 block">Name</span><span className="font-semibold text-lg">{profile?.name}</span></div>
                            <div><span className="text-sm text-gray-500 block">Age</span><span className="font-semibold text-lg">{profile?.age} Yrs</span></div>
                            <div><span className="text-sm text-gray-500 block">Serial No</span><span className="font-semibold text-lg">{profile?.serial_no}</span></div>
                            <div><span className="text-sm text-gray-500 block">Job</span><span className="font-semibold text-lg">{profile?.job_title || 'N/A'}</span></div>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-lg border flex flex-col items-center justify-center">
                            <div className="w-32 h-32 bg-gray-200 rounded-full mb-4 overflow-hidden border-4 border-white shadow-sm">
                                <img
                                    src={profile?.photo ? `http://localhost/metrimony${profile?.photo}` : 'https://via.placeholder.com/150'}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Photo upload logic can be added here if needed */}
                            <p className="text-sm text-gray-500">Edit features for full horoscope and siblings can be managed via separate dedicated interfaces in a real app.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
