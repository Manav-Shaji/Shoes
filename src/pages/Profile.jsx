import { useContext } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";

function Profile() {
  const { user, logoutUser } = useContext(UserContext);
  const navigate = useNavigate();
  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  if (!user) {
    return (
      <main className="account-page profile-page">
        <Container>
          <section className="account-panel text-center">
            <h1>No profile found</h1>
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
                <div className="profile-avatar">
                  {fullName.charAt(0).toUpperCase()}
                </div>

                <div className="profile-heading">
                  <p className="section-eyebrow">My account</p>
                  <h1>{fullName}</h1>
                  <p>{role} account</p>
                </div>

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

                <Button
                  variant="primary"
                  className="profile-logout-button"
                  onClick={handleLogout}
                >
                  Log out
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Profile;
