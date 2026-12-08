import { NavLink } from "react-router-dom";
import logo from "../assets/BSSiteLogo.png";

// Header Component for navigation to all pages

export default function Header() {
  return (
    <header>
      <img src={logo} alt="Site Logo with Initials 'BS'" className="logo" />
      <nav className="main-menu">
        <ul>
          <li>
            <NavLink to="/home">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/experience">Experience</NavLink>
          </li>
          <li>
            <NavLink to="/demo">Demo</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
