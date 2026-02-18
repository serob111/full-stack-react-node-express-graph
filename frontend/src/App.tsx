import { Navigate, Route, Routes } from "react-router-dom";
import { SignIn } from "./pages/SignIn";
import { SignUp } from "./pages/SignUp";
import { Team } from "./pages/Team";
import { TransferOffers } from "./pages/TransferOffers";
import { useAuth } from "./context/AuthContext";

function RequireAuth({ children }: { children: JSX.Element }) {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/sign-in" replace />;
  }
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/team" replace />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route
        path="/team"
        element={
          <RequireAuth>
            <Team />
          </RequireAuth>
        }
      />
      <Route
        path="/transfer-offers"
        element={
          <RequireAuth>
            <TransferOffers />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/team" replace />} />
    </Routes>
  );
}

export default App;
