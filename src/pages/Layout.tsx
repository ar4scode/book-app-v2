import BookList from "../components/BookList";
import Header from "../components/Header";
import LikedList from "../components/LikedList";
import Search from "../components/Search.js";
import books from "../constants/mockData.js";
import { useState } from "react";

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

function Layout() {
  const [bookList, setBookList] = useState<bookList[]>(books);
  const [favList, setFavList] = useState<bookList[]>([]);

  const handleFavList = (book: bookList) => {
    const alreadyFav = favList.some((fav) => fav.id === book.id);
    if (!alreadyFav) {
      setFavList([...favList, book]);
    } else {
      setFavList(favList.filter((fav) => fav.id !== book.id));
    }
  };

  return (
    <>
      <Header />
      <Search bookList={bookList} setBookList={setBookList} />
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <BookList
            bookList={bookList}
            handleFavList={handleFavList}
            favList={favList}
          />
        </div>
        <div className="col-span-1">
          <LikedList favList={favList} />
        </div>
      </div>
    </>
  );
}

export default Layout;
