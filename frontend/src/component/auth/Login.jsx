import React, { useContext, useState } from 'react'
import { useNavigate,Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'
import { backendUrl } from '../../App'
import { toast } from 'react-toastify'

const Login = () => {
    const navigate = useNavigate()
    const { login } = useContext(AuthContext)


    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [rememberMe, setRememberMe] = useState("")

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${backendUrl}/api/auth/login`, {
                email, password
            })
            const { user, token } = res.data
            login(user, token);

            if (rememberMe) localStorage.setItem("rememberUser", email)
            else localStorage.removeItem("rememberUser");
            toast.success("🎉 Login Successful!");
            setTimeout(() => {
                navigate("/");
            }, 1500);

        } catch (error) {
            const msg = error.response?.data?.message || "Login failed!";
            toast.error(msg);

        }
    }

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
                <h2 className="text-3xl font-semibold mb-8 text-center">Sign In</h2>
                <form className="flex flex-col gap-5" onSubmit={handleLogin}>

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
                    <div className="flex justify-between items-center text-sm">
                        <label className="flex items-center space-x-1">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="accent-orange-500"
                            />
                            <span>Remember me</span>
                        </label>

                        <a href="/forgot-password" className="text-blue-500 hover:underline">
                            Forgot password?
                        </a>
                    </div>
                
                    <button
                        type='submit'
                        className="bg-blue-600 text-white py-3 rounded-lg text-lg mt-2">
                            Login
                    </button>
                </form>

                <div className="mt-6 text-gray-700 text-center"> 
                If you don't have an account you can {" "} 
                <Link to='/register' className="text-blue-600">Register Here!</Link>
                 </div>

            </div>
        </div>
    )
}

export default Login
