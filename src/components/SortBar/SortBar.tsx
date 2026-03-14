import React, { useState, useRef, useEffect } from "react";
import styles from "./styles.module.scss";
import sortIcon from "../../assets/icons/sortIcon.svg";
import chevronDown from "../../assets/icons/chevronDown.svg";

interface SortBarProps {
  total: number;
  selectedSort: string;
  onChange: (sortKey: string) => void;
}

interface SortOption {
  key: string;
  label: string;
}

const SORT_OPTIONS: SortOption[] = [
  { key: "popularity", label: "По популярности" },
  { key: "priceAsc", label: "По цене: от дешевых" },
  { key: "priceDesc", label: "По цене: от дорогих" },
  { key: "rating", label: "По рейтингу" },
  { key: "discount", label: "По скидке" },
  { key: "reviews", label: "По отзывам" },
];

export const SortBar: React.FC<SortBarProps> = ({
  total,
  selectedSort,
  onChange,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const handleSelect = (key: string) => {
    onChange(key);
    setDropdownOpen(false);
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

  const currentLabel =
    SORT_OPTIONS.find((option) => option.key === selectedSort)?.label ||
    "По популярности";

  return (
    <div className={styles.sortBar}>
      <div className={styles.total}>{total} товаров</div>

      <div className={styles.sortWrapper} ref={dropdownRef}>
        <div className={styles.sortDropdown} onClick={toggleDropdown}>
          <img src={sortIcon} alt="sort" className={styles.sortIcon} />
          <span className={styles.sortLabel}>{currentLabel}</span>
          <img
            src={chevronDown}
            alt="chevron"
            className={`${styles.chevron} ${dropdownOpen ? styles.rotate : ""}`}
          />
        </div>

        {dropdownOpen && (
          <div className={styles.dropdownMenu}>
            {SORT_OPTIONS.map((option) => (
              <div
                key={option.key}
                className={`${styles.dropdownItem} ${option.key === selectedSort ? styles.active : ""}`}
                onClick={() => handleSelect(option.key)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
