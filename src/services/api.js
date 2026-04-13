import axios from "axios";

const API_URL = "https://product-backend-smuy.onrender.com/api/products";

export const getAllProducts = () => {
  return axios.get(API_URL);
};

export const addProduct = (product) => {
  return axios.post(API_URL, product);
};

export const deleteProduct = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};