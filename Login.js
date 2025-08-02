import React, { useState } from 'react';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';

const Login = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirm, setConfirm] = useState(null);

  const handleSendOTP = async () => {
    const recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha', {
      size: 'invisible'
    });

    try {
      const confirmation = await firebase.auth().signInWithPhoneNumber(phone, recaptchaVerifier);
      setConfirm(confirmation);
      alert('OTP sent successfully.');
    } catch (error) {
      console.error('Error sending OTP:', error);
    }
  };

  const handleVerifyOTP = async () => {
    try {
      await confirm.confirm(otp);
      alert('Phone verified and logged in.');
    } catch (error) {
      console.error('Invalid OTP:', error);
    }
  };

  return (
    <div className="login-container">
      <h2>Login with Phone</h2>
      <input
        type="text"
        placeholder="+91XXXXXXXXXX"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button onClick={handleSendOTP}>Send OTP</button>
      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={handleVerifyOTP}>Verify OTP</button>
      <div id="recaptcha"></div>
    </div>
  );
};

export default Login;
