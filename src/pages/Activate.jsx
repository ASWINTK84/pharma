import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const Activate = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const activateAccount = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/auth/activate/${token}`);
                const data = await response.json();

                if (response.ok) {
                    setMessage({ text: data.message, type: 'success' });
                    setTimeout(() => {
                        navigate('/login');
                    }, 1000);
                } else {
                    setMessage({ text: data.message, type: 'error' });
                }
            } catch (error) {
                console.error('Activation error:', error);
                setMessage({ text: 'Network error. Please ensure your backend server is running and accessible.', type: 'error' });
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            activateAccount();
        } else {
            setMessage({ text: 'Invalid activation link.', type: 'error' });
            setLoading(false);
        }
    }, [token]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Account Activation</h2>
                <div className="text-center">
                    {loading && (
                        <p className="text-gray-500">Activating your account...</p>
                    )}
                    {message.text && (
                        <div className={`p-3 mb-4 rounded-md text-center ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {message.text}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
