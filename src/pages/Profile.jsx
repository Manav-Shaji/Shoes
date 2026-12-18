import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userLogout } from "../redux/userSlice.js";
function Profile() {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(userLogout());
    toast.info("You have been logged out.", { toastId: "logout-success" });
    navigate("/login");
  };
  if (!user) {
    return (
      <main className="account-page profile-page">
        <Container>
          <section className="account-panel text-center">
            <h1>No profile found</h1>
            <p>Create an account to view your profile.</p>
            <Button as={Link} to="/register" variant="primary">
              Register
            </Button>
          </section>
        </Container>
      </main>
    );
  }
  const roleLabels = {
    admin: "Admin",
    seller: "Seller",
    user: "User",
  };
  const fullName = user.fullName?.trim() || "User";
  const role = roleLabels[user.role] || "User";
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
