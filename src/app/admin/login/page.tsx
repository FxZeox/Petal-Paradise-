'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
      const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

      if (email === adminEmail && password === adminPassword) {
        localStorage.setItem('adminToken', adminPassword);
        router.push('/admin');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#10203a,#18375f,#0f1c31)] p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(108,166,221,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(216,177,91,0.16),transparent_24%)]" />
      <div className="relative w-full max-w-sm">
        <div className="rounded-[30px] bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,28,49,0.28)] backdrop-blur sm:p-7">
          <div className="text-center">
            <Image
              src="/brand-images/logo"
              alt="Petal Paradise logo"
              width={64}
              height={64}
              className="mx-auto h-16 w-16 object-contain"
              unoptimized
            />
            <h1 className="mt-3 font-display text-3xl font-semibold text-slate-900">
              Petal Paradise
            </h1>
            <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-slate-500">Admin Login</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            {error && (
              <div className="rounded-2xl bg-red-50 p-3 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs font-semibold text-slate-600">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                disabled={loading}
                className="w-full rounded-2xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-[#d8b15b] focus:ring-2 focus:ring-[#d8b15b]/20 disabled:bg-slate-50"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="password" className="block text-xs font-semibold text-slate-600">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
                className="w-full rounded-2xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-[#d8b15b] focus:ring-2 focus:ring-[#d8b15b]/20 disabled:bg-slate-50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[linear-gradient(135deg,#1f4f88,#d8b15b)] py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white shadow-[0_16px_32px_rgba(31,79,136,0.22)] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-[#1f4f88] transition-colors hover:text-[#b9872e]"
            >
              Back to Store
            </Link>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-white/12 p-3 text-center text-xs text-white/80 backdrop-blur-sm">
          <p>Use your admin credentials to access the dashboard</p>
        </div>
      </div>
    </main>
  );
}
