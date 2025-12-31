"use client";

import { useParams } from "next/navigation";
import { products } from "@/constants/data";
import ProductCard from "@/components/ProductCard";
import { useEffect, useState } from "react";
import { ProductType } from "@/components/type";

function Page() {
  const params = useParams();
  const status = params.status?.toString().toLowerCase();

  const [filtered, setFiltered] = useState<ProductType[]>([]);

  useEffect(() => {
    if (!status) return;

    const matched = products.filter(
      (p) => p.status.toLowerCase() === status
    );

    if (matched.length === 0) {
      setFiltered(products); 
    } else {
      setFiltered(matched);
    }
  }, [status]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
      {filtered.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}

export default Page;
