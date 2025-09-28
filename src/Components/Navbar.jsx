import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css"; // optional styling


function Navbar() {

  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div ><img src="https://miro.medium.com/v2/resize:fit:572/0*KgNXU3tz-AOj2k4b.png" alt="" className="logo"/></div>
      <ul>
        <li>
          <NavLink to="/" end>Home</NavLink>
        </li>
        <li>
          <NavLink to="/products">Products</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
        <li>
          <NavLink to="/jobs">Jobs</NavLink>
        </li>
      </ul>
      <button className="btn" onClick={() =>{ navigate('/about',{replace:true})}}>Get Started</button>
    </nav>
  );
}

export default Navbar;
