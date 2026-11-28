import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import AuthContext from "../context/auth/CreateAuthContext";

const AdminProtected = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    throw new Error("AuthContext provider is missing");
  }

  const isAdminAuth =
    Boolean(authContext.authstate.token) &&
    authContext.authstate.user?.role === "admin";

  return isAdminAuth ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AdminProtected;


// DO THE JOB: This component is a protected route for admin users. It checks if the user is authenticated and has an admin role. If the user is an admin, it renders the child routes using <Outlet />. If not, it redirects the user to the login page using <Navigate />.