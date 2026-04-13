import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { CLINIC_NAME } from '../utils/constants';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f4ef] px-4">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-5 h-24 w-24 rounded bg-[#f7f4ef]" />
          <h1 className="text-5xl font-semibold text-stone-900">Welcome Back</h1>
          <p className="mt-3 text-stone-600">Manage your clinic efficiently</p>
          <p className="mt-2 text-sm text-stone-400">{CLINIC_NAME}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-stone-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-[#C9A24A]"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-stone-700">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-[#C9A24A]"
            />
          </div>

          <div className="mb-5 text-right text-sm text-[#C9A24A]">Forgot Password?</div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#C9A24A] py-3 text-sm font-medium text-white"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}