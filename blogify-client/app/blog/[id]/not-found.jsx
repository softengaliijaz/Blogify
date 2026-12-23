import Link from "next/link";

export default function BlogNotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 text-center">
      <h1 className="text-3xl font-bold text-zinc-900">Blog not found</h1>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-medium text-blue-600 hover:underline"
      >
        Back to home
      </Link>
    </div>
  );
}
