import { useState } from "react";
import "./index.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await response.json();

      if (data.docs.length === 0) {
        setError("No books found.");
      } else {
        setBooks(data.docs.slice(0, 10));
      }
    } catch (err) {
      setError("Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center mt-10 p-4">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">📚 Book Finder</h1>

      <div className="flex justify-center mb-4">
        <input
          type="text"
          placeholder="Enter book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className="border border-gray-300 rounded-l-md p-2 w-64 outline-none"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {loading && (
        <div className="animate-spin border-4 border-gray-200 border-t-blue-500 rounded-full w-10 h-10 mx-auto my-6"></div>
      )}

      {error && (
        <div className="bg-red-500 text-white p-2 rounded-md w-80 mx-auto my-4">
          {error}
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {books.map((book, index) => (
          <div
            key={index}
            className="w-44 bg-white shadow-md rounded-lg p-2 transition hover:scale-105"
          >
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg?default=false`}
                alt={book.title}
                className="rounded-md w-full h-60 object-cover"
                onError={(e) =>
                  (e.target.src =
                    "https://via.placeholder.com/150x250?text=No+Image")
                }
              />
            ) : (
              <div className="w-full h-60 bg-gray-200 flex items-center justify-center text-gray-500 rounded-md">
                No Image
              </div>
            )}
            <h3 className="text-base font-semibold mt-2">{book.title}</h3>
            <p className="text-sm text-gray-600">
              {book.author_name
                ? book.author_name.join(", ")
                : "Unknown Author"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
