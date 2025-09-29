import React, { useState, useEffect } from "react";
import Food from "../../foodimage";
import Footer from "../footer/footer";
import { useHistory, useLocation } from "react-router-dom";
import Header from "../header/header";
import { addTocart, getTotals } from "../cart/cartslice";
import { useDispatch, useSelector } from "react-redux";

function Alldish() {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const [detail, setDetail] = useState([]);
  const cart = useSelector((state) => state.cart);

  // Parse query params
  const query = new URLSearchParams(location.search);
  const id = query.get("id");
  const searchTerm = query.get("search")?.toLowerCase() || "";

  useEffect(() => {
    let data = [];

    if (id) {
      // Case 1: If "id" is present, show that dish
      data = Food.filter((ele) => ele.titleId == id);
    } else if (searchTerm) {
      // Case 2: If "search" is present, filter by title
      data = Food.filter((ele) =>
        ele.title.toLowerCase().includes(searchTerm)
      );
    } else {
      // Case 3: If no query, show all
      data = Food;
    }

    setDetail(data);
  }, [id, searchTerm]);

  useEffect(() => {
    dispatch(getTotals());
  }, [cart, dispatch]);

  function detailed(id) {
    history.push(`/singledish?id=${id}`);
  }

  function order() {
    history.push("/cart");
  }

  function AddtoCart(ele) {
    dispatch(addTocart(ele));
  }

  return (
    <div className="sfp-bg">
      <Header />

      <div className="All-dish-card">
        {detail.length > 0 ? (
          detail.map((ele) => (
            <div key={ele.id} className="Perslide">
              <img
                src={ele.url}
                alt={ele.title}
                onClick={() => detailed(ele.id)}
              />
              <p>
                {ele.title} [{ele.quantity}]
              </p>
              <span style={{ display: "block" }}>₹{ele.rate}</span>
              <button className="slide-cart-button" onClick={order}>
                Order
              </button>{" "}
              <button
                className="slide-cart-button"
                onClick={() => AddtoCart(ele)}
              >
                +Add toCart
              </button>
            </div>
          ))
        ) : (
          <p style={{ 
                textAlign: "center", 
                marginTop: "20px", 
                color: "white",   // <-- make it visible
                fontSize: "18px"  // optional, make it bigger
            }}>
            No dishes found {searchTerm && `for "${searchTerm}"`}
          </p>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Alldish;