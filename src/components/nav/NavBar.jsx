import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
import { getUserById } from "../../services/userService";
import "./NavBar.css"

export const NavBar = ({ setIsLoggedIn }) => {
  const [user, setUser] = useState({})
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"))
    if (storedUser?.id) {
      getUserById(parseInt(storedUser.id)).then((userObj) => (
        setUser(userObj)
      ))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <div className="site-name">SynthFolio</div>
        <button 
          className={`burger-menu ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      
      <ul className={`navbar-menu ${isMenuOpen ? 'open' : ''}`}>
        <li className="nav-item"><Link to="/home" onClick={closeMenu}>Home</Link></li>
        <li className="nav-item"><Link to="/collectors" onClick={closeMenu}>Collectors</Link></li>
        <li className="nav-item"><Link to="/catalogue" onClick={closeMenu}>Synth Catalogue</Link></li>
        <li className="nav-item"><Link to="/create" onClick={closeMenu}>Create A Synth</Link></li>
        <li className="logout-nav">
          <span>
            <Link to="/home" onClick={closeMenu}>
              <img className="nav-user-img" src={user.imgUrl} alt={user.name}/>
            </Link>
          </span>
          <span className="current-user-nav">{user.name}
            <div>
              <button className="nav-logout-btn" onClick={handleLogout}>Sign Out</button>
            </div>
          </span>
        </li>
      </ul>
    </nav>
  );
};