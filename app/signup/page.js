"use client";
import { useState } from 'react';
import { useAuth } from '../context/authContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignUp() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    if (!email.trim()) tempErrors.email = "Email is required.";
    if (!password.trim()) tempErrors.password = "Password is required.";
    if (!confirmPassword.trim()) tempErrors.confirmPassword = "Confirm Password is required.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSignUp = async (e) => {
    if (!validateForm()) {
      return;
    }
    if(password == confirmPassword){
      e.preventDefault();
      setMessage('');
      setError('');
      const { error } = await signUp(email, password);
      if (error) {
        setError(error.message);
        console.log('Error signing up:', error.message);
      } else {
        setMessage('Sign up successful! Please verify your email.');
        // router.push('/login');
      }
    }else{
      setError("Pasword Does not match");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-5">Sign Up</h1>
      {message && <p className="mb-4 text-green-500">{message}</p>}
      {error && <p className="mb-4 text-red-500">{error}</p>}
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        {errors.email && <p className="text-red-500 mb-4 text-sm">{errors.email}</p>}
        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        {errors.password && <p className="text-red-500 mb-4 text-sm">{errors.password}</p>}
        <input
          type="password"
          required
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        {errors.confirmPassword && <p className="text-red-500 mb-4 text-sm">{errors.confirmPassword}</p>}
        <button
          className="w-full bg-green-500 text-white p-2 rounded"
          onClick={handleSignUp}
        >
          Sign Up
        </button>
        <Link href="/login">
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 mt-4 rounded"
        >
          Login
        </button>
        </Link>
    </div>
  );
}
