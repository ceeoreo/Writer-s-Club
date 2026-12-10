import "./BookCard.css"

export default function BookCard({title, author, pubYear=null, rank=null, description}){
    return (
        <div className="book-card">
            <h2>{title}</h2>
            <h3 className="author">{author}</h3>
            <h3>{pubYear}</h3>
            <h3>{rank}</h3>
            <p>{description}</p>`
        </div>
    )
}