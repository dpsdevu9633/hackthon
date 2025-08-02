import React, { useState } from 'react';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';

const WasteLog = () => {
  const [waste, setWaste] = useState({
    type: '',
    quantity: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWaste(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const user = firebase.auth().currentUser;
    if (user) {
      const data = {
        ...waste,
        userId: user.uid,
        timestamp: new Date()
      };
      try {
        await firebase.firestore().collection('wasteLogs').add(data);
        alert('Waste log submitted.');
      } catch (error) {
        console.error('Error logging waste:', error);
      }
    }
  };

  return (
    <div className="waste-log-container">
      <h2>Log Your Waste</h2>
      <select name="type" value={waste.type} onChange={handleChange}>
        <option value="">Select Waste Type</option>
        <option value="plastic">Plastic</option>
        <option value="chemical">Chemical</option>
        <option value="factory">Factory</option>
        <option value="degradable">Degradable</option>
        <option value="non-degradable">Non-Degradable</option>
      </select>
      <input
        name="quantity"
        type="number"
        placeholder="Enter quantity (kg)"
        value={waste.quantity}
        onChange={handleChange}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default WasteLog;
