import { useSearchParams } from "react-router";
import Container from "../components/Container";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import CategoryFilter from "../components/CategoryFilter";
import ErrorMessage from "../components/ErrorMessage";
import useFetch from "../hooks/useFetch";
import { getProducts, getCategories } from "../utils/api";
import { capitalize } from "../utils/format";

const gridClass =
  "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

function Products() {
  // The selected category lives in the URL: /products?category=electronics
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";

  const { data: products, loading, error, retry } = useFetch(getProducts, category);
  const { data: categories, error: categoriesError } = useFetch(getCategories);

  const handleCategoryChange = (value) => {
    setSearchParams(value ? { category: value } : {});
  };

  // Decide what to show under the filters
  const renderProducts = () => {
    if (loading) {
      return (
        <div className={gridClass}>
          {Array.from({ length: 8 }, (_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      );
    }

    if (error) return <ErrorMessage error={error} onRetry={retry} />;

    if (!products || products.length === 0) {
      return (
        <div className="py-20 text-center">
          <p className="text-lg text-muted">No products found in this category.</p>
          <button
            onClick={() => handleCategoryChange("")}
            className="mt-4 text-gold underline"
          >
            Show all products
          </button>
        </div>
      );
    }

    return (
      <div className={gridClass}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  };

  return (
    <Container className="py-10">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        {category ? capitalize(category) : "All products"}
      </h1>

      <div className="my-8">
        {categories && (
          <CategoryFilter
            categories={categories}
            active={category}
            onChange={handleCategoryChange}
          />
        )}
        {categoriesError && (
          <p className="text-sm text-muted">Filters are unavailable right now.</p>
        )}
      </div>

      {renderProducts()}
    </Container>
  );
}

export default Products;