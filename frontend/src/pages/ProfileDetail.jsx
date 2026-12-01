import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import toast from 'react-hot-toast';
import HoroscopeChart from '../components/HoroscopeChart';

export default function ProfileDetail() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [siblings, setSiblings] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const [profileRes, siblingsRes] = await Promise.all([
                    api.get(`/profile/${id}`),
                    // We might need to adjust API to fetch siblings by profile ID for public view if needed, 
                    // or we can just fetch everything if standard get provides it. Assuming profile GET doesn't return siblings yet based on API code.
                    // Let's rely on standard profile fetch first. For now siblings is guarded on API by their own user, let's keep it simple.
                    // Wait, the siblings route requires profile_id which we got from userId. We can't view others siblings right now.
                    // I'll update the node backend if needed, or just skip siblings on public view if not included in profile API. 
                ]);
                setProfile(profileRes.data);
            } catch (error) {
                toast.error('Failed to load profile details');
                navigate('/search');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [id, navigate]);

    const handleSendInterest = async () => {
        try {
            const res = await api.post('/interest/send', { to_user_id: profile.user_id });
            toast.success(res.data.message);
        } catch (error) {
            toast.error(error.response?.data?.error || 'Failed to send interest');
        }
    };

    if (loading) return <div className="text-center py-20">Loading profile...</div>;
    if (!profile) return <div className="text-center py-20">Profile not found.</div>;

    const photoUrl = profile.photo ? `http://localhost/metrimony${profile.photo}` : 'https://via.placeholder.com/300?text=No+Photo';

    return (
        <div className="max-w-5xl mx-auto space-y-8">

            {/* Top Header Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col md:flex-row">
                <div className="md:w-1/3 bg-gray-100 relative">
                    <img src={photoUrl} alt={profile.name} className="w-full h-[400px] object-cover object-top" />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                        <p className="text-sm font-semibold opacity-80">Profile ID</p>
                        <p className="text-xl tracking-wider">{profile.serial_no}</p>
                    </div>
                </div>

                <div className="md:w-2/3 p-8 flex flex-col">
                    <div className="mb-6">
                        <h1 className="text-4xl font-bold text-primary mb-2">{profile.name}</h1>
                        <p className="text-xl text-gray-600 flex items-center gap-2">
                            {profile.age} Years • {profile.height || 'Height Not Specified'}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-gray-700 mb-8 border-t border-b py-6">
                        <div><span className="text-sm text-gray-500 block mb-1">Education</span><span className="font-medium">{profile.education || '-'}</span></div>
                        <div><span className="text-sm text-gray-500 block mb-1">Profession</span><span className="font-medium">{profile.job_title || '-'}</span></div>
                        <div><span className="text-sm text-gray-500 block mb-1">Annual Income</span><span className="font-medium">{profile.income_per_year || '-'}</span></div>
                        <div><span className="text-sm text-gray-500 block mb-1">Monthly Income</span><span className="font-medium">{profile.income_per_month || '-'}</span></div>
                    </div>

                    <div className="p-4 bg-primary/5 rounded-lg mb-8">
                        <h3 className="font-bold text-lg mb-2 text-primary tamil-text">கோத்திரம் / வங்குசம்</h3>
                        <p className="font-medium text-lg tamil-text">{profile.gothram || '-'} / {profile.vamsam || '-'}</p>
                    </div>

                    <div className="mt-auto self-start">
                        <button onClick={handleSendInterest} className="btn-accent px-8 py-3 text-lg rounded-full shadow-lg hover:scale-105 transform transition-all">
                            Send Interest
                        </button>
                    </div>
                </div>
            </div>

            {/* Details Tabs / Content */}
            <div className="grid md:grid-cols-2 gap-8">

                {/* Family Details */}
                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                    <h2 className="text-2xl font-bold text-primary mb-6 border-b pb-2">Family Details <span className="text-base font-normal text-gray-500 tamil-text">(குடும்ப விவரங்கள்)</span></h2>
                    <ul className="space-y-4">
                        <li className="flex flex-col"><span className="text-sm text-gray-500">Father's Name (தந்தை)</span><span className="font-medium text-lg">{profile.father_name || '-'}</span></li>
                        <li className="flex flex-col"><span className="text-sm text-gray-500">Mother's Name (தாயார்)</span><span className="font-medium text-lg">{profile.mother_name || '-'}</span></li>
                        <li className="flex flex-col"><span className="text-sm text-gray-500">Family Reference (குடும்ப குறிப்பு)</span><span className="font-medium text-lg">{profile.family_name || '-'}</span></li>
                    </ul>
                </div>

                {/* Expectations */}
                <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                    <h2 className="text-2xl font-bold text-primary mb-6 border-b pb-2">Partner Expectations</h2>
                    <div className="space-y-4">
                        <div><h3 className="text-sm text-gray-500">General Expectations (எதிர்பார்ப்புகள்)</h3><p className="bg-gray-50 p-3 rounded mt-1">{profile.expectations || 'Not specified'}</p></div>
                        <div><h3 className="text-sm text-gray-500">Preferred Locations (எதிர்பார்க்கும் ஊர்கள்)</h3><p className="bg-gray-50 p-3 rounded mt-1">{profile.expecting_places || 'Any'}</p></div>
                        <div><h3 className="text-sm text-gray-500">Avoid Vamsams (தவிர்க்க வேண்டிய வங்குசங்கள்)</h3><p className="bg-red-50 text-red-700 p-3 rounded mt-1">{profile.avoid_vamsams || 'None'}</p></div>
                    </div>
                </div>
            </div>

            {/* Horoscope Details */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <h2 className="text-2xl font-bold text-primary mb-6 border-b pb-2">Horoscope <span className="text-base font-normal text-gray-500 tamil-text">(ஜாதக குறிப்பு)</span></h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <div><span className="text-sm text-gray-500 block mb-1 tamil-text">பிறந்த ஊர்</span><span className="font-medium">{profile.birth_place || '-'}</span></div>
                    <div><span className="text-sm text-gray-500 block mb-1">Date of Birth</span><span className="font-medium">{profile.birth_date || '-'}</span></div>
                    <div><span className="text-sm text-gray-500 block mb-1">Time of Birth</span><span className="font-medium">{profile.birth_time ? `${profile.birth_time} ${profile.am_pm}` : '-'}</span></div>
                    <div><span className="text-sm text-gray-500 block mb-1 tamil-text">லக்கினம்</span><span className="font-medium tamil-text">{profile.lagnam || '-'}</span></div>

                    <div><span className="text-sm text-gray-500 block mb-1 tamil-text">நட்சத்திரம்</span><span className="font-medium tamil-text">{profile.natchathiram || '-'}</span></div>
                    <div><span className="text-sm text-gray-500 block mb-1 tamil-text">இராசி</span><span className="font-medium tamil-text">{profile.raasi || '-'}</span></div>
                    <div><span className="text-sm text-gray-500 block mb-1 tamil-text">அம்சம்</span><span className="font-medium tamil-text">{profile.amcham || '-'}</span></div>
                    <div><span className="text-sm text-gray-500 block mb-1 tamil-text">திசை இருப்பு</span>
                        <span className="font-medium tamil-text">
                            {profile.direction ? `${profile.direction} - ` : ''}
                            {profile.year || 0} வருடம் {profile.month || 0} மாதம் {profile.day || 0} நாள்
                        </span>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    <HoroscopeChart data={profile.rasi_chart} title="ராசி சிட்டம்" />
                    <HoroscopeChart data={profile.amcham_chart} title="அம்ச சிட்டம்" />
                </div>
            </div>

        </div>
    );
}
