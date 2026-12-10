import { Link } from "react-router-dom";
import "./NavBar.css"

export default function NavBar() {
    return(
        <nav>
            <Link to='/'>📝</Link>
            <Link to="/about">About</Link>
            <Link to="/find-books">Books</Link>
        </nav>

    )
}