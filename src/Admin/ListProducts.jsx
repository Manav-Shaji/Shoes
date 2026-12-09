import { Col, Container, Row, Table } from "react-bootstrap";
import { Link } from "react-router-dom";

function ListProducts({ products }) {
  return (
    <main className="admin-page">
      <Container>
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
          <header className="account-page-heading mb-0">
            <p className="section-eyebrow">Administration</p>
            <h1 className="mb-0">Product list</h1>
          </header>
          <Link to="/Admin/AddProduct" className="btn btn-primary">
            Add Product
          </Link>
        </div>

        <Row>
          <Col xs={12}>
            <div className="admin-table-panel">
              <div className="table-responsive">
                <Table bordered hover className="admin-table mb-0">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Product Name</th>
                      <th scope="col">Brand</th>
                      <th scope="col">Category</th>
                      <th scope="col">Price</th>
                      <th scope="col">Stock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center">
                          No products found.
                        </td>
                      </tr>
                    ) : (
                      products.map((product, index) => (
                        <tr key={product.id}>
                          <td>{index + 1}</td>
                          <td>{product.name}</td>
                          <td>{product.brand}</td>
                          <td>{product.category}</td>
                          <td>₹{product.price.toLocaleString("en-IN")}</td>
                          <td>{product.stock}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default ListProducts;
