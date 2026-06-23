function Navbar({ streak }) {
  return (
    <nav className="navbar">
      <h1>AI Study Assistant</h1>
      <p>🔥 Study Streak: {streak}</p>
    </nav>
  );
}

export default Navbar;