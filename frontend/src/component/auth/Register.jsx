import React, { useState,useContext } from 'react'
import {useNavigate} from "react-router-dom"
import {toast} from "react-toastify"
import axios from "axios"
import {backendUrl} from "../../App"
import { AuthContext } from '../context/AuthContext'
const Register = () => {
    const {login} = useContext(AuthContext);


    const [fullName,setFullName] = useState("");
    const[email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        if(!fullName ||!email ||!password ||!confirmPassword){
            toast.error("All fields are required!");
            return false;
        }
        if(!/\S+@\S+\.\S+/.test(email)){
            toast.error("Invalid email format!");
            return false
        }
        if(password.length <6 ){
            toast.error("Password must be at least 6 characters!")
            return false;
        }
        if(password !== confirmPassword) {
            toast.error("Password do not match!");
            return false
        }
        return true;
    }
    const handleRegister = async(e) => {
        e.preventDefault();
        if(!validateForm()) return;
        setLoading(true);

        try {
            const res = await axios.post(`${backendUrl}/api/auth/register`, {
                fullName,
                email,
                password

            })
            toast.success("🎉 Registration successful!");
            login(res.data.user, res.data.token);
            setTimeout(() => {
                navigate("/login");
              }, 1500);
            }catch (error) {
              console.log(error.response)
              
              toast.error(error.response?.data?.message || "Registration failed.");
            } finally {
              setLoading(false);
            }
          };
    return (
        <div className="flex h-screen">
            <div className="w-1/2 bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center">
                <img src="/register.png" alt="register" className="w-full max-w-100px" />
            </div>
            <div className="w-1/2 px-20 py-14">
                <div className="flex items-center justify-end gap-2 mb-10">
                    <img
                        src="/logo.png"
                        className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg"
                    />
                    <div className="font-bold text-xl text-blue-700">
                        Crypto Planet
                    </div>
                </div>
                <h2 className="text-3xl font-semibold mb-8 text-center">Create an account</h2>
                <form className="flex flex-col gap-5" onSubmit={handleRegister}>
                    <input
                        type="text"
                        placeholder="Full Name "
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="border rounded-lg px-4 py-3 text-lg"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border rounded-lg px-4 py-3 text-lg"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border rounded-lg px-4 py-3 text-lg"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="border rounded-lg px-4 py-3 text-lg"
                        required
                    />
                    <label className="text-sm text-gray-600 leading-tight flex gap-2">
                        <input type="checkbox" />
                        <span>
                            By Register I agree that I'm 18 years of age or older, at the{" "}
                            <a href="#" className="text-blue-600">User Agreements</a>,{" "}
                            <a href="#" className="text-blue-600">Privacy Policy</a>,{" "}
                            <a href="#" className="text-blue-600">Cookie Policy</a>.
                        </span>
                    </label>
                    <button 
                    type='submit'
                    disabled={loading}
                    className={`bg-blue-600 text-white py-3 rounded-lg text-lg mt-2${
                        loading ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                    >
                      {loading ? "Registering..." : "Register"}
                    </button>
                </form>
                <div className="mt-6 text-gray-700 text-center">
                    Already have an account?{" "}
                    <a href="#" className="text-blue-600 font-medium">Sign in</a>
                </div>

            </div>
        </div>
    )
}

export default Register
