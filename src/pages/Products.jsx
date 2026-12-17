import { useEffect, useRef, useState } from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Form,
  InputGroup,
  Pagination,
  Row,
} from "react-bootstrap";
import { RotateCcw, Search, X } from "lucide-react";
import ProductCard from "../components/ProductCard";

function Products({ products, handleAddToCart }) {
  const searchInputRef = useRef(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  // Focus search input when page loads
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  // Get categories and brands
  const categories = ["All", ...new Set(products.map((item) => item.category))];
  const brands = ["All", ...new Set(products.map((item) => item.brand))];

  // Filter products
  let filteredProducts = products.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.brand.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || item.category === category;

    const matchesBrand = brand === "All" || item.brand === brand;

    return matchesSearch && matchesCategory && matchesBrand;
  });

  // Sort products
  if (sort === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setSort("featured");
    setCurrentPage(1);
    searchInputRef.current?.focus();
  };

  const clearSearch = () => {
    setSearch("");
    setCurrentPage(1);
    searchInputRef.current?.focus();
  };

  const hasFilters =
    search || category !== "All" || brand !== "All" || sort !== "featured";
  return (
    <main className="product-listing-page">
      <Container>
        <header className="product-listing-heading">
          <div>
            <p className="section-eyebrow">The full collection</p>
            <h1>All products.</h1>
            <p className="product-listing-description">
              Find a pair for every pace, plan, and place.
            </p>
          </div>

          <span className="product-listing-count">
            {filteredProducts.length} styles
          </span>
        </header>

        <Card className="product-listing-tools">
          <Card.Body>
            <Row className="g-3">
              <Col xs={12} md={6} lg={4}>
                <Form.Label>Search</Form.Label>
                <InputGroup className="product-search-field">
                  <InputGroup.Text>
                    <Search size={18} />
                  </InputGroup.Text>

                  <Form.Control
                    ref={searchInputRef}
                    type="search"
                    placeholder="Products or brands"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />

                  {search && (
                    <Button
                      variant="outline-secondary"
                      onClick={clearSearch}
                      aria-label="Clear search">
                      <X size={16} />
                    </Button>
                  )}
                </InputGroup>
              </Col>

              <Col xs={6} md={3} lg={2}>
                <Form.Label>Category</Form.Label>
                <Form.Select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setCurrentPage(1);
                  }}>
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </Form.Select>
              </Col>

              <Col xs={6} md={3} lg={2}>
                <Form.Label>Brand</Form.Label>
                <Form.Select
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    setCurrentPage(1);
                  }}>
                  {brands.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </Form.Select>
              </Col>

              <Col xs={12} lg={4}>
                <Form.Label>Sort by</Form.Label>
                <Form.Select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setCurrentPage(1);
                  }}>
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                  <option value="rating">Highest Rated</option>
                </Form.Select>
              </Col>
            </Row>

            {hasFilters && (
              <div className="product-filter-actions">
                <span>
                  Showing {filteredProducts.length} of {products.length}{" "}
                  products
                </span>

                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={resetFilters}>
                  <RotateCcw size={14} />
                  Reset filters
                </Button>
              </div>
            )}
          </Card.Body>
        </Card>

        {filteredProducts.length === 0 ? (
          <Card className="product-listing-empty">
            <Card.Body>
              <h2>No products match your search.</h2>
              <p>Try another search or adjust the filters.</p>

              {hasFilters && (
                <Button variant="primary" onClick={resetFilters}>
                  Reset filters
                </Button>
              )}
            </Card.Body>
          </Card>
        ) : (
          <>
            <ProductCard
              products={paginatedProducts}
              handleAddToCart={handleAddToCart}
            />

            {totalPages > 1 && (
              <Pagination className="product-pagination">
                <Pagination.Prev
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                />

                {Array.from({ length: totalPages }, (_, index) => (
                  <Pagination.Item
                    key={index + 1}
                    active={currentPage === index + 1}
                    onClick={() => setCurrentPage(index + 1)}>
                    {index + 1}
                  </Pagination.Item>
                ))}

                <Pagination.Next
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                />
              </Pagination>
            )}
          </>
        )}
      </Container>
    </main>
  );
}

export default Products;
