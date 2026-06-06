import { Link } from 'react-router-dom';

import { paths } from '@/app/routes/paths';
import { type Product } from '@/entities/product/types/product';
import { formatCurrency } from '@/shared/utils/formatCurrency';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link to={paths.productDetail(product.id)} className="product-card__media">
        <img src={product.imageUrl} alt={product.name} />
      </Link>
      <div className="product-card__body">
        <p>{product.category}</p>
        <h3>{product.name}</h3>
        <strong>{formatCurrency(product.price)}</strong>
      </div>
    </article>
  );
}

