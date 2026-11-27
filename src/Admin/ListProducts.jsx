import { Container, Col, Row, Table } from "react-bootstrap";
// import { products } from "../data/products"; 

const ListProducts = () => {
  return (
    <main className="admin-page">
    <Container>
      <header className="account-page-heading">
        <p className="section-eyebrow">Administration</p>
        <h1>Product list</h1>
      </header>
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
                    <th scope="col">Edit</th>
                    <th scope="col">Delete</th>
                  </tr>
                </thead>
              </Table>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
    </main>
  );
};

export default ListProducts;
