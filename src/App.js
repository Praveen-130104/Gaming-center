import React, { useState, useEffect } from "react";
import Auth from "./components/Auth/Auth";
import Products from "./components/Products/Products";
// function App() {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState("");
//   const [products, setProducts] = useState([]);
//   const [bookings, setBookings] = useState([]);
//   const [newProduct, setNewProduct] = useState("");
//   const [slot, setSlot] = useState("");

//   const signup = async (username, password, role) => {
//     const res = await fetch("http://localhost:5000/auth/signup", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ username, password, role })
//     });
//     const data = await res.json();
//     setUser(data.user);
//     setToken(data.token);
//   };

  

//   const fetchProducts = async () => {
//     const res = await fetch("http://localhost:5000/products", {
//       headers: { Authorization: `Bearer ${token}` }
//     });
//     const data = await res.json();
//     setProducts(data);
//   };

//   const addProduct = async () => {
//     const res = await fetch("http://localhost:5000/products", {
//       method: "POST",
//       headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
//       body: JSON.stringify({ name: newProduct, price: 100 })
//     });
//     await res.json();
//     fetchProducts();
//     setNewProduct("");
//   };

//   const bookGame = async (productId) => {
//     const res = await fetch("http://localhost:5000/bookings", {
//       method: "POST",
//       headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
//       body: JSON.stringify({ productId, slot })
//     });
//     const data = await res.json();
//     setBookings([...bookings, data]);
//     setSlot("");
//   };

//   const fetchBookings = async () => {
//     const res = await fetch("http://localhost:5000/bookings", {
//       headers: { Authorization: `Bearer ${token}` }
//     });
//     const data = await res.json();
//     setBookings(data);
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Gaming Centre</h1>
//       <Signin/>
//       {!user ? (
//         <>
//           <button onClick={() => signup("admin", "1234", "Admin")}>Signup Admin</button>
//           <button onClick={() => signup("user1", "1234", "User")}>Signup User</button>
//           {/* <button onClick={() => signin("admin", "1234")}>Signin Admin</button>
//           <button onClick={() => signin("user1", "1234")}>Signin User</button> */}
//         </>
//       ) : (
//         <p>Logged in as {user.username} ({user.role})</p>
//       )}

//       {user && (
//         <>
//           <h2>Products</h2>
//           <button onClick={fetchProducts}>Load Products</button>
//           <ul>
//             {products.map(p => (
//               <li key={p.id}>
//                 {p.name} - ₹{p.price}
//                 {user.role === "User" && (
//                   <>
//                     <input value={slot} onChange={e => setSlot(e.target.value)} placeholder="Slot" />
//                     <button onClick={() => bookGame(p.id)}>Book</button>
//                   </>
//                 )}
//               </li>
//             ))}
//           </ul>

//           {user.role === "Admin" && (
//             <div>
//               <input value={newProduct} onChange={e => setNewProduct(e.target.value)} placeholder="New Product" />
//               <button onClick={addProduct}>Add Product</button>
//             </div>
//           )}

//           {user.role === "User" && (
//             <>
//               <h2>My Bookings</h2>
//               <button onClick={fetchBookings}>Load Bookings</button>
//               <ul>
//                 {bookings.map(b => (
//                   <li key={b.id}>Game: {b.productId}, Slot: {b.slot}</li>
//                 ))}
//               </ul>
//             </>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

function App() {

  const [users, setUsers] = useState([
    { username: "demo", password: "1234", role: "admin" },
    { username : "demouser" , password: "1234" , role : "user"},
  ]);
  const [isLoggedin , setIsLoggedin ] = useState(false);
  const [isAdmin , setIsAdmin ] = useState(false);
  const [booked , setBooked] = useState([{}])
  const [loggedInUsername , setLoggedInUsername ] = useState("");
  const [products, setProducts] = useState([
    { id: 1, game_name: "GTA-4", priceperhr: 120, available: true }
  ]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Alchemist-Pixel-Brew</h1>

     {!isLoggedin && <Auth users = {users} setUsers={setUsers} setIsLoggedin= {setIsLoggedin} setIsAdmin = {setIsAdmin} setLoggedInUsername = {setLoggedInUsername} />}
     {isLoggedin && <Products isAdmin={isAdmin} loggedInUsername={loggedInUsername} setIsLoggedin = {setIsLoggedin} products= {products} setProducts= {setProducts} booked = {booked} setBooked = {setBooked}  />}

    </div>
  );
}

export default App;
// export default App;
