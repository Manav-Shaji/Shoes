import { Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

function Profile({ user }) {
  if (!user) {
    return (
      <main className="account-page profile-page">
        <Container>
          <section className="account-panel text-center">
            <h1 className="account-heading">No profile found</h1>
            <p>Create an account to view your profile.</p>
            <Link to="/register" className="btn btn-primary">
              Register
            </Link>
          </section>
        </Container>
      </main>
    );
  }

  const fullName = user.fullName?.trim() || "User";
  const role = user.role === "admin" ? "Admin" : "User";

  return (
    <main className="account-page profile-page">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <Card className="profile-card">
              <Card.Body className="profile-card-body">
                <div className="profile-avatar" aria-hidden="true">
                  {fullName.charAt(0).toUpperCase()}
                </div>
                <header className="profile-heading">
                  <p className="section-eyebrow">My account</p>
                  <h1>{fullName}</h1>
                  <p>{role} account</p>
                </header>
                <dl className="profile-details">
                  <div>
                    <dt>Email</dt>
                    <dd>{user.email || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>{role}</dd>
                  </div>
                  <div>
                    <dt>Phone Number</dt>
                    <dd>{user.phone || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt>Address</dt>
                    <dd>{user.address || "Not provided"}</dd>
                  </div>
                </dl>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Profile;
