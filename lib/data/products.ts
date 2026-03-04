import { ProductRequest } from "../type/product-response";

//fetch data from API products
const baseAPI = process.env.NEXT_PUBLIC_API;

export async function fetchAllProducts() {
  const data = await fetch(`${baseAPI}/api/v1/products`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const response = await data.json();
  return response;
}

export async function insertProduct(product: ProductRequest) {
  const data = await fetch(`${baseAPI}/api/v1/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });
  return await data.json();
}
