import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:5000/api/auth';

export default function AdminDashboard() {
  const [appState, setAppState] = useState({
    users: [],
    modal: { message: '', type: 'info', targetId: null },
    editing: null,
    selectedUser: null,
    loading: true,
  });

  const navigate = useNavigate();

  const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` } };

  const updateState = (key, value) => setAppState(prev => ({ ...prev, [key]: value }));

  const Input = ({ label, ...props }) => (
    <label className="block text-gray-400">
      {label}
      <input {...props} className="w-full mt-1 p-2 rounded bg-gray-700 text-gray-100 border border-gray-600" />
    </label>
  );

  const Modal = () => appState.modal.message && (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg shadow-xl max-w-sm w-full">
        <p className="text-lg text-gray-200 mb-4">{appState.modal.message}</p>
        <div className="flex justify-end gap-3">
          {appState.modal.type === 'confirm' && (
            <button onClick={() => updateState('modal', { message: '' })} className="px-4 py-2 bg-gray-600 rounded-lg">
              Cancel
            </button>
          )}
          <button
            onClick={() => { appState.modal.type === 'confirm' ? deleteUser(appState.modal.targetId) : updateState('modal', { message: '' }); }}
            className={`px-4 py-2 rounded-lg font-bold text-white ${appState.modal.type === 'confirm' ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'}`}
          >
            {appState.modal.type === 'confirm' ? 'Confirm' : 'OK'}
          </button>
        </div>
      </div>
    </div>
  );

  const EditUserModal = () => {
    const [form, setForm] = useState(appState.editing);
    const [image, setImage] = useState(null);
    const [resume, setResume] = useState(null);
    const [preview, setPreview] = useState(form.pictureUrl || 'https://placehold.co/150x150/555555/dddddd?text=No+Image');

    const handleChange = e => {
      const { name, type, checked, value } = e.target;
      setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    };

    const handleFile = (e, setFile, setPreviewCb) => {
      const file = e.target.files[0];
      setFile(file);
      if (setPreviewCb && file) setPreviewCb(URL.createObjectURL(file));
    };

    const handleSubmit = async e => {
      e.preventDefault();
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (image) data.append('image', image);
      if (resume) data.append('resume', resume);

      try {
        const { data: updatedUser } = await axios.put(`${API_BASE_URL}/admin/users/${form._id}`, data, auth);
        updateState('users', appState.users.map(u => (u._id === form._id ? updatedUser : u)));
        updateState('modal', { message: 'User updated!', type: 'info' });
        updateState('editing', null);
        updateState('selectedUser', updatedUser);
      } catch (error) {
        updateState('modal', { message: error.response?.data?.message || 'Update failed', type: 'info' });
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
        <div className="bg-gray-800 p-8 rounded-xl w-full max-w-2xl">
          <h2 className="text-2xl text-gray-200 mb-6">Edit User</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col items-center">
              <img src={preview} className="w-32 h-32 rounded-full object-cover border-4 mb-4" />
              <Input label="Change Image" type="file" onChange={e => handleFile(e, setImage, setPreview)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Name" name="name" value={form.name} onChange={handleChange} required />
              <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
              <Input label="Age" type="number" name="age" value={form.age} onChange={handleChange} />
              <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
              <Input label="Gender" name="gender" value={form.gender} onChange={handleChange} />
              <Input label="Experience" name="experience" value={form.experience} onChange={handleChange} />
              <Input label="Resume" type="file" onChange={e => handleFile(e, setResume)} />
              <label className="flex items-center space-x-2 text-gray-400 col-span-2">
                <input type="checkbox" name="isActivated" checked={form.isActivated} onChange={handleChange} />
                <span>Is Activated</span>
              </label>
            </div>
            <div className="flex justify-end gap-4">
              <button type="button" onClick={() => updateState('editing', null)} className="px-4 py-2 bg-gray-600 rounded-lg">
                Back
              </button>
              <button type="submit" className="px-4 py-2 bg-blue-600 rounded-lg font-bold">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const UserDetailPanel = () => appState.selectedUser && (
    <div className="fixed inset-y-0 right-0 w-80 bg-gray-800 text-gray-200 p-6 shadow-2xl z-40 transform translate-x-0 transition-transform duration-300 ease-in-out">
      <button onClick={() => updateState('selectedUser', null)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      <div className="flex flex-col items-center pt-8">
        <img src={appState.selectedUser.pictureUrl || 'https://placehold.co/150x150/555555/dddddd?text=No+Image'} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-blue-500" />
        <h3 className="mt-4 text-xl font-bold">{appState.selectedUser.name}</h3>
        <p className="text-gray-400">{appState.selectedUser.email}</p>
      </div>
      <div className="mt-6 space-y-4 text-sm">
        <p><strong>Age:</strong> {appState.selectedUser.age}</p>
        <p><strong>Gender:</strong> {appState.selectedUser.gender}</p>
        <p><strong>Phone:</strong> {appState.selectedUser.phone}</p>
        <p><strong>Experience:</strong> {appState.selectedUser.experience} years</p>
        <p>
          <strong>Status:</strong>
          <span className={`ml-2 px-2 py-1 text-xs rounded-full ${appState.selectedUser.isActivated ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {appState.selectedUser.isActivated ? 'Active' : 'Inactive'}
          </span>
        </p>
        {appState.selectedUser.resumeUrl && (
          <p>
            <strong>Resume:</strong>
            <a href={appState.selectedUser.resumeUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-blue-400 hover:underline">View Resume</a>
          </p>
        )}
      </div>
      <div className="mt-8">
        <button onClick={() => updateState('editing', appState.selectedUser)} className="w-full py-2 bg-blue-600 rounded-lg font-bold">
          Edit User
        </button>
      </div>
    </div>
  );

  const fetchUsers = async () => {
    try {
      updateState('loading', true);
      const { data } = await axios.get(`${API_BASE_URL}/admin/users`, auth);
      updateState('users', data);
    } catch (e) {
      updateState('modal', { message: e.response?.data?.message || 'Fetch failed', type: 'info' });
    } finally {
      updateState('loading', false);
    }
  };

  useEffect(() => {
    if (localStorage.getItem('adminToken')) {
      fetchUsers();
    } else {
      updateState('loading', false);
    }
  }, []);

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/admin/users/${id}`, auth);
      updateState('users', appState.users.filter(u => u._id !== id));
      updateState('modal', { message: 'User deleted!', type: 'info' });
      updateState('selectedUser', null);
    } catch (error) {
      updateState('modal', { message: error.response?.data?.message || 'Delete failed', type: 'info' });
    }
  };

  const toggleActivation = async (id) => {
    try {
      const { data } = await axios.put(`${API_BASE_URL}/admin/users/toggle-activation/${id}`, {}, auth);
      updateState('users', appState.users.map(u => (u._id === id ? data.user : u)));
      if (appState.selectedUser && appState.selectedUser._id === id) {
        updateState('selectedUser', data.user);
      }
    } catch (error) {
      updateState('modal', { message: error.response?.data?.message || 'Status update failed', type: 'info' });
    }
  };

  if (appState.loading) {
    return <div className="flex justify-center items-center h-screen text-gray-200">Loading...</div>;
  }

  return (
    <div className={`flex flex-col min-h-screen bg-gray-900 p-4 text-gray-100 transition-all duration-300 ease-in-out ${appState.selectedUser ? 'pr-80' : ''}`}>
      <Modal />
      {appState.editing && <EditUserModal />}
      <div className="flex-1 flex justify-center w-full">
        <div className="bg-gray-800 p-8 rounded-xl w-full max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-red-500 mb-6">Admin Dashboard</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead>
                <tr className="text-gray-400 text-xs uppercase">
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {appState.users.map(u => (
                  <tr key={u._id} onClick={() => updateState('selectedUser', u)} className="cursor-pointer hover:bg-gray-700 transition-colors duration-200">
                    <td className="px-4 py-2">{u.name}</td>
                    <td className="px-4 py-2">{u.email}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${u.isActivated ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {u.isActivated ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-2 flex gap-2">
                      <button onClick={e => { e.stopPropagation(); toggleActivation(u._id); }} className={`px-2 py-1 text-xs rounded-full ${u.isActivated ? 'bg-red-500' : 'bg-green-500'} text-white`}>
                        {u.isActivated ? 'Deactivate' : 'Activate'}
                      </button>
                      <button onClick={e => { e.stopPropagation(); updateState('editing', u); }} className="px-2 py-1 text-xs rounded-full bg-blue-600">
                        Edit
                      </button>
                      <button onClick={e => { e.stopPropagation(); updateState('modal', { message: 'Delete this user?', type: 'confirm', targetId: u._id }); }} className="px-2 py-1 text-xs rounded-full bg-gray-600">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={() => { localStorage.removeItem('adminToken'); navigate('/'); }}
            className="mt-6 w-full py-2 bg-red-600 rounded-lg">
            Logout
          </button>
        </div>
      </div>
      <UserDetailPanel />
    </div>
  );
}
