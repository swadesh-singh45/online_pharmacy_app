function Footer() {
  return (
    <footer className="bg-lite  pt-4 pb-2 mt-5">
      <div className="container">
        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Online Pharmacy</h5>
            <p className="small text-mute">
              Order medicines online and get quick delivery at your doorstep.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-2 mb-3">
            <h6 className="fw-bold">Company</h6>
            <ul className="list-unstyled small gap-3">
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
            </ul>
          </div>

          <div className="col-md-2 mb-3">
            <h6 className="fw-bold">Services</h6>
            <ul className="list-unstyled small">
              <li>Order Medicines</li>
              <li>Health Products</li>
              <li>Upload Prescription</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Contact</h6>
            <p className="small mb-1">📍 India</p>
            <p className="small mb-1">📧 support@onlinepharmacy.com</p>
            <p className="small">📞 +91 98765 43210</p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center small text-muted">
          © 2026 Online Pharmacy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
