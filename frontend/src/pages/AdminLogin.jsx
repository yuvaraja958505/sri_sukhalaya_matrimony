import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuthStore();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, user } = response.data;

            if (user.role !== 'admin') {
                toast.error('Access Denied: Not an admin account');
                return;
            }

            login(user, token);
            toast.success('Admin login successful');
            navigate('/admin/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.error || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 bg-gray-900 text-white p-8 rounded-lg shadow-2xl border border-gray-700">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-accent mb-2">Admin Portal</h2>
                <p className="text-gray-400">Secure Access Only</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
                <div>
                    <label className="block text-gray-300 font-semibold mb-2">Email</label>
                    <input
                        type="email"
                        className="w-full border border-gray-600 bg-gray-800 rounded px-3 py-2 outline-none focus:border-accent text-white"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-300 font-semibold mb-2">Password</label>
                    <input
                        type="password"
                        className="w-full border border-gray-600 bg-gray-800 rounded px-3 py-2 outline-none focus:border-accent text-white"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 mt-4 rounded transition-colors"
                    disabled={loading}
                >
                    {loading ? 'Authenticating...' : 'Secure Login'}
                </button>
            </form>
        </div>
    );
}
