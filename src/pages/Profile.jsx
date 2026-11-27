import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Profile = () => {
  return (
    <main className="account-page">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            <Card className="profile-card">
              <Card.Body className="profile-card-body">
                <div className="profile-avatar" aria-hidden="true">U</div>
                <div className="profile-heading">
                  <p className="section-eyebrow">Customer account</p>
                  <h1>User</h1>
                  <p>Customer</p>
                </div>

                <dl className="profile-details">
                  <div><dt>Name</dt><dd>User</dd></div>
                  <div><dt>Email</dt><dd>user@gmail.com</dd></div>
                  <div><dt>Phone</dt><dd>9876543210</dd></div>
                  <div><dt>Address</dt><dd>Kerala, India</dd></div>
                </dl>

                <Button variant="primary" className="account-submit">
                  Edit Profile
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default Profile;
