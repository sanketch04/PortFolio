import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function AdminLoginPage({ onLogin, onBackHome }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const success = onLogin(password);

    if (success) {
      setError("");
      return;
    }

    setError("Incorrect admin password. Please try again.");
  }

  return (
    <div className="section-shell flex min-h-screen items-center justify-center py-10">
      <motion.div
        className="surface w-full max-w-md overflow-hidden rounded-[2rem]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div
          className="h-28"
          style={{
            background:
              "linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(249, 115, 22, 0.18))",
          }}
        />
        <div className="p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div
                className="rounded-2xl p-3"
                style={{ background: "var(--brand-soft)", color: "var(--brand)" }}
              >
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-muted">Private Access</p>
                <h1 className="mt-2 font-display text-2xl font-bold">Admin Sign In</h1>
                <p className="mt-2 text-sm text-muted">
                  Enter your password to manage profile details, skills, resume, and projects.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onBackHome}
              className="rounded-full border px-3 py-2 text-sm text-muted transition hover:text-[var(--text)]"
              style={{ borderColor: "var(--line)" }}
            >
              Home
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm text-muted">Password</span>
              <div className="relative">
                <LockKeyhole
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  size={18}
                />
                <input
                  className="input px-11"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter admin password"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-[var(--text)]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            {error ? <p className="text-sm text-orange-400">{error}</p> : null}

            <button
              type="submit"
              className="w-full rounded-2xl px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, var(--brand), #7dd3fc)" }}
            >
              Sign In
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
