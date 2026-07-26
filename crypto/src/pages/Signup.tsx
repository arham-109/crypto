import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../redux/states"; // Update path if needed

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { authError } = useSelector((state: any) => state.globalState);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name) {
      alert("Enter Name");
      return;
    }

    if (!email) {
      alert("Enter Email");
      return;
    }

    if (!password) {
      alert("Enter Password");
      return;
    }

    if (!confirmPassword) {
      alert("Confirm your password");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords Don't Match");
      return;
    }

    dispatch(signup({ name, email, password }));
    navigate("/portfolio");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px" }}>
      <h1>Signup</h1>

      {authError && <p style={{ color: "red" }}>{authError}</p>}

      <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button type="submit" className="cursor-pointer">
          Submit
        </button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Signup;