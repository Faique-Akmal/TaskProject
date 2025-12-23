import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

export const fetchAllProducts = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data; 
  } catch (error) {
    throw new Error("Failed to fetch products");
  }
};
