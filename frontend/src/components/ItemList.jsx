export default function ItemList({ items, onEdit, onDelete }) {

  function getExpireColor(date) {
    const today = new Date();
    const exp = new Date(date);
    const diff = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));

    if (diff < 5) return "expire-red";
    if (diff < 10) return "expire-yellow";
    return "expire-green";
  }

  return (
    <table className="table table-striped table-hover mt-3 text-center">
      <thead>
        <tr>
          <th>Nama</th>
          <th>Kategori</th>
          <th>Jumlah</th>
          <th>Expire</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody>
        {items.map(item => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>{item.category}</td>
            <td>{item.quantity}</td>
            <td className={getExpireColor(item.expire_date)}>
              {item.expire_date}
            </td>
            <td>
              <button 
                className="btn btn-outline-warning btn-sm me-2"
                onClick={() => onEdit(item)}
              >
                Edit
              </button>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => onDelete(item.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
