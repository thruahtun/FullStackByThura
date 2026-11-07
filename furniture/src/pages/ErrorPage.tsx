import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-2 text-gray-500">Page not found</p>

      <Link to="/" className="mt-4 rounded-md bg-black px-4 py-2 text-white">
        Back Home
      </Link>
    </div>
  );
}
