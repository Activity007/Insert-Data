import { Card } from "@/components/fs-card/card";
import ProductListClient from "@/components/fs-card/product-list-client";
import { fetchAllProducts } from "@/lib/data/product";
import { Metadata } from "next";
import Image from "next/image";
export const metadata: Metadata = {
  title: "Home-iStad",
  description: "Welcome to our homepage! Explore our latest products, services, and updates. Stay connected with us for the best experience.",
};
export default function Home() {
  const products = fetchAllProducts();
  return (
    <ProductListClient fetchProducts={products} />
    // <div>
    //   <h1 className="text-center">Hello World</h1>
    //   <Card  sourse={"/loopy.jpg"} title={"Streamlining your design process today."} desc={"In today’s fast-paced digital landscape, fostering seamless collaboration among Developers and IT Operations."}/>
      
    // </div>
  );
}
// app/page.tsx

