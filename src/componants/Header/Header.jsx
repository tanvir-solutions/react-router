import { Link } from "react-router";
import './header.css'
const Header = () => {
  return (
    <div>
      <h1>This is header</h1>
      <nav className="flex gap-10">
        <Link className="m-10" to="/">home</Link>
   
        <Link to="/mobiles">mobiles</Link>
 
        <Link to="/laptop">laptop</Link>
      </nav>
    </div>
  );
};

export default Header;