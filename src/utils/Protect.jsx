import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const Protect = ({ allowedRoles = ["admin"] }) => {
  const currentUser = useSelector((state) => state.user.currentUser);
  const users = useSelector((state) => state.user.users);
  const location = useLocation();
  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  const registeredUser = users.find(
    (user) =>
      user.email?.trim().toLowerCase() ===
      currentUser.email?.trim().toLowerCase(),
  );
  if (!registeredUser || registeredUser.status === "Inactive") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (!allowedRoles.includes(registeredUser.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return <Outlet />;
};
export default Protect;
