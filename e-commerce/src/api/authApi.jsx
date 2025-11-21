import axios from 'axios'


const API = import.meta.env.VITE_AUTH_URL;


export const registerUser = async(data)=>{
    try {
        console.log("Sending registration data:", data);
        
        const response = await axios.post(`${API}/api/auth/registerUser`, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        })
        
        console.log("Registration successful:", response.data);
        return response
    } catch (error) {
        console.error('Full error:', error)
        console.error('Error response:', error.response)
        console.error('Error data:', error.response?.data)
        console.error('Error status:', error.response?.status)
        throw error
    }
}
export const loginUser = async(data)=>{
   try {
        console.log("Sending Login data:", data);
        
        const response = await axios.post(`${API}/api/auth/loginUser`, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        })
        
        console.log("Login successful:", response.data);
        return response
    } catch (error) {
        console.error('Full error:', error)
        console.error('Error response:', error.response)
        console.error('Error data:', error.response?.data)
        console.error('Error status:', error.response?.status)
        throw error
    }
}