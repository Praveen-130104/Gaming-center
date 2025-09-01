import React, { useState } from "react";

function Products({ isAdmin, loggedInUsername , setIsLoggedin , products , setProducts , setBooked , booked }) {
  
  const [newGameName, setNewGameName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  // Booking a product
  const handleBook = (product) => {
    if (!product.available) {
      alert("Product not available");
      return;
    }

    const timeslot = prompt("Enter timeslot (starting time, e.g., 10:00 AM):");
    if (!timeslot) return;

    const booking = {
      username: loggedInUsername,
      game_name: product.game_name,
      date: new Date().toLocaleString(),
      timeslot: timeslot
    };


    setBooked([...booked, booking]);

    // Mark product as unavailable
    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, available: false } : p
      )
    );

    alert(`${product.game_name} booked successfully for ${timeslot}!`);
  };

  // Admin functions
  const handleAdd = () => {
    if (!newGameName || !newPrice) return;

    const newProduct = {
      id: products.length + 1,
      game_name: newGameName,
      priceperhr: parseInt(newPrice),
      available: true,
    };
    setProducts([...products, newProduct]);
    setNewGameName("");
    setNewPrice("");
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleUpdate = (id) => {
    const updatedName = prompt("Enter new game name:");
    const updatedPrice = prompt("Enter new price:");
    setProducts(
      products.map((p) =>
        p.id === id
          ? { ...p, game_name: updatedName, priceperhr: parseInt(updatedPrice) }
          : p
      )
    );
  };

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <b>{product.game_name}</b> - ₹{product.priceperhr}/hr -{" "}
            {product.available ? "Available" : "Booked"}{" "}
            {!isAdmin && product.available && (
              <button onClick={() => handleBook(product)}>Book</button>
            )}
            {isAdmin && (
              <>
                <button onClick={() => handleUpdate(product.id)}>Edit</button>
                <button onClick={() => handleDelete(product.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {isAdmin && (
        <>
          <div>
            <h3>Add Product</h3>
            <input
              type="text"
              placeholder="Game Name"
              value={newGameName}
              onChange={(e) => setNewGameName(e.target.value)}
            />
            <input
              type="number"
              placeholder="Price per hour"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
            />
            <button onClick={handleAdd}>Add</button>
          </div>

          <div>
            <h3>Booked List</h3>
            {booked.length === 0 ? (
              <p>No bookings yet</p>
            ) : (
              <ul>
                {booked.map((b, index) => 
                    b.username && (
                        <li key={index}>
                        {b.username} booked <b>{b.game_name}</b> at {b.timeslot} ({b.date})
                        </li>
                    )
                    )}

              </ul>
            )}
          </div>
          
        </>
      )}
      <div>
          <button onClick={() => setIsLoggedin(false)}>Logout</button>
        </div>
      
    </div>
  );
}

export default Products;
