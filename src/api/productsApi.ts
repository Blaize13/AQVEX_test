import axios from "axios";
import type { Product, ProductsResponse } from "../types/product";

const api = axios.create({
  baseURL: "https://ip-194-99-21-145-139178.vps.hosted-by-mvps.net/api/v1",
});

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await api.get<ProductsResponse>("/products");
  return data.data.products;
};