import React, { useState } from 'react';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    address: '',
    location: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const user = firebase.auth().currentUser;
    if (user) {
      try {
        await firebase.firestore().collection('users').doc(user.uid).set(profile);
        alert('Profile saved successfully.');
      } catch (error) {
        console.error('Error saving profile:', error);
        alert('Failed to save profile. Please try again.');
      }
    }
  };

  return (
    <div className="profile-container">
      <h2>User Profile Setup</h2>
      <div className="form-group">
        <label>Full Name</label>
        <input name="name" value={profile.name} onChange={handleChange} placeholder="Enter your full name" />
      </div>
      <div className="form-group">
        <label>Phone Number</label>
        <input name="phone" value={profile.phone} onChange={handleChange} placeholder="Enter your phone number" />
      </div>
      <div className="form-group">
        <label>Address</label>
        <input name="address" value={profile.address} onChange={handleChange} placeholder="Enter your address" />
      </div>
      <div className="form-group">
        <label>Location (City / Area)</label>
        <input name="location" value={profile.location} onChange={handleChange} placeholder="Enter your city or area" />
      </div>
      <button onClick={handleSave} className="btn-save">Save Profile</button>
    </div>
  );
};

export default Profile;
