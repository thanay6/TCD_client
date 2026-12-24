
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  ShieldCheck,
  UserRound,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  ArrowRight,
  LockKeyhole,
  Mail,
} from "lucide-react";

import useAuthStore from "../store/authStore";
import "./Login.css";

const roles = [
  {
    id: "admin",
    label: "Administrator",
    description: "Manage the entire platform",
    icon: ShieldCheck,
  },
  {
    id: "client",
    label: "Client",
    description: "Access your client account",
    icon: UserRound,
  },
  {
    id: "consultant",
    label: "Consultant",
    description: "Manage your consulting account",
    icon: BriefcaseBusiness,
  },
];

const dashboardRoutes = {
  ADMIN: "/admin/dashboard",
  CLIENT: "/client/dashboard",
  CONSULTANT: "/consultant/dashboard",
};

const Login = () => {
  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const [loginAs, setLoginAs] = useState("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const user = await login({
        email: formData.email.trim(),
        password: formData.password,
        loginAs,
      });

      const role = String(
        user.role || loginAs
      ).toUpperCase();

      const destination = dashboardRoutes[role];

      if (!destination) {
        throw new Error("Invalid account type");
      }

      toast.success("Login successful");

      navigate(destination, { replace: true });

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Unable to login"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="login-brand">
          <div className="brand-logo">T</div>
          <span>TCD Platform</span>
        </div>

        <div className="login-left-content">
          <span className="login-tag">
            MANAGEMENT PLATFORM
          </span>

          <h1>
            One platform.
            <br />
            <span>Multiple possibilities.</span>
          </h1>

          <p>
            Manage your platform, connect with clients
            and consultants, and access everything
            you need from one place.
          </p>

          <div className="login-features">
            <div>
              <ShieldCheck size={19} />
              Secure account access
            </div>

            <div>
              <LockKeyhole size={19} />
              Role-based authentication
            </div>

            <div>
              <UserRound size={19} />
              Dedicated user experiences
            </div>
          </div>
        </div>

        <div className="login-left-footer">
          © 2026 TCD Platform. All rights reserved.
        </div>

      </div>

      <div className="login-right">

        <div className="login-form-wrapper">

          <div className="mobile-brand">
            <div className="brand-logo">T</div>
            <span>TCD Platform</span>
          </div>

          <div className="login-heading">
            <h2>Welcome back</h2>
            <p>Sign in to continue to your account.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <label>Select account type</label>

            <div className="role-options">

              {roles.map((role) => {
                const Icon = role.icon;

                return (
                  <button
                    key={role.id}
                    type="button"
                    className={`role-option ${
                      loginAs === role.id ? "active" : ""
                    }`}
                    onClick={() => setLoginAs(role.id)}
                  >
                    <Icon size={22} />

                    <span>
                      <strong>{role.label}</strong>
                      <small>{role.description}</small>
                    </span>
                  </button>
                );
              })}

            </div>

            <div className="form-field">
              <label htmlFor="email">Email address</label>

              <div className="input-wrapper">
                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>

              <div className="input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>
              </div>
            </div>

            <button
              className="login-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}

              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <p className="login-security">
            <LockKeyhole size={14} />
            Your account is protected with secure authentication.
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;
