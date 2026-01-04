import { useEffect, useState } from "react";
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employee";

import Header from "../components/Header";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeForm from "../components/EmployeeForm";
import SearchBar from "../components/SearchBar";
import Modal from "../components/Modal";

export default function Directory() {
  const [activeTab, setActiveTab] = useState("lookup");
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadEmployees = async (q = search) => {
    setLoading(true);
    try {
      const res = await fetchEmployees({ search: q });
      setEmployees(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "lookup") loadEmployees();
  }, [search, activeTab]);

  const handleCreate = async (data) => {
    setLoading(true);
    await createEmployee(data);
    setActiveTab("lookup");
    await loadEmployees();
  };

  const handleUpdate = async (data) => {
    setLoading(true);
    await updateEmployee(editing.id, data);
    setEditing(null);
    await loadEmployees();
  };

  const handleDelete = async (id) => {
    setLoading(true);
    await deleteEmployee(id);
    await loadEmployees();
  };

  return (
    <div>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="max-w-6xl mx-auto p-6">
        {activeTab === "lookup" && (
          <>
            <SearchBar onSearch={setSearch} />
            {loading && <div className="text-sm text-gray-500 mb-3">Loading…</div>}
            <EmployeeTable employees={employees} onEdit={setEditing} onDelete={handleDelete} />

            <Modal open={!!editing} onClose={() => setEditing(null)}>
              <EmployeeForm
                initialData={editing}
                onSubmit={handleUpdate}
                onCancel={() => setEditing(null)}
                loading={loading}
              />
            </Modal>
          </>
        )}

        {activeTab === "add" && (
          <div className="flex justify-center mt-10">
            <EmployeeForm onSubmit={handleCreate} loading={loading} />
          </div>
        )}
      </div>
    </div>
  );
}
