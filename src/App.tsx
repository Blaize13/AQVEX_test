import { useEffect, useState } from "react";
import styles from "./App.module.scss";
import Header from "./components/Header/Header";
import Container from "./components/ui/Container/Container";
import { ProductList } from "./components/ProductList/ProductList";
import { getProducts } from "./api/productsApi";
import type { Product } from "./types/product";
import SearchBar from "./components/SeacrchBar/SearchBar";
import { SortBar } from "./components/SortBar/SortBar";
import { Pagination } from "./components/Pagination/Pagination";
import { Footer } from "./components/Footer/Footer";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState<string>("popularity");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const itemsPerPage = 12;

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (query: string) => {
    const lowerQuery = query.toLowerCase();
    setFilteredProducts(
      products.filter((product) =>
        product.name.toLowerCase().includes(lowerQuery),
      ),
    );
    setCurrentPage(1);
  };

  const getSortedProducts = (list: Product[]) => {
    const sorted = [...list];
    switch (sortKey) {
      case "priceAsc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        sorted.sort((a, b) => b.discount_percent - a.discount_percent);
        break;
      case "reviews":
        sorted.sort((a, b) => b.reviews_count - a.reviews_count);
        break;
      case "popularity":
      default:
        break;
    }
    return sorted;
  };

  const paginatedProducts = getSortedProducts(filteredProducts).slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <Container>
      <Header />

      <SearchBar onSearch={handleSearch} />

      <SortBar
        total={filteredProducts.length}
        selectedSort={sortKey}
        onChange={setSortKey}
      />

      {loading ? (
        <div className={styles.loading}>Loading...</div>
      ) : (
        <>
          <ProductList products={paginatedProducts} />
          <Pagination
            totalItems={filteredProducts.length}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </>
      )}
      <Footer />
    </Container>
  );
}

export default App;
