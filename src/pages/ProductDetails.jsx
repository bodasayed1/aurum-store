import { useLocation, useNavigate, useParams } from "react-router";
import Container from "../components/Container";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import ProductImage from "../components/ProductImage";
import Rating from "../components/Rating";
import useFetch from "../hooks/useFetch";
import { getProduct } from "../utils/api";
import { formatPrice } from "../utils/format";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { data: product, loading, error, retry } = useFetch(getProduct, id);

  const handleBack = () => {
    // "default" means the page was opened directly, so there is no previous page
    if (location.key === "default") navigate("/products");
    else navigate(-1);
  };

  const renderContent = () => {
    if (loading) return <Loader label="Loading product..." />;
    if (error) return <ErrorMessage error={error} onRetry={retry} />;

    return (
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-2xl bg-white p-8">
          <ProductImage
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-sm uppercase tracking-widest text-gold">
            {product.category}
          </span>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            {product.title}
          </h1>
          <Rating rate={product.rating?.rate} count={product.rating?.count} />
          <p className="text-3xl font-semibold text-gold">
            {formatPrice(product.price)}
          </p>
          <p className="leading-relaxed text-muted">{product.description}</p>
        </div>
      </div>
    );
  };

  return (
    <Container className="py-10">
      <button
        onClick={handleBack}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-gold"
      >
        ← Back
      </button>

      {renderContent()}
    </Container>
  );
}

export default ProductDetails;