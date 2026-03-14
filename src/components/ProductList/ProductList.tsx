import React from "react";
import type { Product } from "../../types/product";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./styles.module.scss";

interface ProductListProps {
  products: Product[];
}

export const ProductList: React.FC<ProductListProps> = ({ products }) => {
  return (
    <div className={styles.gridContainer}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
