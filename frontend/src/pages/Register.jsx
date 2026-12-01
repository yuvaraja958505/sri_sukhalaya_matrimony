import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export default function Register() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuthStore();

    // Unified state for all steps
    const [formData, setFormData] = useState({
        // Account details
        email: '', phone: '', password: '',
        // Step 1: Personal
        gothram: '', vamsam: '', name: '', age: '', height: '', education: '', job_title: '', income_per_month: '', income_per_year: '',
        // Step 2: Family
        father_name: '', mother_name: '', family_name: '',
        siblings: [{ name: '', age: '', gender: 'ஆண்', is_married: 'இல்லை' }],
        // Step 3: Horoscope
        birth_place: '', birth_date: '', birth_time: '', am_pm: 'AM', lagnam: '', natchathiram: '', raasi: '', amcham: '', direction: '', year: '', month: '', day: '',
        rasi_chart: {}, amcham_chart: {},
        // Step 4: Expectations
        expectations: '', expecting_places: '', avoid_vamsams: '',
        // Photo
        photo: null
    });

    const updateForm = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const nextStep = () => {
        if (step === 1 && (!formData.email || !formData.phone || !formData.password || !formData.name)) {
            toast.error("Please fill required personal details (Email, Phone, Password, Name).");
            return;
        }
        setStep(s => Math.min(s + 1, 4));
    };
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const handleSiblingChange = (index, field, value) => {
        const newSiblings = [...formData.siblings];
        newSiblings[index][field] = value;
        updateForm('siblings', newSiblings);
    };

    const addSibling = () => {
        if (formData.siblings.length < 4) {
            updateForm('siblings', [...formData.siblings, { name: '', age: '', gender: 'ஆண்', is_married: 'இல்லை' }]);
        } else {
            toast.error('Maximum 4 siblings allowed');
        }
    };

    const removeSibling = (index) => {
        updateForm('siblings', formData.siblings.filter((_, i) => i !== index));
    };

    // Mock Component for Interactive SVG Grid (simplified for now, full implementation inside HoroscopeChart component later)
    const renderHoroscopeGrid = (chartType) => {
        const cells = [12, 1, 2, 3, 11, 'center', 'center', 4, 10, 'center', 'center', 5, 9, 8, 7, 6];

        return (
            <div className="grid grid-cols-4 grid-rows-4 gap-1 w-full max-w-sm mx-auto aspect-square bg-primary-dark p-1">
                {cells.map((cell, idx) => {
                    if (cell === 'center') {
                        if (idx === 5) return <div key={idx} className="bg-white col-span-2 row-span-2 flex items-center justify-center font-bold text-xl">{chartType === 'rasi' ? 'ராசி' : 'அம்சம்'}</div>;
                        return null;
                    }
                    const val = formData[`${chartType}_chart`][cell] || '';
                    return (
                        <div key={idx} className="bg-white flex items-center justify-center p-1">
                            <input
                                type="text"
                                className="w-full h-full text-center text-xs outline-none focus:bg-yellow-50"
                                value={val}
                                onChange={(e) => updateForm(`${chartType}_chart`, { ...formData[`${chartType}_chart`], [cell]: e.target.value })}
                                placeholder=""
                            />
                        </div>
                    );
                })}
            </div>
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (step !== 4) return;
        setLoading(true);

        try {
            // 1. Register User (creates empty profile & horoscope)
            const authRes = await api.post('/auth/register', {
                email: formData.email, phone: formData.phone, password: formData.password
            });
            const { token, user } = authRes.data;

            // Auto login locally to use the token for subsequent requests
            login(user, token);

            // 2. Update Profile
            await api.put('/profile', {
                gothram: formData.gothram, vamsam: formData.vamsam, name: formData.name,
                age: formData.age, height: formData.height, education: formData.education,
                job_title: formData.job_title, income_per_month: formData.income_per_month,
                income_per_year: formData.income_per_year, father_name: formData.father_name,
                mother_name: formData.mother_name, family_name: formData.family_name
            });

            // 3. Upload Photo if selected
            if (formData.photo) {
                const photoData = new FormData();
                photoData.append('photo', formData.photo);
                await api.post('/upload/photo', photoData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }

            // 4. Update Horoscope
            await api.put('/horoscope', {
                birth_place: formData.birth_place, birth_date: formData.birth_date,
                birth_time: formData.birth_time, am_pm: formData.am_pm, lagnam: formData.lagnam,
                natchathiram: formData.natchathiram, raasi: formData.raasi, amcham: formData.amcham,
                direction: formData.direction, year: formData.year, month: formData.month, day: formData.day,
                expectations: formData.expectations, expecting_places: formData.expecting_places, avoid_vamsams: formData.avoid_vamsams,
                rasi_chart: formData.rasi_chart, amcham_chart: formData.amcham_chart
            });

            // 5. Add Siblings (if any valid)
            for (const sib of formData.siblings) {
                if (sib.name.trim()) {
                    await api.post('/siblings', sib);
                }
            }

            toast.success('Registration completed! Pending admin approval.');
            navigate('/my-profile');

        } catch (error) {
            toast.error(error.response?.data?.error || 'Registration failed');
            // If registration failed completely, might need to rollback or handle cleanly in prod
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 p-6 md:p-10 mb-10">
            <h2 className="text-3xl font-bold text-center text-primary mb-2">Create Your Profile</h2>
            <p className="text-center text-gray-500 mb-8 tamil-text">பதிவு படிவம்</p>

            {/* Progress Wizard */}
            <div className="flex justify-between items-center mb-10 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
                <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-accent transition-all duration-300 -z-10`} style={{ width: `${((step - 1) / 3) * 100}%` }}></div>

                {[1, 2, 3, 4].map(num => (
                    <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg border-4 transition-colors ${step >= num ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                        {num}
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* STEP 1: Personal Info */}
                {step === 1 && (
                    <div className="animate-fade-in-up space-y-6">
                        <h3 className="text-2xl font-semibold border-b pb-2 mb-4">Step 1: Account & Personal Info</h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div><label className="block mb-1">Email *</label><input type="email" required className="input-field" value={formData.email} onChange={e => updateForm('email', e.target.value)} /></div>
                            <div><label className="block mb-1">Phone *</label><input type="text" required className="input-field" value={formData.phone} onChange={e => updateForm('phone', e.target.value)} /></div>
                            <div><label className="block mb-1">Password *</label><input type="password" required className="input-field" value={formData.password} onChange={e => updateForm('password', e.target.value)} /></div>
                            <div><label className="block mb-1">Full Name (பெயர்) *</label><input type="text" required className="input-field" value={formData.name} onChange={e => updateForm('name', e.target.value)} /></div>

                            <div><label className="block mb-1">Gothram (கோத்திரம்)</label><input type="text" className="input-field" value={formData.gothram} onChange={e => updateForm('gothram', e.target.value)} /></div>
                            <div><label className="block mb-1">Vamsam (வங்குசம்)</label><input type="text" className="input-field" value={formData.vamsam} onChange={e => updateForm('vamsam', e.target.value)} /></div>
                            <div><label className="block mb-1">Age (வயது)</label><input type="number" className="input-field" value={formData.age} onChange={e => updateForm('age', e.target.value)} /></div>
                            <div><label className="block mb-1">Height (உயரம்)</label><input type="text" className="input-field" placeholder="e.g. 5'8&quot;" value={formData.height} onChange={e => updateForm('height', e.target.value)} /></div>

                            <div><label className="block mb-1">Education (படிப்பு)</label><input type="text" className="input-field" value={formData.education} onChange={e => updateForm('education', e.target.value)} /></div>
                            <div><label className="block mb-1">Job/Profession (தொழில்)</label><input type="text" className="input-field" value={formData.job_title} onChange={e => updateForm('job_title', e.target.value)} /></div>
                            <div><label className="block mb-1">Income/Month (மாத வருமானம்)</label><input type="text" className="input-field" value={formData.income_per_month} onChange={e => updateForm('income_per_month', e.target.value)} /></div>
                            <div><label className="block mb-1">Income/Year (வருட வருமானம்)</label><input type="text" className="input-field" value={formData.income_per_year} onChange={e => updateForm('income_per_year', e.target.value)} /></div>

                            <div className="md:col-span-2">
                                <label className="block mb-1">Profile Photo Upload</label>
                                <input type="file" accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark" onChange={(e) => updateForm('photo', e.target.files[0])} />
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 2: Family Details */}
                {step === 2 && (
                    <div className="animate-fade-in-up space-y-6">
                        <h3 className="text-2xl font-semibold border-b pb-2 mb-4">Step 2: Family Details</h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div><label className="block mb-1">Father's Name (தந்தை பெயர்)</label><input type="text" className="input-field" value={formData.father_name} onChange={e => updateForm('father_name', e.target.value)} /></div>
                            <div><label className="block mb-1">Mother's Name (தாயார் பெயர்)</label><input type="text" className="input-field" value={formData.mother_name} onChange={e => updateForm('mother_name', e.target.value)} /></div>
                            <div className="md:col-span-2"><label className="block mb-1">Family Reference Name (குடும்ப குறிப்பு பெயர்)</label><input type="text" className="input-field" value={formData.family_name} onChange={e => updateForm('family_name', e.target.value)} /></div>
                        </div>

                        <div className="mt-8">
                            <div className="flex justify-between border-b pb-2 mb-4">
                                <h4 className="text-xl font-semibold">Siblings (சகோதர/சகோதரிகள்)</h4>
                                <button type="button" onClick={addSibling} className="text-primary font-bold hover:underline">+ Add Sibling</button>
                            </div>

                            {formData.siblings.map((sib, index) => (
                                <div key={index} className="bg-gray-50 p-4 rounded-lg border mb-4 relative">
                                    {index > 0 && <button type="button" onClick={() => removeSibling(index)} className="absolute top-2 right-2 text-red-500 font-bold hover:text-red-700">X</button>}
                                    <div className="grid md:grid-cols-4 gap-4">
                                        <div className="md:col-span-2"><label className="block text-xs mb-1">Name</label><input type="text" className="input-field py-1 text-sm" value={sib.name} onChange={e => handleSiblingChange(index, 'name', e.target.value)} /></div>
                                        <div><label className="block text-xs mb-1">Age</label><input type="number" className="input-field py-1 text-sm" value={sib.age} onChange={e => handleSiblingChange(index, 'age', e.target.value)} /></div>
                                        <div>
                                            <label className="block text-xs mb-1">Gender</label>
                                            <select className="input-field py-1 text-sm" value={sib.gender} onChange={e => handleSiblingChange(index, 'gender', e.target.value)}>
                                                <option value="ஆண்">ஆண் (Male)</option><option value="பெண்">பெண் (Female)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs mb-1">Married?</label>
                                            <select className="input-field py-1 text-sm" value={sib.is_married} onChange={e => handleSiblingChange(index, 'is_married', e.target.value)}>
                                                <option value="இல்லை">இல்லை (No)</option><option value="திருமணம் ஆனவர்">ஆம் (Yes)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* STEP 3: Horoscope */}
                {step === 3 && (
                    <div className="animate-fade-in-up space-y-6">
                        <h3 className="text-2xl font-semibold border-b pb-2 mb-4">Step 3: Horoscope (ஜாதக குறிப்பு)</h3>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div><label className="block mb-1">Birth Place</label><input type="text" className="input-field" value={formData.birth_place} onChange={e => updateForm('birth_place', e.target.value)} /></div>
                            <div><label className="block mb-1">Birth Date</label><input type="date" className="input-field" value={formData.birth_date} onChange={e => updateForm('birth_date', e.target.value)} /></div>
                            <div className="flex gap-2">
                                <div className="flex-grow"><label className="block mb-1">Birth Time</label><input type="time" className="input-field" value={formData.birth_time} onChange={e => updateForm('birth_time', e.target.value)} /></div>
                                <div className="w-24"><label className="block mb-1">AM/PM</label><select className="input-field px-1" value={formData.am_pm} onChange={e => updateForm('am_pm', e.target.value)}><option>AM</option><option>PM</option></select></div>
                            </div>

                            <div>
                                <label className="block mb-1">Raasi (இராசி)</label>
                                <select className="input-field tamil-text" value={formData.raasi} onChange={e => updateForm('raasi', e.target.value)}>
                                    <option value="">-- Select --</option>
                                    {['மேஷம்', 'ரிஷபம்', 'மிதுனம்', 'கடகம்', 'சிம்மம்', 'கன்னி', 'துலாம்', 'விருச்சிகம்', 'தனுசு', 'மகரம்', 'கும்பம்', 'மீனம்'].map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                            <div><label className="block mb-1">Natchathiram</label><input type="text" className="input-field" value={formData.natchathiram} onChange={e => updateForm('natchathiram', e.target.value)} /></div>
                            <div><label className="block mb-1">Lagnam (லக்கினம்)</label><input type="text" className="input-field" value={formData.lagnam} onChange={e => updateForm('lagnam', e.target.value)} /></div>

                            <div><label className="block mb-1">Direction (திசை இருப்பு)</label><input type="text" className="input-field" value={formData.direction} onChange={e => updateForm('direction', e.target.value)} /></div>
                            <div className="col-span-2 flex gap-4">
                                <div><label className="block mb-1">YYYY</label><input type="number" placeholder="Year" className="input-field w-20" value={formData.year} onChange={e => updateForm('year', e.target.value)} /></div>
                                <div><label className="block mb-1">MM</label><input type="number" placeholder="Months" className="input-field w-20" value={formData.month} onChange={e => updateForm('month', e.target.value)} /></div>
                                <div><label className="block mb-1">DD</label><input type="number" placeholder="Days" className="input-field w-20" value={formData.day} onChange={e => updateForm('day', e.target.value)} /></div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 mt-8">
                            <div className="text-center">
                                <h4 className="font-semibold mb-4">Rasi Chart</h4>
                                {renderHoroscopeGrid('rasi')}
                            </div>
                            <div className="text-center">
                                <h4 className="font-semibold mb-4">Amcham Chart</h4>
                                {renderHoroscopeGrid('amcham')}
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 4: Expectations */}
                {step === 4 && (
                    <div className="animate-fade-in-up space-y-6">
                        <h3 className="text-2xl font-semibold border-b pb-2 mb-4">Step 4: Expectations</h3>

                        <div><label className="block mb-1 font-semibold">General Expectations (எதிர்பார்ப்புகள்)</label><textarea rows="4" className="input-field" value={formData.expectations} onChange={e => updateForm('expectations', e.target.value)} placeholder="Describe what you are looking for in a partner..."></textarea></div>
                        <div><label className="block mb-1 font-semibold">Expecting Places (எதிர்பார்க்கும் ஊர்கள்)</label><input type="text" className="input-field" value={formData.expecting_places} onChange={e => updateForm('expecting_places', e.target.value)} placeholder="e.g. Chennai, Coimbatore..." /></div>
                        <div><label className="block mb-1 font-semibold">Avoid Vamsams (தவிர்க்க வேண்டிய வங்குசங்கள்)</label><input type="text" className="input-field" value={formData.avoid_vamsams} onChange={e => updateForm('avoid_vamsams', e.target.value)} placeholder="Leave blank if none" /></div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-8 border-t">
                    {step > 1 ? (
                        <button type="button" onClick={prevStep} className="btn-outline">Back</button>
                    ) : <div></div>}

                    {step < 4 ? (
                        <button type="button" onClick={nextStep} className="btn-primary px-8">Next Step</button>
                    ) : (
                        <button type="submit" disabled={loading} className="btn-accent px-10 text-lg">
                            {loading ? 'Submitting...' : 'Complete Registration'}
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
