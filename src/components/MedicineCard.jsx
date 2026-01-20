function MedicineCard({ item }) {
  return (
    <div className="card h-100 text-center shadow-sm medicine-card">
      <img
        src={item.image || "https://via.placeholder.com/120"}
        className="card-img-top mx-auto mt-3"
        alt={item.title}
        style={{ width: "120px", height: "120px", objectFit: "contain" }}
      />
      <div className="card-body">
        <h6 className="card-title">{item.title}</h6>
        <p className="text-muted">${item.price.toFixed(2)}</p>
        <button className="btn btn-primary btn-sm w-100">Add to Cart</button>
      </div>
    </div>
  );
}

export default MedicineCard;
