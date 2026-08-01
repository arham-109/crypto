import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../redux/states";
import { message } from "antd";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { authError } = useSelector((state: any) => state.globalState);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    dispatch(login({ email, password }));

    const activeUser = localStorage.getItem("crypto_active_user_id");
    if (activeUser) {
      navigate("/portfolio");
      message.success("Login Successful")
    } else {
      message.success("error logging in ");
      return
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-[#05170b] text-white px-4 py-12">
      <div className="flex flex-col gap-8 text-center w-full max-w-md border border-[#143a20] bg-[#031309]/80 py-8 px-6 sm:py-12 sm:px-10 rounded-2xl backdrop-blur-md shadow-xl">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Login</h1>

        {authError && (
          <p className="text-red-400 text-sm bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg">
            {authError}
          </p>
        )}

        <form onSubmit={handleLogin} className="w-full">
          <div className="flex flex-col items-center gap-4 w-full">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border outline-none focus:border-[#10B981] transition-all duration-300 rounded-lg text-center hover:border-emerald-700 border-slate-700 bg-[#05170b]/60 py-2 text-sm text-white placeholder-slate-400"
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border outline-none focus:border-[#10B981] transition-all duration-300 rounded-lg text-center hover:border-emerald-700 border-slate-700 bg-[#05170b]/60 py-2 text-sm text-white placeholder-slate-400"
            />

            <button
              type="submit"
              className="w-full cursor-pointer bg-[#0a2815] text-white border border-[#143a20] hover:border-[#10B981] hover:text-[#10B981] py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 mt-2 shadow-md"
            >
              Submit
            </button>
          </div>
        </form>

        <div className="flex flex-col items-center gap-3 pt-2 border-t border-[#143a20]/60">
          <p className="text-emerald-100/90 text-sm font-medium">
            Don't have an account?
          </p>
          <Link
            to="/signup"
            className="w-full sm:w-auto px-8 py-2.5 bg-[#0a2815] text-white border border-[#143a20] hover:border-[#10b981] hover:text-[#10b981] text-sm rounded-lg transition-all duration-300 font-semibold text-center"
          >
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
