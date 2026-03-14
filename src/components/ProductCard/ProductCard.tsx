import React, { useState, useRef, useEffect } from "react";
import type { Product } from "../../types/product";
import styles from "./styles.module.scss";
import starIcon from "../../assets/icons/starIcon.svg";
import statusIcon from "../../assets/icons/statusIcon.svg";
import dropIcon from "../../assets/icons/dropIcon.svg";
import chevronDown from "../../assets/icons/chevronDown.svg";
import shoppingCart from "../../assets/icons/shoppingCart.svg";
import CrossIcon from "../ui/CrossIcon/CrossIcon";
import product1 from "../../assets/images/product-1.png";
import product2 from "../../assets/images/product-2.png";
import product3 from "../../assets/images/product-3.png";
import product4 from "../../assets/images/product-4.png";
import product5 from "../../assets/images/product-5.png";
import product6 from "../../assets/images/product-6.png";
import product7 from "../../assets/images/product-7.png";
import product8 from "../../assets/images/product-8.png";
import product9 from "../../assets/images/product-9.png";
import product10 from "../../assets/images/product-10.png";

const imagesMap: Record<string, string> = {
  "product-1.png": product1,
  "product-2.png": product2,
  "product-3.png": product3,
  "product-4.png": product4,
  "product-5.png": product5,
  "product-6.png": product6,
  "product-7.png": product7,
  "product-8.png": product8,
  "product-9.png": product9,
  "product-10.png": product10,
};

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedVolume, setSelectedVolume] = useState(
    product.selected_volume_id,
  );
  const [addedToCart, setAddedToCart] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    if (product.volumes.length > 1) setDropdownOpen(!dropdownOpen);
  };

  const handleSelectVolume = (id: string) => {
    setSelectedVolume(id);
    setDropdownOpen(false);
  };

  const handleAddToCart = () => {
    setAddedToCart((prev) => !prev);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const fillPercent =
        Math.min(Math.max(product.rating - (i - 1), 0), 1) * 100;
      stars.push(
        <div key={i} className={styles.starWrapper}>
          <img src={starIcon} alt="star" className={styles.starBackground} />
          <div className={styles.starFill} style={{ width: `${fillPercent}%` }}>
            <img src={starIcon} alt="star fill" />
          </div>
        </div>,
      );
    }
    return stars;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isInStock = product.in_stock;
  const selectedVolumeLabel = product.volumes.find(
    (v) => v.id === selectedVolume,
  )?.label;

  return (
    <div className={styles.card}>
      <img
        src={imagesMap[product.image]}
        alt={product.name}
        className={styles.image}
      />

      <div className={styles.priceBlock}>
        <span className={styles.oldPrice}>{product.old_price}</span>
        <span className={styles.price}>
          {product.price} {product.currency}
        </span>
        {product.discount_percent > 0 && (
          <span className={styles.discountTag}>
            -{product.discount_percent}%
          </span>
        )}
      </div>

      <p className={styles.description}>{product.name}</p>

      <div className={styles.ratingBlock}>
        <div className={styles.stars}>{renderStars()}</div>
        <div className={styles.reviews}>
          {product.reviews_count}
          <span className={styles.reviewsLine}></span>
        </div>
      </div>

      <div className={styles.statusBlock}>
        <div className={styles.statusIcon}>
          {isInStock ? <img src={statusIcon} alt="status" /> : <CrossIcon />}
        </div>
        <span className={styles.inStock}>
          {isInStock ? "Есть в наличии" : "Нет в наличии"}
        </span>
        <img src={dropIcon} alt="drop" className={styles.dropIcon} />
        <span className={styles.category}>{product.category}</span>
      </div>

      <div className={styles.actions}>
        {product.volumes.length > 1 && (
          <div className={styles.dropdownWrapper} ref={dropdownRef}>
            <div className={styles.dropdown} onClick={toggleDropdown}>
              <span className={styles.selectedVolume}>
                {selectedVolumeLabel}
              </span>
              <img
                src={chevronDown}
                alt="chevron"
                className={`${styles.chevron} ${dropdownOpen ? styles.rotate : ""}`}
              />
            </div>

            {dropdownOpen && (
              <div className={styles.dropdownMenu}>
                {product.volumes.map((volume) => (
                  <div
                    key={volume.id}
                    className={`${styles.dropdownItem} ${
                      volume.id === selectedVolume ? styles.active : ""
                    } ${!volume.in_stock ? styles.disabled : ""}`}
                    onClick={() =>
                      volume.in_stock && handleSelectVolume(volume.id)
                    }
                  >
                    {volume.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <button
          className={`${styles.addToCart} ${addedToCart ? styles.added : ""}`}
          onClick={handleAddToCart}
        >
          <img src={shoppingCart} alt="cart" className={styles.cartIcon} />
          <span>{addedToCart ? "Товар выбран" : "В корзину"}</span>
        </button>
      </div>
    </div>
  );
};
