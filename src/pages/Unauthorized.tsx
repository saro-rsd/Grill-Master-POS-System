import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Unauthorized() {
  const { user } = useAuth();
  const home = user?.role === "admin" ? "/admin" : user ? "/pos" : "/login";

  return (
    <div className="grid min-h-screen place-items-center bg-page p-6 text-center text-white">
      <div>
        <p className="font-display text-7xl font-bold text-gold">403</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Access denied</h1>
        <p className="mt-2 text-gray-400">
          You don't have permission to open this page.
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
