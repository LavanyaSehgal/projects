function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h1>TechStore</h1>

      <div>
        🛒 Cart ({cartCount})
      </div>
    </nav>
  );
}

export default Navbar;