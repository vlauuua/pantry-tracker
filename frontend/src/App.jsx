import { useState, useEffect } from "react";
import ItemForm from "./itemForm";
import NavbarTabs from "./components/NavbarTabs";
import AlertMessage from "./components/AlertMessage";
import ItemList from "./components/ItemList";
import EditPopup from "./components/EditPopup";
import "./styles.css";

function App() {
  const [page, setPage] = useState("add");
  const [items, setItems] = useState([]);
  const [alertMsg, setAlertMsg] = useState("");
  const [editingItem, setEditingItem] = useState(null);

  function showAlert(msg) {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(""), 3000);
  }

  function fetchItems() {
    fetch("http://localhost/pantry-tracker/backend/api/getItems.php")
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(() => showAlert("Tidak bisa menghubungi server"));
  }

  useEffect(() => {
    if (page === "list") fetchItems();
  }, [page]);

  function addItemToBackend(item) {
    fetch("http://localhost/pantry-tracker/backend/api/addItem.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    })
      .then(res => res.json())
      .then(result => {
        if (result.status === "success") showAlert("Item berhasil ditambahkan!");
      });
  }

  function handleDelete(id) {
    if (!window.confirm("Hapus item ini?")) return;

    fetch("http://localhost/pantry-tracker/backend/api/deleteItem.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    })
      .then(res => res.json())
      .then(result => {
        if (result.status === "success") {
          setItems(prev => prev.filter(i => i.id !== id));
          showAlert("Item berhasil dihapus!");
        }
      });
  }

  function handleUpdate(item) {
    fetch("http://localhost/pantry-tracker/backend/api/updateItem.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    })
      .then(res => res.json())
      .then(result => {
        if (result.status === "success") {
          showAlert("Item berhasil diperbarui!");
          setEditingItem(null);
          fetchItems();
        }
      });
  }

  return (
    <div className="app-container">
      <h2 className="text-center mb-4">Pantry Tracker</h2>

      <AlertMessage message={alertMsg} />

      <NavbarTabs page={page} setPage={setPage} />

      {page === "add" && <ItemForm onAdd={addItemToBackend} />}

      {page === "list" && (
        <>
          <ItemList 
            items={items} 
            onEdit={setEditingItem} 
            onDelete={handleDelete} 
          />

          {editingItem && (
            <EditPopup 
              item={editingItem}
              setItem={setEditingItem}
              onSave={handleUpdate}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
