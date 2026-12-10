import BookCard from "./BookCard";

export default function BookCards({ books }) {

    return (
				<div>
					{books.map((book) => 
						<BookCard
							key={book.id}
							title={book.title}
							author={book.author}
							pubYear={book.pubYear}
							blurb={book.description}
						/>
					)}
				</div>
    )
}