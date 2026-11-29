import { Link } from "react-router";
import ProductImage from "./ProductImage";
import Rating from "./Rating";
import { formatPrice } from "../utils/format";

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition hover:-translate-y-1 hover:border-gold hover:shadow-lg hover:shadow-gold-solid/10"
    >
      {/* White box keeps the product photos clean in both themes */}
      <div className="flex h-56 items-center justify-center bg-white p-6">
        <ProductImage
          src={product.image}
          alt={product.title}
          className="h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs uppercase tracking-widest text-gold">
          {product.category}
        </span>
        <h3 className="line-clamp-2 font-medium">{product.title}</h3>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-semibold">{formatPrice(product.price)}</span>
          <Rating rate={product.rating?.rate} count={product.rating?.count} />
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;