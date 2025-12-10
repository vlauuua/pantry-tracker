export default function EditPopup({ item, setItem, onSave }) {
  function handleChange(e) {
    setItem(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(item);
  }

  return (
    <div className="edit-overlay">
      <div className="edit-box-popup">
        <h5>Edit Item</h5>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            className="form-control mb-2"
            value={item.name}
            onChange={handleChange}
          />

          <input
            name="category"
            className="form-control mb-2"
            value={item.category}
            onChange={handleChange}
          />

          <input
            name="quantity"
            type="number"
            className="form-control mb-2"
            value={item.quantity}
            onChange={handleChange}
          />

          <input
            name="expire_date"
            type="date"
            className="form-control mb-2"
            value={item.expire_date}
            onChange={handleChange}
          />

          <button type="submit" className="btn btn-primary me-2">
            Simpan
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={() => setItem(null)}
          >
            Batal
          </button>
        </form>
      </div>
    </div>
  );
}
