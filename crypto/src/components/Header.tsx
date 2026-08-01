import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../redux/states";
import { message } from "antd";

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLogin, user } = useSelector((state: any) => state.globalState);

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : user?.email
      ? user.email.charAt(0).toUpperCase()
      : "U";

  const handleLogout = () => {
    setIsOpen(false);
    dispatch(logout());
    navigate("/login");
    message.success("Logout Successful");
    return;
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-[#10B981] text-[#031309] font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)]"
        : "bg-[#0a2815] text-white border border-[#143a20] hover:border-[#10B981] hover:text-[#10B981]"
    }`;

  return (
    <header className="flex justify-between items-center px-4 sm:px-8 py-4 border-b border-[#0d2a17] bg-[#031309]/80 backdrop-blur-md text-white fixed top-0 left-0 w-full z-50">
      <Link
        to="/"
        className="text-lg sm:text-xl font-bold text-white tracking-wide hover:text-[#10B981] transition-colors"
      >
        Crypto Tracker
      </Link>

      <nav className="hidden sm:flex items-center gap-3">
        <NavLink to="/" className={navLinkStyle}>
          Home
        </NavLink>
        <NavLink to="/portfolio" className={navLinkStyle}>
          Portfolio
        </NavLink>

        {isLogin ? (
          <div className="flex items-center gap-3 ml-2">
            <span className="text-sm font-medium text-emerald-100/90 bg-[#0a2815] px-3 py-1.5 rounded-lg border border-[#143a20]">
              👋 Hi, {user?.name || user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 text-sm font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg hover:bg-rose-500 hover:text-white transition-all duration-200 cursor-pointer"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 ml-2">
            <NavLink to="/login" className={navLinkStyle}>
              Login
            </NavLink>
            <NavLink to="/signup" className={navLinkStyle}>
              Signup
            </NavLink>
          </div>
        )}
      </nav>

      <div className="flex sm:hidden items-center" ref={menuRef}>
        {isLogin ? (
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-9 h-9 rounded-full bg-[#0a2815] border border-[#10B981]/50 text-[#10B981] font-bold flex items-center justify-center hover:bg-[#10B981] hover:text-[#031309] transition-all duration-200 cursor-pointer shadow-md focus:outline-none"
            >
              {userInitial}
            </button>

            {isOpen && (
              <div className="absolute right-0 mt-3 w-52 bg-[#031309] border border-[#143a20] rounded-xl shadow-2xl p-2 z-50 flex flex-col gap-1 backdrop-blur-md">
                <div className="px-3 py-2 border-b border-[#143a20] mb-1">
                  <p className="text-xs text-gray-400">Signed in as</p>
                  <p className="text-xs font-bold text-emerald-100 truncate">
                    {user?.name || user?.email}
                  </p>
                </div>

                <NavLink
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-sm text-gray-200 hover:bg-[#05170b] hover:text-[#10B981] rounded-lg transition-colors"
                >
                  Home
                </NavLink>
                <NavLink
                  to="/portfolio"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-sm text-gray-200 hover:bg-[#05170b] hover:text-[#10B981] rounded-lg transition-colors"
                >
                  Portfolio
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer mt-1"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <NavLink to="/login" className={navLinkStyle}>
              Login
            </NavLink>
            <NavLink to="/signup" className={navLinkStyle}>
              Signup
            </NavLink>
          </div>
        )}
      </div>
    </header>
  );
}
