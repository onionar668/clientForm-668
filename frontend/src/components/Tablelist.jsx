import axios from "axios";
import { useEffect, useState } from "react";

export default function TableList({ onOpen, refreshClients }) {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchClients = async () => {
    try {
      const response = await axios.get("http://localhost:1414/client");
      setClients(response.data);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleDelete = async (clientId) => {
    if (!window.confirm("Are you sure you want to delete this client?")) {
      return;
    }

    setLoading(true);
    try {
      await axios.delete(`http://localhost:1414/client/${clientId}`);
      await fetchClients();
      if (refreshClients) refreshClients();
    } catch (error) {
      console.error("Error deleting client:", error);
      alert("Error deleting client. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  const handleStatusToggle = async (clientId, currentStatus) => {
    setLoading(true);
    try {
      await axios.put(`http://localhost:1414/client/${clientId}`, {
        status: !currentStatus,
      });
      await fetchClients();
      if (refreshClients) refreshClients();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Error updating status. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div className="p-4">
      
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Job</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td>{client.name}</td>
                <td>{client.email}</td>
                <td>{client.job}</td>
                <td>${client.price}</td>
                <td>
                  <button
                    onClick={() => handleStatusToggle(client.id, client.status)}
                    className={`btn rounded-full w-20 ${
                      client.status ? "btn-primary" : "btn-outline btn-primary"
                    } ${loading ? "btn-disabled" : ""}`}
                    disabled={loading}
                  >
                    {client.status ? "Active" : "Inactive"}
                  </button>
                </td>
                <td className="flex gap-2">
                  <button
                    onClick={() => onOpen("Edit", client)}
                    className="btn btn-accent btn-sm"
                    disabled={loading}
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(client.id)}
                    className="btn btn-secondary btn-sm"
                    disabled={loading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
