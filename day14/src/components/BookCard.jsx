
// to display one Book information
export default function BookCard({cover, title, author, category, price, description}) {
    return <div className="border border-black p-3 d-inline-block m-2 align-top" style={{width: "30%", minWidth: "280px", verticalAlign: "top"}}>
        <img
            src={cover}
            width={120}
            height={180}
            className="mb-2"
            style={{objectFit: "contain"}}
            alt={`${title} book cover`}
        />
        <h4>{title}</h4>
        <div>by {author}</div>
        <div>Category: {category}</div>
        <div className="fw-bold">Price: Rs.{price}/-</div>
        <p className="mt-2 mb-0">{description}</p>
    </div>
}
