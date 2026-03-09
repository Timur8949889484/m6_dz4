import { useProductsStore } from "../store/product-store";
import { useEffect } from "react";

export function Products() {
  const { data, loading, loadData } = useProductsStore();

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <div>LOADING...</div>;
  }

  return (
    <ul>
      {data?.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
