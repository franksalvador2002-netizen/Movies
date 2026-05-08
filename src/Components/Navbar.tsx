import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav
      className="bg-black text-blue-600 
      px-8 py-4 flex justify-between 
      items-center shadow-lg"
    >

      {/* LOGO */}
      <div
        className="text-2xl font-semibold 
        tracking-tight"
      >

        <Link
          to="/"
          className="hover:text-blue-400 
          transition-colors"
        >
          App Peliculas
        </Link>

      </div>

      {/* BUSCADOR */}
      <div
        className="hidden lg:flex items-center 
        text-sm gap-2 border border-gray-300 
        px-3 rounded-full"
      >

        <input
          className="py-1.5 w-full bg-transparent 
          outline-none placeholder-gray-500"
          type="text"
          placeholder="Buscar películas"
        />

      </div>

      {/* LINKS */}
      <div
        className="flex gap-8 text-lg font-medium"
      >

        <Link
          to="/"
          className="hover:text-blue-400 
          transition-colors"
        >
          Home
        </Link>

        <Link
          to="/favorites"
          className="hover:text-blue-400 
          transition-colors"
        >
          Favorites
        </Link>

      </div>

    </nav>

  );
}

export default Navbar;

