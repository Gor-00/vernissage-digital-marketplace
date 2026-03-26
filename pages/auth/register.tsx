import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="mx-auto w-full max-w-md py-8 md:py-12">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-7">
        <h1 className="text-2xl font-bold">Register</h1>
        <form className="mt-5 space-y-4">
          <input
            type="text"
            placeholder="Full name"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2.5 outline-none transition focus:border-zinc-500"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2.5 outline-none transition focus:border-zinc-500"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2.5 outline-none transition focus:border-zinc-500"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-white transition hover:bg-zinc-800"
          >
            Create account
          </button>
        </form>
        <p className="mt-4 text-sm text-zinc-600">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium hover:underline">
            Login
          </Link>
        </p>
      </section>
    </div>
  );
}
