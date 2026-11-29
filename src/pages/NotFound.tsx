import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function NotFound() {
  const { user } = useAuth();
  const home = user?.role === "admin" ? "/admin" : user ? "/pos" : "/login";

  return (
    <div className="grid min-h-screen place-items-center bg-page p-6 text-center text-white">
      <div>
        <p className="font-display text-7xl font-bold text-gold">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Page not found</h1>
        <p className="mt-2 text-gray-400">
          The page you are looking for doesn't exist.
        </p>
        <Link
          to={home}
          className="mt-6 inline-block rounded-lg bg-gold px-6 py-3 font-semibold text-black transition hover:bg-gold-dark"
        >
          Go back
        </Link>
      </div>
    </div>
  );
}
