import { useState } from "react";
import Modal from "./components/Modal";
import Navbar from "./components/Navbar";
import TableList from "./components/Tablelist";
import "./App.css";

function App() {
  const [open, setOpen] = useState(false);
  const [modalMode, setModalMode] = useState("Add");
   const [editClient, setEditClient] = useState(null);

  const handleOpen = (mode, client = null) => {
    setOpen(true);
    setModalMode(mode);
    setEditClient(client)
  };
  const refreshClients = () => {
    window.location.reload();
  };

  const handleSubmit = () => {
    if (modalMode === "Add") {
      console.log("modal added");
    } else {
      console.log("modal editing");
    }
  };
  return (
    <>
      <Navbar onOpen={() => handleOpen("Add")} />
      <TableList onOpen={() => handleOpen("Edit")} />
      <Modal
        isOpen={open}
        onSubmit={handleSubmit}
        onClose={() => setOpen()}
        mode={modalMode}
        refreshClients={refreshClients}
        editClient={editClient}
      />
    </>
  );
}

export default App;
