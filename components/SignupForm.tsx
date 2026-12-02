
"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">

      <h2 className="mb-2 text-2xl font-bold text-[#0B2D6B]">
        Create Your Account
      </h2>

      <p className="mb-8 text-gray-600">
        Join Kampora and make student life easier.
      </p>

      <form className="space-y-5">

        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#10B981]"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#10B981]"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-700">
            University
          </label>
          <input
            type="text"
            placeholder="Enter your university"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#10B981]"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-700">
            Password
          </label>

          <div className="flex items-center rounded-lg border border-gray-300 focus-within:border-[#10B981]">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              className="w-full px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="px-4 text-gray-500 hover:text-[#0B2D6B]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 9 7 9 7a13 13 0 0 1-2.1 2.8" />
                  <path d="M6.2 6.2C3.7 7.8 2 12 2 12s4 7 10 7a9 9 0 0 0 4-.9" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[#10B981] py-3 font-semibold text-white hover:bg-emerald-600"
        >
          Create Account
        </button>

            </form>

      <p className="mt-6 text-center text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#0B2D6B] hover:text-[#10B981]"
        >
          Log in
        </Link>
      </p>

    </div>
  );
}
