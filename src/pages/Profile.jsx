import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [editedProfile, setEditedProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  // useEffect to fetch profile data on component load.
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No token found. Please log in.');
        setIsLoading(false);
        return;
      }

      try {
        const response = await axios.get('http://localhost:5000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(response.data);
        setEditedProfile(response.data);
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError(err.response?.data?.message || 'Could not fetch profile data.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Handlers for form state.
  const handleInputChange = (e) => setEditedProfile(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'image') setImageFile(files[0]);
    if (name === 'resume') setResumeFile(files[0]);
  };

  const handleSave = async () => {
    const token = localStorage.getItem('token');
    if (!token) return setError('Not authenticated.');

    try {
      setIsLoading(true);
      const formData = new FormData();
      Object.keys(editedProfile).forEach(key => formData.append(key, editedProfile[key]));
      if (imageFile) formData.append('image', imageFile);
      if (resumeFile) formData.append('resume', resumeFile);

      const response = await axios.put('http://localhost:5000/api/auth/profile', formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
      });

      setProfile(response.data);
      setEditedProfile(response.data);
      setIsEditing(false);
      setImageFile(null);
      setResumeFile(null);
    } catch (err) {
      console.error('Error updating profile:', err);
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
    setImageFile(null);
    setResumeFile(null);
    setError('');
  };

  // Helper function to render a list item, either as a display or an editable input.
  const renderProfileItem = (label, name, type, value, isEditing) => (
    <div className="flex flex-col space-y-1">
      <span className="font-semibold text-gray-700">{label}:</span>
      {isEditing ? (
        <input
          type={type}
          name={name}
          value={value}
          onChange={handleInputChange}
          className="bg-gray-50 p-2 rounded-lg border border-gray-300 transition-colors duration-200 focus:border-blue-500 outline-none"
        />
      ) : (
        <span className="text-gray-600">{value}</span>
      )}
    </div>
  );

  const profilePictureUrl = imageFile ? URL.createObjectURL(imageFile) : profile?.pictureUrl;

  // Early returns for loading and error states.
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-700">
        <svg className="animate-spin h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span className="ml-4">Loading profile...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
        <div className="bg-white p-8 rounded-xl shadow-xl max-w-lg w-full text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center font-sans">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full overflow-hidden flex flex-col md:flex-row">
        {/* Sidebar for Profile Picture */}
        <div className="bg-gray-800 text-white p-8 md:p-12 flex flex-col items-center justify-center md:w-1/3">
          <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-gray-400 mb-6">
            <img
              src={profilePictureUrl || `https://placehold.co/200x200/e2e8f0/64748b?text=${profile.name.charAt(0)}`}
              alt={`${profile.name}'s profile`}
              className="object-cover w-full h-full"
            />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-center">{profile.name}</h1>
          <p className="text-sm text-gray-400 mb-6 text-center">{profile.email}</p>
          {isEditing && (
            <div className="w-full">
              <label htmlFor="image-upload" className="block text-center text-blue-300 hover:text-blue-200 transition duration-200 cursor-pointer text-sm">
                Change Picture
              </label>
              <input id="image-upload" type="file" name="image" accept="image/*" onChange={handleFileChange} className="hidden" />
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className="p-8 md:p-12 flex-1 flex flex-col justify-between">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Profile Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {renderProfileItem('Age', 'age', 'number', editedProfile.age, isEditing)}
              {renderProfileItem('Gender', 'gender', 'text', editedProfile.gender, isEditing)}
              {renderProfileItem('Phone', 'phone', 'text', editedProfile.phone, isEditing)}
              {renderProfileItem('Experience', 'experience', 'number', editedProfile.experience, isEditing)}
            </div>
            
            {/* Resume Section */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Resume</h3>
              {isEditing ? (
                <div className="w-full">
                  <input
                    type="file"
                    name="resume"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>
              ) : (
                profile?.resumeUrl ? (
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
                    View Resume
                  </a>
                ) : (
                  <div className="text-center text-gray-500 py-4 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                    No resume uploaded.
                  </div>
                )
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-auto flex justify-end space-x-3">
            {isEditing ? (
              <>
                <button onClick={handleCancel} className="flex items-center px-6 py-3 text-red-600 bg-red-100 font-medium rounded-lg hover:bg-red-200 transition duration-300">
                  Cancel
                </button>
                <button onClick={handleSave} className="flex items-center px-6 py-3 text-white bg-blue-600 font-medium rounded-lg hover:bg-blue-700 transition duration-300">
                  Save Changes
                </button>
              </>
            ) : (
              <button onClick={() => setIsEditing(true)} className="flex items-center px-6 py-3 text-white bg-blue-600 font-medium rounded-lg hover:bg-blue-700 transition duration-300">
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
