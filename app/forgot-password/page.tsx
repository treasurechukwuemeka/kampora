
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-6 py-12">

      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <h2 className="mb-2 text-2xl font-bold text-[#0B2D6B]">
          Forgot Your Password?
        </h2>

        <p className="mb-8 text-gray-600">
          Don't worry. Enter the email address associated with your Kampora
          account. We'll help you reset your password.
        </p>

        <form className="space-y-5">

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your registered email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#10B981]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#10B981] py-3 font-semibold text-white transition-colors hover:bg-emerald-600"
          >
            Reset Password
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#0B2D6B] hover:text-[#10B981]"
          >
            Log in
          </Link>
        </p>

      </div>

    </main>
  );
}
