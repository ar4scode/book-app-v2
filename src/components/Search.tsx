import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import books from "../constants/mockData.js"; // ✅ import original list

type Book = {
  id: string;
  author: string;
  country: string;
  image: string;
  language: string;
  link: string;
  pages: number;
  title: string;
  year: number;
};

type BookTypesProp = {
  bookList: Book[];
  setBookList: React.Dispatch<React.SetStateAction<Book[]>>;
};

function Search({ setBookList }: BookTypesProp) {
  const [search, setSearch] = useState("");

  const handleSearchClick = (): void => {
    if (search.trim() === "") {
      // ✅ reset full list when input is empty
      setBookList(books);
    } else {
      const filteredBySearch = books.filter((book: Book) =>
        book.title.toLowerCase().includes(search.toLowerCase())
      );
      setBookList(filteredBySearch);
    }
  };

  return (
    <div className="flex">
      <input
        type="text"
        className="bg-blue-300 mt-8 p-2 rounded-bl-md rounded-tl-md w-70 placeholder:text-gray-800 text-gray-800"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        onClick={handleSearchClick}
        className="bg-blue-300 p-2 mt-8 rounded-br-md rounded-tr-md text-gray-800 hover:opacity-80 duration-200 cursor-pointer"
      >
        <FaSearch />
      </button>
    </div>
  );
}

export default Search;
