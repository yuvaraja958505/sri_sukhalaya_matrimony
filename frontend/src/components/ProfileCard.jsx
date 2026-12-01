import { Link } from 'react-router-dom';

export default function ProfileCard({ profile, showInterestBtn = true, onSendInterest }) {
    // Use a default image if no photo is present
    const photoUrl = profile.photo
        ? `http://localhost/metrimony${profile.photo}`
        : 'https://via.placeholder.com/150?text=No+Photo';

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col sm:flex-row h-full">

            {/* Photo Section */}
            <div className="sm:w-1/3 h-48 sm:h-auto bg-gray-200 relative overflow-hidden shrink-0">
                <img
                    src={photoUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=No+Photo'; }}
                />
                <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                    {profile.serial_no}
                </div>
            </div>

            {/* Details Section */}
            <div className="p-4 sm:p-5 flex flex-col flex-grow">
                <div className="mb-2">
                    <Link to={`/profile/${profile.id}`} className="text-xl font-bold text-primary hover:underline">
                        {profile.name}
                    </Link>
                    <div className="text-gray-600 text-sm mt-1 flex items-center gap-2">
                        <span className="font-semibold">{profile.age} yrs</span>
                        <span>•</span>
                        <span>{profile.job_title || 'Not specified'}</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700 mb-4 mt-2 bg-gray-50 p-3 rounded">
                    <div>
                        <span className="block text-xs text-gray-500 tamil-text">இராசி</span>
                        <span className="font-medium tamil-text">{profile.raasi || '-'}</span>
                    </div>
                    <div>
                        <span className="block text-xs text-gray-500 tamil-text">நட்சத்திரம்</span>
                        <span className="font-medium tamil-text">{profile.natchathiram || '-'}</span>
                    </div>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-2 border-t">
                    <Link to={`/profile/${profile.id}`} className="flex-1 text-center btn-outline py-1.5 text-sm">
                        View Profile
                    </Link>

                    {showInterestBtn && (
                        <button
                            onClick={() => onSendInterest(profile.user_id)}
                            className="flex-1 btn-primary py-1.5 text-sm"
                        >
                            Send Interest
                        </button>
                    )}
                </div>
            </div>

        </div>
    );
}
