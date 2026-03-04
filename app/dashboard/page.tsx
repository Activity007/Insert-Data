import ProductForm from "@/components/form/ProductForm";
import { getCategories } from "@/lib/data/category";

export default async function Page() {
  // Await if getCategories is async
  const categories = await getCategories();

  return (
    <main className="p-4">
      <div className="flex flex-col justify-between items-center">
        <ProductForm categories={categories} />
      </div>
    </main>
  );
}
