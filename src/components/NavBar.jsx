import { Link } from "react-router-dom";

export default function NavBar() {
    return(
        <nav>
            <Link to='/'>📝</Link>
            <Link to="/about">About</Link>
            <Link to="/tryitout">Try It Out!</Link>
        </nav>

    )
}