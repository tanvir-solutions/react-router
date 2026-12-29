import {  NavLink } from "react-router";
import './header.css'
const Header = () => {
  return (
    <div>
      <h1>This is header</h1>
      <nav className="flex gap-10">
        <NavLink className="m-10" to="/">home</NavLink>
   
        <NavLink to="/mobiles">mobiles</NavLink>
 
        <NavLink to="/laptop">laptop</NavLink>
        
        <NavLink to="/users">users</NavLink>


        <NavLink to="/users22">users22</NavLink>
        <NavLink to="/posts">posts</NavLink>

      </nav>
    </div>
  );
};

export default Header;