import { useState } from "react";

export default function ItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [expire, setExpire] = useState("");

  function submitForm(e) {
    e.preventDefault();

    onAdd({
      name,
      category,
      quantity,
      expire_date: expire
    });

    setName("");
    setCategory("");
    setQuantity(1);
    setExpire("");
  }

  return (
    <form onSubmit={submitForm} className="mt-3">
      <input
        className="form-control mb-3"
        placeholder="Nama Item"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-3"
        placeholder="Kategori"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        type="number"
        className="form-control mb-3"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <input
        type="date"
        className="form-control mb-3"
        value={expire}
        onChange={(e) => setExpire(e.target.value)}
      />

      <button className="btn btn-primary">Simpan</button>
    </form>
  );
}
