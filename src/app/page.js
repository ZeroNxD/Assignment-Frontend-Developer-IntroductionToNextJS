import ProductList from "@/components/home/ProductList";

export default function Home() {
  return (
    <div className="flex flex-col gap-10 p-25 text-center">
        <h1 className="font-bold text-3xl">List of Products</h1>
        <ProductList />
    </div>
  );
}
