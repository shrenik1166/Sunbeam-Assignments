import BookCard from "./BookCard"

export default function BookList() {
    const books = [
        {
          srno: 1,
          cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
          title: "Atomic Habits",
          author: "James Clear",
          category: "Self-help",
          price: 499,
          description: "A practical guide to building good habits and breaking bad ones through small, consistent changes.",
        },
        {
          srno: 2,
          cover: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
          title: "The Alchemist",
          author: "Paulo Coelho",
          category: "Fiction",
          price: 399,
          description: "A shepherd travels from Spain to Egypt in search of treasure and discovers a journey of self-discovery.",
        },
        {
          srno: 3,
          cover: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg",
          title: "Wings of Fire",
          author: "A. P. J. Abdul Kalam",
          category: "Autobiography",
          price: 350,
          description: "The inspiring life story of former Indian president and aerospace scientist A. P. J. Abdul Kalam.",
        },
        {
          srno: 4,
          cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
          title: "The Psychology of Money",
          author: "Morgan Housel",
          category: "Finance",
          price: 450,
          description: "Timeless lessons on wealth, greed, and happiness, explained through short, accessible stories.",
        },
        {
          srno: 5,
          cover: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
          title: "Ikigai",
          author: "Héctor García and Francesc Miralles",
          category: "Self-help",
          price: 399,
          description: "An exploration of the Japanese concept of ikigai and the habits that can help people live with purpose.",
        },
        {
          srno: 6,
          cover: "https://covers.openlibrary.org/b/isbn/9788179921623-L.jpg",
          title: "The Monk Who Sold His Ferrari",
          author: "Robin Sharma",
          category: "Inspirational",
          price: 299,
          description: "A fictional tale sharing lessons on simplicity, discipline, inner peace, and a meaningful life.",
        },
        {
          srno: 7,
          cover: "https://covers.openlibrary.org/b/isbn/9781612681139-L.jpg",
          title: "Rich Dad Poor Dad",
          author: "Robert T. Kiyosaki",
          category: "Personal Finance",
          price: 499,
          description: "A perspective on money, investing, and financial education based on lessons from two father figures.",
        },
        {
          srno: 8,
          cover: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg",
          title: "To Kill a Mockingbird",
          author: "Harper Lee",
          category: "Classic Fiction",
          price: 349,
          description: "A moving novel about childhood, justice, and racial prejudice in a small Southern town.",
        },
        {
          srno: 9,
          cover: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
          title: "Sapiens",
          author: "Yuval Noah Harari",
          category: "History",
          price: 599,
          description: "A wide-ranging look at how biology and history shaped human societies and civilization.",
        },
      ]
    return <div>
        <h2>Book List</h2>
        { books.map(b => <BookCard key={b.srno} {...b} />) }
    </div>
}
