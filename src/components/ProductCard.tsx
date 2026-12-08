import type { Product } from '../types/index';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const content = (
    <div className={styles.card}>
      {product.logoPath && (
        <div className={styles.logo}>
          <img src={product.logoPath} alt={product.name} />
        </div>
      )}
      <h4 className={styles.name}>{product.name}</h4>
      <p className={styles.description}>{product.description}</p>
      <span className={styles.category}>{product.category}</span>
    </div>
  );

  if (product.linkUrl) {
    return (
      <a href={product.linkUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
        {content}
      </a>
    );
  }

  return content;
}
