import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../redux/states";

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLogin, user } = useSelector((state: any) => state.globalState);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
    alert("logout Successful")
    return
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem",
        borderBottom: "1px solid #ccc",
      }}
    >
      <h2>Crypto Tracker</h2>
      <nav style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link to="/">Home</Link>
        <Link to="/portfolio">Portfolio</Link>

        {isLogin ? (
          <div>
            <span style={{ marginRight: "10px" }}>
              👋 Hi, {user?.name || user?.email}
            </span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </nav>
    </header>
  );
}
