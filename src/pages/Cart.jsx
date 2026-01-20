import { useState } from "react";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Paracetamol 500mg",
      price: 50,
      qty: 2,
      image: "https://via.placeholder.com/80",
    },
    {
      id: 2,
      name: "Vitamin C Tablets",
      price: 120,
      qty: 1,
      image: "https://via.placeholder.com/80",
    },
  ]);

  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container py-5">
      <h3 className="mb-4">My Cart</h3>

      <div className="row">
        {/* Cart Items */}
        <div className="col-md-8">
          {cartItems.length === 0 && (
            <div className="alert alert-info">
              Your cart is empty
            </div>
          )}

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card mb-3 shadow-sm border-0"
            >
              <div className="card-body d-flex align-items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  width="80"
                  className="me-3"
                />

                <div className="flex-grow-1">
                  <h6 className="mb-1">{item.name}</h6>
                  <p className="mb-0 text-success fw-bold">
                    ₹{item.price}
                  </p>
                </div>

                {/* Quantity */}
                <div className="d-flex align-items-center me-3">
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => decreaseQty(item.id)}
                  >
                    <FaMinus />
                  </button>

                  <span className="mx-2 fw-bold">
                    {item.qty}
                  </span>

                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => increaseQty(item.id)}
                  >
                    <FaPlus />
                  </button>
                </div>

                {/* Remove */}
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeItem(item.id)}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5>Order Summary</h5>
              <hr />

              <div className="d-flex justify-content-between">
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>

              <button
                className="btn btn-primary w-100 mt-3"
                disabled={cartItems.length === 0}
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
