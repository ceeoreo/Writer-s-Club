export default function Quote({quote, book, author}) {
  return (
    <>
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      <p className="author">{author}, <cite>{book}</cite></p>
    </>
  )
}