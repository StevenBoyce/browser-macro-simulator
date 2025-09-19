import Link from "next/link";

const NavBar = () => {
  return (
    <nav className="flex justify-between items-center bg-white border-b border-gray-300 px-4 py-2">
      <div className="flex items-center space-x-4">
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          Home
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-green-600">
        Moba Sim
      </h1>
      
      <div className="flex items-center space-x-4">
        <Link href="/" className="text-blue-600 hover:text-blue-800">
          Game
        </Link>
        <div>
          <img
            src="/icon/gear.png"
            style={{ height: "40px", cursor: "pointer" }}
            alt="Settings"
          />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
