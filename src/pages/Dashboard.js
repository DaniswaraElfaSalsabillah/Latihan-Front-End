import React, { useEffect, useState } from "react";
import { Button, Table, Alert } from "react-bootstrap";
import api from "../api/api";
import FormModal from "../components/FormModal";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: "", variant: "" });

  // Fetch data dari backend
  const fetchData = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await api.get("/items", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = Array.isArray(res.data) ? res.data : [];
      setItems(result);
    } catch (err) {
      console.error("Gagal fetch data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Tambah Data
  const handleAdd = async (formData) => {
    const token = localStorage.getItem("token");
    try {
      await api.post("/items", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAlert({ show: true, message: "✅ Data berhasil ditambahkan!", variant: "success" });
      setShowModal(false);
      fetchData();
    } catch (err) {
      setAlert({ show: true, message: "❌ Gagal menambahkan data", variant: "danger" });
    }
  };

  // Edit Data
  const handleEdit = async (formData) => {
    const token = localStorage.getItem("token");
    try {
      await api.put(`/items/${editItem.id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAlert({ show: true, message: "✅ Data berhasil diperbarui!", variant: "success" });
      setShowModal(false);
      fetchData();
    } catch (err) {
      setAlert({ show: true, message: "❌ Gagal update data", variant: "danger" });
    }
  };

  // Hapus Data
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin hapus data ini?")) return;
    const token = localStorage.getItem("token");
    try {
      await api.delete(`/items/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAlert({ show: true, message: "🗑️ Data berhasil dihapus!", variant: "warning" });
      fetchData();
    } catch (err) {
      setAlert({ show: true, message: "❌ Gagal menghapus data", variant: "danger" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="container mt-4">
      <h3>Dashboard</h3>

      {alert.show && (
        <Alert
          variant={alert.variant}
          onClose={() => setAlert({ show: false })}
          dismissible
          className="mt-3"
        >
          {alert.message}
        </Alert>
      )}

      <div className="d-flex justify-content-end mb-3">
        <Button variant="primary" onClick={() => { setEditItem(null); setShowModal(true); }}>
          + Tambah Data
        </Button>
        <Button variant="secondary" className="ms-2" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <Table bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Judul</th>
            <th>Deskripsi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                Belum ada data
              </td>
            </tr>
          ) : (
            items.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => { setEditItem(item); setShowModal(true); }}
                  >
                    Edit
                  </Button>{" "}
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <FormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={editItem ? handleEdit : handleAdd}
        item={editItem}
      />
    </div>
  );
}

export default Dashboard;
