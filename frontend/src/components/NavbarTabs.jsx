export default function NavbarTabs({ page, setPage }) {
  return (
    <ul className="nav nav-tabs mb-4">
      <li className="nav-item">
        <button
          className={`nav-link ${page === "add" ? "active" : ""}`}
          onClick={() => setPage("add")}
        >
          Add Item
        </button>
      </li>

      <li className="nav-item">
        <button
          className={`nav-link ${page === "list" ? "active" : ""}`}
          onClick={() => setPage("list")}
        >
          Daftar Item
        </button>
      </li>
    </ul>
  );
}
