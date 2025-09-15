import { useState, useRef } from 'react';
import { useAuth } from '../context/useAuth';
import { userAPI } from '../utils/api';

const Settings = () => {
  const { user, updateUserProfile } = useAuth();
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(user?.profileImageUrl || 'https://via.placeholder.com/150');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef();

  // User details from context
  const name = user?.name;
  const email = user?.email;
  const role = user?.role;

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);
    setPreview(file ? URL.createObjectURL(file) : preview);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profileImage) {
      setError('Please select an image to upload.');
      return;
    }
    setLoading(true);
    setSuccess('');
    setError('');
    try {
      const profileData = { profileImage };
      const res = await userAPI.updateProfile(profileData);
      if (res.data && res.data.profileImageUrl) {
        updateUserProfile({ profileImageUrl: res.data.profileImageUrl });
        setPreview(res.data.profileImageUrl);
      }
      setSuccess('Profile image updated successfully!');
    } catch {
      setError('Failed to update profile image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row p-8 w-full max-w-2xl" onSubmit={handleSubmit}>
        <div className="flex flex-col justify-center items-center md:w-1/2 mb-6 md:mb-0">
          <img
            src={preview}
            alt="Profile"
            className="w-48 h-48 rounded-full object-cover border-4 border-blue-300 cursor-pointer"
            onClick={handleImageClick}
            title="Click to change image"
          />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleImageChange}
          />
          <button type="submit" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded font-semibold" disabled={loading}>
            {loading ? 'Saving...' : 'Save Image'}
          </button>
          {success && <p className="text-green-600 font-medium mt-2">{success}</p>}
          {error && <p className="text-red-600 font-medium mt-2">{error}</p>}
        </div>
        <div className="md:w-1/2 flex flex-col justify-center pl-0 md:pl-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">User Details</h2>
          <div className="space-y-2 text-lg">
            <div><span className="font-semibold">Name:</span> {name}</div>
            <div><span className="font-semibold">Email:</span> {email}</div>
            <div><span className="font-semibold">Role:</span> {role}</div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;
