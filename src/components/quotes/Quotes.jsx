import Quote from "./Quote"

export default function Quotes(){
    const quotes = [
			{
				id: 191,
				quote: "So we beat on, boats against the current, borne back ceaselessly into the past.",
				book: "The Great Gatsby",
				author: "F. Scott Fitzgerald"
			},
			{
				id: 192,
				quote: "So it goes.",
				book: "Slaughterhouse-Five",
				author: "Kurt Vonnegut"
			},
			{
				id: 193,
				quote: "After all, tomorrow is another day.",
				book: "Gone with the Wind",
				author: "Margaret Mitchell"
			},
			{
				id: 194,
				quote: "There are few people whom I really love, and still fewer of whom I think well.",
				book: "Pride and Prejudice",
				author: "Jane Austen"
			},
			{
				id: 195,
				quote: "The past is never dead. It’s not even past.",
				book: "Requiem for a Nun",
				author: "William Faulkner"
			}
    ]

		const randomQuote = () => {
			const randomIndex = Math.floor(Math.random() * quotes.length)
			return quotes[randomIndex]
		}
		const quoteOfDay = randomQuote()

		// const randomNum = () => {
		// 	const randomIndex = Math.floor(Math.random() * quotes.length)
		// 	return 
		// }

		return (
			<>
			<div> 
				<h2>Quote of the Day</h2>
				<div>
					<Quote 
						quote={quoteOfDay.quote}
						author={quoteOfDay.author}
						book={quoteOfDay.book}
					/>
				</div>
			</div>
			</>
		)
}