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



// this component is used to protect routes that require admin authentication. It checks if the user is authenticated and has the role of "admin". If the user is not authenticated or does not have the admin role, they are redirected to the login page. If the user is authenticated and has the admin role, the component renders the child routes using the <Outlet /> component from react-router-dom.