import { useState } from "react";
import { Button, Col, Container, Modal, Row, Table } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { MdDelete, MdEdit } from "react-icons/md";
import { productDeleted } from "../redux/productsSlice.js";

function ListProducts({ products }) {
  const dispatch = useDispatch();
  const [productToDelete, setProductToDelete] = useState(null);

  const handleDelete = (product) => {
    setProductToDelete(product);
  };

  const handleClose = () => {
    setProductToDelete(null);
  };

  const confirmDelete = () => {
    if (!productToDelete) {
      return;
    }

    dispatch(productDeleted(productToDelete.id));
    toast.success(`${productToDelete.name} deleted successfully.`);
    handleClose();
  };

  return (
    <main className="admin-page">
      <Container>
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
          <header className="account-page-heading mb-0">
            <p className="section-eyebrow">Administration</p>
            <h1 className="mb-0">Product list</h1>
          </header>
          <Link to="/product/add" className="btn btn-primary">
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
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center">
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
                          <td>
                            <Link
                              to={`/product/edit/${product.id}`}
                              className="btn btn-sm btn-outline-primary"
                              aria-label={`Edit ${product.name}`}
                              title={`Edit ${product.name}`}>
                              <MdEdit aria-hidden="true" size={18} />
                            </Link>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              className="ms-2"
                              onClick={() => handleDelete(product)}
                              aria-label={`Delete ${product.name}`}
                              title={`Delete ${product.name}`}>
                              <MdDelete aria-hidden="true" size={18} />
                            </Button>
                          </td>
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
      <Modal show={Boolean(productToDelete)} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm product deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Delete "{productToDelete?.name}"? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete Product
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );
}

export default ListProducts;
