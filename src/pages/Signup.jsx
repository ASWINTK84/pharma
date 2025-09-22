import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    // Combine all form data into a single state object
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        age: '',
        phone: '',
        gender: '',
        experience: '',
    });

    const [files, setFiles] = useState({
        image: null,
        resume: null
    });
    
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Unified handler for all text and number inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Unified handler for file inputs
    const handleFileChange = (e) => {
        const { name, files } = e.target;
        setFiles(prev => ({ ...prev, [name]: files[0] }));
    };

    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ text: '', type: '' });

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => data.append(key, value));
            
            if (files.image) {
                data.append('image', files.image);
            }
            if (files.resume) {
                data.append('resume', files.resume);
            }

            const response = await fetch('http://localhost:5000/api/auth/signup', {
                method: 'POST',
                body: data,
            });

            const result = await response.json();

            if (response.ok) {
                setMessage({ text: 'Account created successfully! Please check your email to activate.', type: 'success' });
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setMessage({ text: result.message, type: 'error' });
            }
        } catch (error) {
            console.error('Signup error:', error);
            setMessage({ text: 'An unexpected error occurred. Please try again.', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Sign Up</h2>
                <p className="text-center text-gray-500 mb-8">Create your new account with all the necessary details.</p>

                {message.text && (
                    <div className={`p-3 mb-4 rounded-md text-center ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSignupSubmit} className="space-y-4">
                    <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" required />
                    <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" required />
                    <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" required />
                    <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" required />
                    <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" required />
                    
                    <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" required>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <input type="number" name="experience" placeholder="Years of Experience" value={formData.experience} onChange={handleInputChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Profile Picture</label>
                        <input type="file" name="image" onChange={handleFileChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Resume (PDF)</label>
                        <input type="file" name="resume" accept=".pdf" onChange={handleFileChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                    </div>

                    <button type="submit" className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-600 text-sm">
                    Already have an account?{' '}
                    <a href="/login" className="text-blue-600 font-medium hover:underline">Log In</a>
                </p>
            </div>
        </div>
    );
};

export default Signup;
