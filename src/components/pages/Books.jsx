import NavBar from "../NavBar";
import { useState } from "react";
import { books } from "../books/booksData"
import BookCard from "../books/BookCard";
import "./Books.css"

export default function Books(){
    const [searchQuery, setSearchQuery] = useState("");

    const handleChange = (event) => {
        setSearchQuery(event.target.value)
    }

    const filteredBooks = books.filter((book)=> 
        book.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
    )

    return (
        <>
            <NavBar />
            <h2>Give it a try!</h2>
            <p>Get inspired by other authors</p>
            <div className="search-ds">
                <input
                    type="text"
                    placeholder="Search Book Title"
                    value={searchQuery}
                    onChange={handleChange}
                />
                {
                    filteredBooks.length === 0
                    ? (<p>No Books Found</p>)
                    : (
                        <div>
                            {
                                filteredBooks.map((book) => 
                                    <BookCard 
                                        key={book.id}
                                        title={book.title}
                                        author={book.author}
                                        pubYear={book.pubYear}
                                        description={book.description}
                                    />
                                )
                            }
                        </div>
                    )
                } 
            </div>
        </>
    )
}
