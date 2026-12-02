export default function BookCard({title, author, pubYear, blurb}){
    return (
        <>
          <h2>{title}</h2>
        	<h3>{author}</h3>
					<h3>{pubYear}</h3>
					<p>{blurb}</p>
        </>
    )
}