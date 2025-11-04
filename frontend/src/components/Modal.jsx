import axios from "axios";
import { useState, useEffect } from "react";

export default function Modal({ isOpen, onClose, mode, refreshClients, editClient }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("Inactive");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (mode === "Edit" && editClient) {
      setName(editClient.name || "");
      setEmail(editClient.email || "");
      setJob(editClient.job || "");
      setPrice(editClient.price || "");
      setStatus(editClient.status ? "Active" : "Inactive");
    } else {
      resetForm();
    }
  }, [mode, editClient, isOpen]);

  const handleSubmit = async (e) => { 
    e.preventDefault();
    setLoading(true);

    try {
      const clientData = {
        name,
        email,
        job,
        price: parseFloat(price) || 0,
        status: status === "Active"
      };

      if (mode === "Edit" && editClient) {
        await axios.put(`http://localhost:1414/client/${editClient.id}`, clientData);
      } else {
        await axios.post('http://localhost:1414/client', clientData);
      }

      onClose();
      resetForm();
      
      if (refreshClients) {
        refreshClients();
      }

    } catch (error) {
      console.error("Error saving client:", error);
      alert("Error saving client. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setJob("");
    setPrice("");
    setStatus("Inactive");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <dialog id="modal" className="modal" open={isOpen}>
      <div className="modal-box">
        <h3 className="font-bold text-lg mb-4">
          {mode === "Edit" ? "Edit Client" : "Add New Client"}
        </h3>
        <button
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          onClick={handleClose}
          disabled={loading}
        >
          ✕
        </button>
        
        <form onSubmit={handleSubmit}>
          <label className="input input-bordered flex items-center gap-2 mb-4">
            Name
            <input
              type="text"
              className="grow"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
            />
          </label>
          
          <label className="input input-bordered flex items-center gap-2 mb-4">
            Email
            <input
              type="email"
              className="grow"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </label>
          
          <label className="input input-bordered flex items-center gap-2 mb-4">
            Job
            <input
              type="text"
              className="grow"
              value={job}
              onChange={(e) => setJob(e.target.value)}
              required
              disabled={loading}
            />
          </label>
          
          <div className="flex mb-6 justify-between gap-4">
            <label className="input input-bordered flex items-center gap-2 flex-1">
              Price
              <input
                type="number"
                className="grow"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                disabled={loading}
              />
            </label>
            
            <select
              className="select select-bordered flex-1"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={loading}
            >
              <option value="Inactive">Inactive</option>
              <option value="Active">Active</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary w-full"
            disabled={loading}
          >
            {loading ? (
              <span className="loading loading-spinner"></span>
            ) : mode === "Edit" ? "Save Changes" : "Add Client"}
          </button>
        </form>
      </div>
      
      <form method="dialog" className="modal-backdrop">
        <button onClick={handleClose} disabled={loading}>close</button>
      </form>
    </dialog>
  );
}