import BookCard from "./BookCard";
import './TopBooks.css'
const topBooks = [
	{
		id: 156,
		title: "Title",
		author: "Author",
		rank: 1,
		description: "This is a short sentence describing the NYT Bestselling book" 
	},
	{
		id: 157,
		title: "Title",
		author: "Author",
		rank: 2,
		description: "This is a short sentence describing the NYT Bestselling book" 
	},
	{
		id: 158,
		title: "Title",
		author: "Author",
		rank: 3,
		description: "This is a short sentence describing the NYT Bestselling book" 
	},
	{
		id: 159,
		title: "Title",
		author: "Author",
		rank: 4,
		description: "This is a short sentence describing the NYT Bestselling book" 
	},
	{
		id: 160,
		title: "Title",
		author: "Author",
		rank: 5,
		description: "This is a short sentence describing the NYT Bestselling book" 
	},
	{
		id: 161,
		title: "Title",
		author: "Author",
		rank: 6,
		description: "This is a short sentence describing the NYT Bestselling book" 
	}
]

export default function TopBooks(){
    return(
        <div className="top-books">
				{topBooks.map((topBook) =>
					<BookCard 
						key={topBook.id}
						title={topBook.title}
						author={topBook.author}
						// rank={topBook.rank}
						description={topBook.description}
					/>
					// if (book.rank <= 5){
					// 	<BookCard 
					// 		key={book.id}
					// 		title={book.title}
					// 		author={book.author}
					// 		rank={book.rank}
					// 		description={book.description}
					// 	/>
					// }
				)

				}
        </div>
    )
}