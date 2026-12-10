import NavBar from "../NavBar";
import BookCards from "../books/BookCards";
import { useState } from "react";

export default function Books(){
    const [searchQuery, setSearchQuery] = useState("");

    const handleChange = (event) => {
        setSearchQuery(event.target.value)
    }
    return (
        <>
            <NavBar />
            <h2>Give it a try!</h2>
            <p>Get inspired by other authors</p>
            <input
                
            />
            <BookCards />
        </>
    )
}
