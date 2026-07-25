import "./App.css";

function Navbar() {
  return (
    <>
<<<<<<< HEAD
      <div className="navbar">

        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
            alt="Amazon"
=======
      <div className="flex justify-center items-center h-screen" >
      <div className="bg-gray-200 w-100 p-4 rounded-3xl flex flex-col gap-5 items-center ">
        <div>
          <input

            type="text"
            placeholder="Enter Student Name"
            value={studentName}
            onChange={handleChange}
            
          className="border-2 outline-none rounded-2xl p-2"
>>>>>>> a7595c9efaa02dc010b6d25eda34996f90caeebe
          />
        </div>

        <div className="location">
          <p>Deliver to</p>
          <h4>India</h4>
        </div>

        <div className="search">
          <select>
            <option>All</option>
          </select>

          <input
            type="text"
            placeholder="Search Amazon"
          />

          <button>🔍</button>
        </div>

        <div className="language">
          🇺🇸 EN ▼
        </div>

        <div className="signin">
          <p>Hello, sign in</p>
          <h4>Account & Lists ▼</h4>
        </div>

        <div className="orders">
          <p>Returns</p>
          <h4>& Orders</h4>
        </div>

        <div className="cart">
          🛒 Cart
        </div>

      </div>

    </>
  );
}

export default Navbar;