import { Badge, Col, Container, Form, Row, Table } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  ADMIN_EMAIL,
  changeUserRole,
  changeUserStatus,
  USER_ROLES,
} from "../redux/userSlice.js";

function ListUsers({ users }) {
  const dispatch = useDispatch();

  const capitalizeFirstLetter = (value) =>
    value.charAt(0).toUpperCase() + value.slice(1);

  const handleRoleChange = (email, role) => {
    dispatch(changeUserRole({ email, role }));
    toast.success("User role updated successfully.");
  };

  const handleStatusChange = (email, status) => {
    dispatch(changeUserStatus({ email, status }));
    toast.success(`User status updated to ${status}.`);
  };

  return (
    <main className="admin-page">
      <Container>
        <header className="account-page-heading mb-4">
          <p className="section-eyebrow">Administration</p>
          <h1 className="mb-0">User list</h1>
        </header>

        <Row>
          <Col xs={12}>
            <div className="admin-table-panel">
              <div className="table-responsive">
                <Table bordered hover className="admin-table mb-0">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="text-center">
                          No users found.
                        </td>
                      </tr>
                    ) : (
                      users.map((user) => {
                        const statusColor =
                          user.status === "Active"
                            ? "success"
                            : user.status === "Inactive"
                              ? "secondary"
                              : "warning";

                        return (
                          <tr key={user.email}>
                            <td>{user.fullName || "N/A"}</td>
                            <td>{user.email || "N/A"}</td>

                            <td>
                              <Form.Select
                                value={user.role}
                                disabled={
                                  user.email?.trim().toLowerCase() ===
                                  ADMIN_EMAIL
                                }
                                onChange={(event) =>
                                  handleRoleChange(
                                    user.email,
                                    event.target.value,
                                  )
                                }>
                                {USER_ROLES.map((role) => (
                                  <option key={role} value={role}>
                                    {capitalizeFirstLetter(role)}
                                  </option>
                                ))}
                              </Form.Select>
                            </td>

                            <td>
                              <div className="admin-user-status">
                                <Badge bg={statusColor}>
                                  {user.status || "Unknown"}
                                </Badge>
                                <Form.Check
                                  type="switch"
                                  id={`status-${user.email}`}
                                  label=""
                                  checked={user.status === "Active"}
                                  disabled={
                                    user.email?.trim().toLowerCase() ===
                                    ADMIN_EMAIL
                                  }
                                  onChange={(event) =>
                                    handleStatusChange(
                                      user.email,
                                      event.target.checked
                                        ? "Active"
                                        : "Inactive",
                                    )
                                  }
                                  aria-label={`Toggle status for ${user.fullName || user.email}`}
                                />
                              </div>
                            </td>
                          </tr>
                        );
                      })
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

export default ListUsers;
