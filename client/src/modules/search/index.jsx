import { useState } from "react";
import "./search.css";
const categories = [
  "ID card",
  "Phone",
  "Book",
  "Keys",
  "Bag",
  "Clothing",
  "Wallet",
  "Other"
];
const sample_items = [
  {
    id: 1,
    type: "lost",
    title: "Black bag",
    category: "Bag",
    description: "backpack with key ring",
    location: "Library",
    date: "28-12-2026",
    status: "open",
    userId: 1,
  },
  {
    id: 2,
    type: "found",
    title: "Black bag",
    category: "Bag",
    description: "Found under a table",
    location: "Cafeteria",
    date: "28-12-2026",
    status: "open",
    userId: 2,
  },
  {
    id: 3,
    type: "found",
    title: "ID",
    category: "ID card",
    description: "",
    location: "Main Gate",
    date: "27-12-2026",
    status: "open",
    userId: 3,
  },
  {
    id: 4,
    type: "lost",
    title: "Samsung phone",
    category: "Phone",
    description: "Black phone with a clear case",
    location: "Computer Lab",
    date: "26-12-2026",
    status: "closed",
    userId: 4,
  },
  {
    id: 5,
    type: "found",
    title: "Scarf",
    category: "Clothing",
    description: "",
    location: "Room 204",
    date: "25-12-2026",
    status: "closed",
    userId: 2,
  },
  {
    id: 6,
    type: "lost",
    title: "keys",
    category: "Keys",
    description: "Three keys on a ring",
    location: "Room 302",
    date: "24-12-2026",
    status: "closed",
    userId: 1,
  },
  {
    id: 7,
    type: "found",
    title: "Brown wallet",
    category: "Wallet",
    description: "Small wallet",
    location: "Cafeteria",
    date: "27-12-2026",
    status: "open",
    userId: 3,
  },
];
export default function Search() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredItems = selectedCategory === "All" ? sample_items : sample_items.filter((item) => item.category === selectedCategory);
  return (
    <section className="search-page">
      <h1>Search by Category</h1>
      <div className="search-controls">
        <label htmlFor="category">Category:</label>
        <select id="category" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="All">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {selectedCategory !== "All" && (
          <button onClick={() => setSelectedCategory("All")}>Clear</button>
        )}
      </div>
      {filteredItems.length === 0 ? (
        <p className="search-empty">No Items Found</p>
      ) : (
        <ul className="search-list">
          {filteredItems.map((item) => (
            <li key={item.id} className="search-card">
              <h3>{item.title}</h3>
              <table>
                <thead>
                  <tr>
                    <th><h4>Type</h4></th>
                    <th><h4>Category</h4></th>
                    <th><h4>Status</h4></th>
                    <th><h4>Location</h4></th>
                    <th><h4>Date</h4></th>
                    <th><h4>Description</h4></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{item.type}</td>
                    <td>{item.category}</td>
                    <td>{item.status}</td>
                    <td>{item.location}</td>
                    <td>{item.date}</td>
                    <td>{item.description}</td>
                  </tr>
                </tbody>
              </table>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
