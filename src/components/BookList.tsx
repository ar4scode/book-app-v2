import { useState } from "react";
import books from "../constants/mockData.js";
import { FaHeart } from "react-icons/fa";

type bookList = {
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

function BookList() {
  const [bookList, setBookList] = useState<bookList[]>(books);
  const [FavList, setFavList] = useState<bookList[]>([]);

  const handleFavList = (book: bookList) => {
    // setBookList((prevBookList) =>
    //   prevBookList.filter((book) => book.id !== id)
    // );

    const alreadyFav = FavList.some((fav) => fav.id === book.id);
    if (!alreadyFav) {
      setFavList([...FavList, book]);
    } else {
      setFavList(FavList.filter((fav) => fav.id !== book.id));
    }
  };

  return (
    <div>
      <ul className="flex flex-col gap-3 mt-5">
        {bookList.map((book) => {
          return (
            <li
              key={book.id}
              className="flex bg-gray-600 p-4 rounded-md gap-4 items-center relative"
            >
              <div>
                <img className="w-12" src={book.image} alt="" />
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-semibold">{book.title}</p>
                <p className="text-sm">{book.author}</p>
                <p className="text-gray-400 text-sm">
                  {book.language}{" "}
                  <span className="pl-3">{book.pages} Pages</span>
                </p>
              </div>

              <button
                className="absolute right-3 top-3"
                onClick={() => handleFavList(book)}
              >
                {FavList.some((fav) => fav.id === book.id) ? (
                  <FaHeart className="text-xl text-[rgb(240,4,4)]" />
                ) : (
                  <FaHeart className="text-xl text-[rgb(255,255,255)]" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default BookList;
