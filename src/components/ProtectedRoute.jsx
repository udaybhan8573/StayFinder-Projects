import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticatedUser } from "../services/auth";

export default function ProtectedRoute({ user, children }) {
  const location = useLocation();
  if (!isAuthenticatedUser(user))
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: `${location.pathname}${location.search}`,
          authMessage: "Log in to continue to your StayFinder account.",
        }}
      />
    );
  return children;
}
