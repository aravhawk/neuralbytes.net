import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 – Page not found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-900 px-6 text-center text-white">
      <h1 className="text-3xl font-bold">404 – Page not found</h1>
      <a className="underline underline-offset-4" href="/">
        Back to NeuralBytes
      </a>
    </main>
  );
}
