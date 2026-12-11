import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <main className="account-page">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} className="mt-4">
            <Card>
              <Card.Body>
                <Card.Title as="h1">
                  403 - Unauthorized
                </Card.Title>
                <Card.Text>
                  You do not have permission to access this page.
                </Card.Text>
                <Button as={Link} to="/" variant="primary">
                  Return to Home
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Unauthorized;
