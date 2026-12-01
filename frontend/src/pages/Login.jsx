import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import api from '../api/axiosInstance';
import toast from 'react-hot-toast';

export default function Login() {
    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuthStore();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post('/auth/login', {
                email: loginId,
                password
            });

            const { token, user } = response.data;
            login(user, token);

            toast.success('Successfully logged in!');

            if (user.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate(user.is_approved ? '/search' : '/my-profile');
            }
        } catch (error) {
            toast.error(error.response?.data?.error || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-md border border-gray-100">
            <h2 className="text-3xl font-bold text-center text-primary mb-2">Welcome Back</h2>
            <p className="text-center text-gray-500 mb-8 tamil-text">மீண்டும் வருக</p>

            <form onSubmit={handleLogin} className="space-y-5">
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email or Phone NO <span className="text-sm font-normal text-gray-500">(மின்னஞ்சல் / தொலைபேசி)</span></label>
                    <input
                        type="text"
                        className="input-field"
                        value={loginId}
                        onChange={(e) => setLoginId(e.target.value)}
                        required
                        placeholder="Enter Email or Phone"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Password <span className="text-sm font-normal text-gray-500">(கடவுச்சொல்)</span></label>
                    <input
                        type="password"
                        className="input-field"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Enter Password"
                    />
                </div>

                <button
                    type="submit"
                    className="btn-primary w-full py-3 mt-4"
                    disabled={loading}
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>

            <div className="mt-6 text-center text-gray-600">
                Don't have an account? <Link to="/register" className="text-accent underline font-semibold">Register Free</Link>
            </div>
        </div>
    );
}
