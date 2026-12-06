
import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Home from "./pages/Home.jsx";
import PostDetails from "./pages/PostDetails.jsx";
import Profile from "./pages/Profile.jsx";
import ChangePassword from "./pages/ChangePassword.jsx";

const Private = ({ children }) => (useAuth().token ? children : <Navigate to="/login" replace />);
const Public = ({ children }) => (useAuth().token ? <Navigate to="/" replace /> : children);

export default function App() {
  const { token, setToken, user } = useAuth();
  const location = useLocation();
  return (
    <>
      <nav>
        <b>Route Posts</b>
        {token ? (
          <>
            <Link className={location.pathname === "/" ? "active" : ""} to="/">Explore</Link>
            <Link className={location.pathname === "/profile" ? "active" : ""} to="/profile">My profile</Link>
            <Link className={location.pathname === "/password" ? "active" : ""} to="/password">Security</Link>
            <span className="sp" />
            <button onClick={() => setToken(null)}>Log out</button>
          </>
        ) : (
          <><span className="sp" /><Link to="/login">Sign in</Link><Link to="/signup">Create account</Link></>
        )}
      </nav>
      <main>
        <Routes>
          <Route path="/login" element={<Public><Login /></Public>} />
          <Route path="/signup" element={<Public><Signup /></Public>} />
          <Route path="/" element={<Private><Home /></Private>} />
          <Route path="/post/:id" element={<Private><PostDetails /></Private>} />
          <Route path="/profile" element={<Private><Profile /></Private>} />
          <Route path="/password" element={<Private><ChangePassword /></Private>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}
