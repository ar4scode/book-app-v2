import arasLogo from "../assets/arascode.png";

function Header() {
  return (
    <div className="flex justify-between bg-gray-800 p-4 rounded-md">
      <h1 className="text-2xl font-bold">Book App</h1>
      <div className="flex items-center gap-2">
        <p className="text-purple-500">Ar4sCode | </p>
        <a href="https://arascode.ir">arascode.ir</a>
        <img className="w-7" src={arasLogo} alt="aras azizi logo" />
      </div>
    </div>
  );
}

export default Header;
