
const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">

        <div className="text-2xl font-bold text-[var(--azure)] tracking-tight cursor-pointer">
          🔗 squeezit
        </div>

        <div className="flex items-center space-x-6">
          <a 
            href="/my-links" 
            className="text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out font-medium"
          >
            My Links
          </a>
          <a 
            href="/login" 
            className="px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-[var(--azure)] hover:bg-[var(--azure-darker)] transition duration-150 ease-in-out shadow-lg"
          >
            Login
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;