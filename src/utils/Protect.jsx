import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const Protect = ({ allowedRoles = ["admin"] }) => {
  const currentUser = useSelector((state) => state.user.currentUser);
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (!allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return <Outlet />;
};
export default Protect;
