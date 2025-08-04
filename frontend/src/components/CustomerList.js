import React, { useState, useEffect } from "react";
import axios from "axios";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch customers from backend
  useEffect(() => {
    const fetchCustomers = async () => {
        try {
          const res = await axios.get("http://localhost:5000/api/customers?limit=5");
          console.log("Full API Response:", res);          // check entire axios response
          console.log("res.data:", res.data);              // check outer layer
          console.log("res.data.data:", res.data.data);    // check data object
          console.log("Customers array:", res.data.data.customers); // check array
          setCustomers(res.data.data.customers || []);
        } catch (err) {
          console.error("Error fetching customers:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchCustomers();
  }, []);

  // Filter customers by name or email
  const filteredCustomers = customers.filter((c) =>
    `${c.first_name} ${c.last_name}`.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading customers...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Customer List</h2>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "15px", padding: "8px", width: "300px" }}
      />

      <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Order Count</th>
          </tr>
        </thead>
        <tbody>
          {filteredCustomers.map((c) => (
            <tr key={c.id}>
              <td>{c.first_name} {c.last_name}</td>
              <td>{c.email}</td>
              <td>
                <CustomerOrderCount customerId={c.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Subcomponent to fetch order count for each customer
const CustomerOrderCount = ({ customerId }) => {
  const [count, setCount] = useState("...");

  useEffect(() => {
    const fetchOrderCount = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/customers/${customerId}`);
        setCount(res.data.data.orderCount);
      } catch (err) {
        console.error(`Error fetching order count for customer ${customerId}:`, err);
        setCount("Error");
      }
    };
    fetchOrderCount();
  }, [customerId]);

  return <>{count}</>;
};

export default CustomerList;

