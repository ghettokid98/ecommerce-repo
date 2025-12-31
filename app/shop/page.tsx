"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { productTypes, products } from "@/constants/data";
import Image from "next/image";
import { useMemo, useState, useEffect } from "react";
import { Range, getTrackBackground } from "react-range";
import Loader from "@/components/Loader";
import { Filter, ChevronDown, ChevronUp, X } from "lucide-react";
import NoProductAvailable from "@/components/NoProductAvailable";
import ProductCard from "@/components/ProductCard";

export default function ShopPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCategory = searchParams.get("category") || "all";

  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [isLoading, setIsLoading] = useState(true);

  // INITIAL LOADER
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  // LOADING WHEN FILTER CHANGES
  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(t);
  }, [activeCategory, priceRange]);

  // FILTERED PRODUCTS
  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }

    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    return list;
  }, [activeCategory, priceRange]);

  return (
    <div className="px-4 md:px-10 py-10 relative">
      {/* ---- MOBILE FILTER BUTTON ---- */}
      <div className="md:hidden mb-6 sticky top-20 self-start h-fit z-10 flex justify-between">
        <button
          onClick={() => setShowFilters(true)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md"
        >
          <Filter size={18} />
          Filters
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">

        {/* ---- DESKTOP SIDEBAR ---- */}
        <aside
          className={`hidden md:block col-span-3 border rounded-md p-4 sticky top-20 self-start h-fit`}
        >
          <h2 className="text-lg font-semibold mb-4">Filters</h2>

          {/* CATEGORY FILTER */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Category</h3>
            <ul className="space-y-2">
              {productTypes.map((cat, i) => (
                <li
                  key={i}
                  onClick={() => router.push(`/shop?category=${cat.value}`)}
                  className={`cursor-pointer px-3 py-2 rounded-md transition ${
                    activeCategory === cat.value
                      ? "bg-rose-500 text-white"
                      : "hover:bg-gray-200"
                  }`}
                >
                  {cat.title}
                </li>
              ))}
            </ul>
          </div>

          {/* PRICE RANGE */}
          <div>
            <h3 className="font-medium mb-2">Price Range</h3>
            <Range
              step={5}
              min={0}
              max={500}
              values={priceRange}
              onChange={(values) => setPriceRange(values)}
              renderTrack={({ props, children }) => (
                <div
                  {...props}
                  style={{
                    ...props.style,
                    height: "6px",
                    width: "100%",
                    background: getTrackBackground({
                      values: priceRange,
                      colors: ["#d3d3d3", "#000", "#d3d3d3"],
                      min: 0,
                      max: 500,
                    }),
                    borderRadius: "3px",
                  }}
                >
                  {children}
                </div>
              )}
              renderThumb={({ props }) => (
                <div {...props} className="h-5 w-5 bg-rose-500 rounded-full" />
              )}
            />
            <div className="flex justify-between mt-2 text-sm">
              <span>K{priceRange[0]}</span>
              <span>K{priceRange[1]}</span>
            </div>
          </div>
        </aside>

        {/* ---- MOBILE SLIDE-IN FILTER ---- */}
        {showFilters && (
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setShowFilters(false)}
          >
            <div
              className="absolute left-0 top-0 h-full w-72 bg-white shadow-lg p-5 animate-slideRight"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button onClick={() => setShowFilters(false)}>
                  <X size={20} />
                </button>
              </div>

              {/* CATEGORY FILTER MOBILE */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Category</h3>
                <ul className="space-y-2">
                  {productTypes.map((cat, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        router.push(`/shop?category=${cat.value}`);
                        setShowFilters(false);
                      }}
                      className={`cursor-pointer px-3 py-2 rounded-md transition ${
                        activeCategory === cat.value
                          ? "bg-rose-500 text-white"
                          : "hover:bg-gray-200"
                      }`}
                    >
                      {cat.title}
                    </li>
                  ))}
                </ul>
              </div>

              {/* PRICE RANGE MOBILE */}
              <div>
                <h3 className="font-medium mb-2">Price Range</h3>
                <Range
                  step={5}
                  min={0}
                  max={500}
                  values={priceRange}
                  onChange={(values) => setPriceRange(values)}
                  renderTrack={({ props, children }) => (
                    <div
                      {...props}
                      style={{
                        ...props.style,
                        height: "6px",
                        width: "100%",
                        background: getTrackBackground({
                          values: priceRange,
                          colors: ["#d3d3d3", "#000", "#d3d3d3"],
                          min: 0,
                          max: 500,
                        }),
                        borderRadius: "3px",
                      }}
                    >
                      {children}
                    </div>
                  )}
                  renderThumb={({ props }) => (
                    <div {...props} className="h-5 w-5 bg-rose-500 rounded-full" />
                  )}
                />

                <div className="flex justify-between mt-2 text-sm">
                  <span>K{priceRange[0]}</span>
                  <span>K{priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---- PRODUCT GRID ---- */}
        <main className="col-span-12 md:col-span-9">
          <h1 className="text-xl font-bold mb-5">Products</h1>

          {isLoading && <Loader />}

          {!isLoading && (
            <>
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 text-gray-500 text-lg">
                  <NoProductAvailable />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6 animate-fadeIn">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
