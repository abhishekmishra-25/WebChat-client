import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, MessageCircle, Lock, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't sign you in. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-app font-body">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-brand-600 via-brand-500 to-brand-400 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-between p-14 text-white w-full">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl2 bg-white/15 flex items-center justify-center backdrop-blur">
              <MessageCircle size={22} strokeWidth={2.4} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Web Chat
            </span>
          </div>

          <div className="max-w-md">
            <h1 className="font-display font-bold text-4xl leading-tight mb-4">
              Conversations that keep up with you.
            </h1>
            <p className="text-white/80 text-base leading-relaxed">
              Real-time messaging, presence, and typing indicators — all in
              one clean workspace built for teams that move fast.
            </p>
          </div>

          <div className="flex items-center gap-4 text-white/70 text-sm">
            <span>Instant delivery</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>Online presence</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>Private by design</span>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm animate-fadeInUp">
          <div className="lg:hidden flex items-center gap-2 mb-10 justify-center">
            <div className="h-9 w-9 rounded-xl2 bg-brand-500 flex items-center justify-center text-white">
              <MessageCircle size={18} />
            </div>
            <span className="font-display font-bold text-lg text-ink">
              Web Chat
            </span>
          </div>

          <h2 className="font-display font-semibold text-2xl text-ink mb-1">
            Welcome back
          </h2>
          <p className="text-ink-muted text-sm mb-8">
            Sign in to pick up where you left off.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink-muted mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-muted mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-surface text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink-muted"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-accent-coral text-xs bg-accent-coral/10 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-medium text-sm shadow-bubble transition disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="text-center text-sm text-ink-muted mt-8">
            New here?{" "}
            <Link to="/register" className="text-brand-500 font-medium hover:text-brand-600">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
