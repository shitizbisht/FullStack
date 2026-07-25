import "./App.css";

function Navbar() {
  return (
    <>
      <div className="navbar">

        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
            alt="Amazon"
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