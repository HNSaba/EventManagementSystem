import React, { useState } from 'react';
import { FaLock, FaPhoneAlt } from "react-icons/fa";
import { MdOutlineDriveFileRenameOutline, MdEmail } from "react-icons/md";
import Loginimg1 from "../assets/Loginimg1.jpeg";
import { Link, useNavigate } from "react-router-dom";

const Signin = () => {
  const navigate = useNavigate();

  const [otpShown, setOtpShown] = useState(false);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [otpInput, setOtpInput] = useState(Array(5).fill(''));
  const [generatedOtp, setGeneratedOtp] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
  });

  const handleVerify = (e) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');

    if (digitsOnly.length === 10) {
      setError('');
      setOtpShown(true);

      const otp = Math.floor(10000 + Math.random() * 90000).toString();
      setGeneratedOtp(otp);

      alert(`OTP is ${otp}`);
    } else {
      setError('Phone number must be exactly 10 digits');
      setOtpShown(false);
    }
  };

  const handleOtpChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otpInput];
      newOtp[index] = value;
      setOtpInput(newOtp);
    }
  };

  const handleSignUp = (e) => {
    e.preventDefault();

    if (!otpShown) {
      alert('Please verify phone number');
      return;
    }

    const enteredOtp = otpInput.join('');

    if (enteredOtp !== generatedOtp) {
      alert('Invalid OTP ❌');
      return;
    }

    const userData = {
      ...formData,
      phone,
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert("Sign up successful ✅");

    // Go to Login page
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white shadow-lg rounded-lg overflow-hidden">
        
        {/* LEFT */}
        <div className="w-full md:w-1/2 p-8 space-y-4">
          <h1 className="text-3xl font-bold text-center">Get Started Now</h1>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Full name"
              className="w-full border rounded px-4 py-2"
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Username"
              className="w-full border rounded px-4 py-2"
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded px-4 py-2"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded px-4 py-2"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />

            {/* Phone */}
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Phone Number"
                className="flex-1 border rounded px-4 py-2"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <button
                type="button"
                className="bg-blue-500 text-white px-4 py-2 rounded"
                onClick={handleVerify}
              >
                Verify
              </button>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {otpShown && (
              <div className="flex space-x-2">
                {otpInput.map((digit, idx) => (
                  <input
                    key={idx}
                    maxLength={1}
                    className="w-10 h-10 text-center border rounded"
                    value={digit}
                    onChange={(e) =>
                      handleOtpChange(e.target.value, idx)
                    }
                  />
                ))}
              </div>
            )}

            <button
              className="w-full bg-green-800 text-white py-2 rounded"
              onClick={handleSignUp}
            >
              Sign Up
            </button>

            <p className="text-center text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-500 hover:underline">
                Login
              </Link>
            </p>
          </form>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-1/2 p-4">
          <img src={Loginimg1} alt="signin" className="rounded-2xl h-full w-full" />
        </div>
      </div>
    </div>
  );
};

export default Signin;