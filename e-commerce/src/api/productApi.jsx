import axios from 'axios'

const API = import.meta.env.VITE_PRODUCT_URL;


export const getAllProducts = async()=>{
    return await axios.get(`${API}/api/shop/getAllProducts`)
}
export const addProduct = async(data)=>{
    return await axios.post(`${API}/api/shop/addProduct`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}
export const updateProduct = async (id, data) => {
  return await axios.put(`${API}/api/shop/updateProduct/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const deleteProduct = async(id)=>{
    return await axios.delete(`${API}/api/shop/deleteProduct/${id}`)
}