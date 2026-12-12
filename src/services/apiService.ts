import { ProductData } from "../models/Product.js";
import { AppError } from "../utils/errorHandler.js";
interface DummyJsonResponse {
  products: ProductData[];
  total: number;
  skip: number;
  limit: number;
}

const BASE_URL: string = "https://dummyjson.com/products";

async function fetchFromApi<T>(url: string): Promise<T> {
  try {
    const response: Response = await fetch(url);
    if (!response.ok) {
      throw new AppError(`Failed to fetch data from API. Server responded with status ${response.status}.`, response.status);
    }
    const data: T = (await response.json()) as T;
    return data;
  } catch (error: unknown) {
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError("Network error: Unable to connect to DummyJSON API.", 503);
  }
}
export function createProductFetcher(limit: number): () => Promise<ProductData[]> {
  return async function (): Promise<ProductData[]> {
    const result: DummyJsonResponse = await fetchFromApi<DummyJsonResponse>(`${BASE_URL}?limit=${limit}`);
    return result.products;
  };
}
export async function fetchProductById(id: number): Promise<ProductData> {
  if (id <= 0) {
    throw new AppError("Invalid product ID. ID must be greater than zero.", 400);
  }
  return await fetchFromApi<ProductData>(`${BASE_URL}/${id}`);
}