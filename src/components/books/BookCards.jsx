import BookCard from "./BookCard";

const books = [
    {
			id: 123,
			title: "The Bluest Eye",
			author: "Toni Morrison",
			pubYear: 1970,
			blurb: "The Bluest Eye is the 1970 debut novel by Nobel laureate Toni Morrison, set in Lorain, Ohio, around 1940–1941. The story follows 11-year-old Black girl Pecola Breedlove, who suffers abuse, neglect, and ridicule, and prays for blue eyes in the belief that whiteness equals beauty, love, and safety."
    },
		{
			id: 124,
			title: "Beloved",
			author: "Toni Morrison",
			pubYear: 1987,
			blurb: "Beloved is a 1987 novel by Toni Morrison about Sethe, a formerly enslaved woman in post-Civil War Ohio who is haunted by the ghost of the baby daughter she killed to save from slavery. It won the 1988 Pulitzer Prize for Fiction and is the first book in Morrison's trilogy alongside Jazz and Paradise."
		},
		{
			id: 125,
			title: "Kindred",
			author: "Octavia Butler",
			pubYear: 1979,
			blurb: "Kindred (1979) is a novel by American author Octavia E. Butler that blends time travel with the conventions of a slave narrative to examine the lasting impact of American slavery on the present."
		},
		{
			id: 126,
			title: "Parable of the Sower",
			author: "Octavia Butler",
			pubYear: 1993,
			blurb: "Parable of the Sower is a 1993 post-apocalyptic dystopian novel by Octavia E. Butler, told through the 2024–2027 journal entries of 15-year-old Lauren Olamina as she flees a collapsing California and develops a new belief system called Earthseed."
		}
]

export default function BookCards() {

    return (
        <>
					{books.map((book) => 
						<BookCard
							key={book.id}
							title={book.title}
							author={book.author}
							pubYear={book.pubYear}
							blurb={book.blurb}
						/>
					)}
        </>
    )
}