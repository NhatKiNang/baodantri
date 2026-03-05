const Header = () => {
  return (
    <header className="bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-red-500">AI NEWS</h1>

        <nav className="flex gap-6 text-sm">
          <a href="#">Home</a>
          <a href="#">Trending</a>
          <a href="#">Technology</a>
          <a href="#">AI</a>
        </nav>

        <input
          placeholder="Search news..."
          className="px-3 py-1 rounded text-black"
        />
      </div>
    </header>
  );
};

export default Header;
