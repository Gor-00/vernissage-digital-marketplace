import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md py-8 md:py-12">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-7">
        <h1 className="text-2xl font-bold">Login</h1>
        <form className="mt-5 space-y-4">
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
          <button type="submit" className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-white hover:bg-zinc-800">
            Sign in
          </button>
        </form>
        <p className="mt-4 text-sm text-zinc-600">
          No account?{" "}
          <Link href="/auth/register" className="font-medium hover:underline">
            Register here
          </Link>
        </p>
      </section>
    </div>
  );
}
