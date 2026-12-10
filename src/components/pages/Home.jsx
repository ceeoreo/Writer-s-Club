import NavBar from "../NavBar";
import TopBooks from "../books/TopBooks";
import Quotes from "../quotes/Quotes";
import "./Home.css"

export default function Home() {
    return (
        <>
        <NavBar />
        <div className="header">
            <h1>Writer's Club</h1> 
            <p>The one stop shop for readers who want to write</p>
            <button> Learn More </button>
        </div>
        <div className="nyt-bs">
            <h2>New York Time's Best Sellers</h2>
            <p>Check out what's trending today</p>
            <TopBooks />
        </div>
        <Quotes />
        </>
    )
}