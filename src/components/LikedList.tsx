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

type BookTypeProp = {
  favList: bookList[];
};

function LikedList({ favList }: BookTypeProp) {
  return favList.length >= 1 ? (
    <div className="bg-blue-200 mt-5 min-h-1/4 rounded-md">
      <ul className="p-4 flex flex-col gap-2">
        <p className="text-gray-600 text-center font-bold mb-2">Liked Songs</p>
        {favList.map((fav) => (
          <li
            key={fav.id}
            className="flex bg-gray-600 p-4 rounded-md gap-4 items-center relative"
          >
            <div>
              <img className="w-6" src={fav.image} alt="" />
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-sm">{fav.title}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  ) : (
    <h1 className="text-center mt-8 font-semibold">No Liked Songs!</h1>
  );
}

export default LikedList;
