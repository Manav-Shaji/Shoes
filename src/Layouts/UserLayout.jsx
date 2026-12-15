import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import UserSideNavbar from "../User/components/UserSideNavbar.jsx";
function UserLayout({ cartItems }) {
  return (
    <div className="d-flex">
      <UserSideNavbar />
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <Navbar cartItems={cartItems} />
        <Outlet />
      </div>
    </div>
  );
}
export default UserLayout;
