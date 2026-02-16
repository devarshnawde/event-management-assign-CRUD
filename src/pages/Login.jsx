import { useState } from "react";
import axiosInstance from "../config/api";
import { Navigate, useNavigate } from "react-router-dom";

const Login = () => {
 // State hooks to manage input values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    
    console.log('Login attempt with:', { email, password });

   axiosInstance.post('/user/login', { email, password }).then((response) => {
        console.log('API Response:', response.data);
        if(response?.data?.user){
          localStorage.setItem('user', JSON.stringify(response.data.user));
        } 
        if(response?.data?.token){
          localStorage.setItem('token', response.data.token);
        }
        // setTimeout(() => {
          navigate('/events');
        // }, 3000);

        return response.data;

       
    }).catch((error) => {
      console.error('Login error:', error);
      return {};
    });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
        <div className="form-group mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)} // Update state on change
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // Update state on change
            required
          />
        </div>
        <button type="submit" className="w-full mt-4 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">Log In</button>
      </form>
    </div>
  );
}

export default Login;