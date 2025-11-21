import React,{useContext, useState} from 'react'
import { Navigate, useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../context/authContext'
import {loginUser} from '../api/authApi'


const Login = () => {
    const {login} = useContext(AuthContext)
    const [form, setForm] = useState({username: "", password: ""})
    const navigate = useNavigate()
    const handleLogin = async(e)=>{
        try{

            e.preventDefault();
            const res = await loginUser(form)
            login(res.data.user, res.data.token)
            navigate('/products')
        }catch(err){
            console.log('Login Failed', err);
            
        }
    }
return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-lg p-6 w-80 rounded"
      >
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-3"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-4"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full bg-blue-600 text-white py-2">Login</button>

        <p className="text-sm mt-2 text-center">
          No account? <Link to="/register" className="text-blue-600">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login