import MedicineCard from "../components/MedicineCard";
import "./home.css";

function Home() {
  const medicines = [
    { id: 1, title: "Paracetamol 500mg", price: 5.0, image: "/images/paracetamol.jpeg" },
    { id: 2, title: "Vitamin C 500mg", price: 12.5, image: "images/vitaminC.jpeg" },
    { id: 3, title: "Ibuprofen 400mg", price: 8.2, image: "images/Amoxicillin.jpeg" },
    { id: 4, title: "Amoxicillin 250mg", price: 15.0, image: "images/Ibuprofen.jpeg" },
    { id: 5, title: "Cetirizine 10mg", price: 4.5, image: "images/Cetzine.jpeg" },
    { id: 6, title: "Metformin 500mg", price: 6.0, image: "images/Metformion.jpeg"},
    { id: 7, title: "Azithromycin 500mg", price: 11.0, image:"images/Azithromycin.jpeg" },
    { id: 8, title: "Pantoprazole 40mg", price: 9.0, image: "images/Pantoprazole.jpeg" }
  ];

  return (
    <>
      {/* HERO SECTION */}
      <div className="container mt-4">
        <div className="hero-box p-4 d-flex justify-content-between align-items-center flex-wrap">
          <div className="hero-text">
            <h3>Quick Delivery to Your Doorstep</h3>
            <p className="text-muted">
              Upload your prescription and get medicines delivered within 2 hours.
            </p>
            <button className="btn btn-primary me-2">Upload Prescription</button>
            <button className="btn btn-outline-secondary">Browse Categories</button>
          </div>

          <div className="hero-img-box">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
              alt="Delivery"
              className="hero-img"
            />
          </div>
        </div>
      </div>

      {/* POPULAR MEDICINES */}
      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5>Popular Medicines</h5>
          <span className="text-primary">View All</span>
        </div>

        <div className="row">
          {medicines.map((item) => (
            <div className="col-md-3 mb-4" key={item.id}>
              <MedicineCard item={item} />
            </div>
          ))}
        </div>
      </div>


      {/* SERVICES SECTION */}
<div className="container my-5">
  <div className="row text-center">
    <div className="col-md-3 mb-3">
      <div className="service-box p-3">
        <h6>💊 Genuine Medicines</h6>
        <p className="text-muted small">
          100% original & verified medicines
        </p>
      </div>
    </div>

    <div className="col-md-3 mb-3">
      <div className="service-box p-3">
        <h6>🚚 Quick Delivery</h6>
        <p className="text-muted small">
          Get medicines within 2 hours
        </p>
      </div>
    </div>

    <div className="col-md-3 mb-3">
      <div className="service-box p-3">
        <h6>📄 Prescription Upload</h6>
        <p className="text-muted small">
          Upload prescription easily
        </p>
      </div>
    </div>

    <div className="col-md-3 mb-3">
      <div className="service-box p-3">
        <h6>💰 Affordable Prices</h6>
        <p className="text-muted small">
          Best prices on medicines
        </p>
      </div>
    </div>
  </div>
</div>

    </>
  );
}

export default Home;
