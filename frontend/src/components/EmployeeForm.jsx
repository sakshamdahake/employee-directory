import { useEffect, useState } from "react";

export default function EmployeeForm({
  onSubmit,
  initialData,
  onCancel,
  loading = false,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    salary: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        email: initialData.email || "",
        department: initialData.department || "",
        role: initialData.role || "",
        salary: initialData.salary || "",
      });
    } else {
      setForm({
        name: "",
        email: "",
        department: "",
        role: "",
        salary: "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, salary: Number(form.salary) });
  };

  return (
    <form className="bg-white p-6 rounded-lg shadow-md max-w-xl" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <input name="name" value={form.name} onChange={handleChange}
          placeholder="Full name" className="border px-3 py-2 rounded-md" required />

        <input name="email" type="email" value={form.email} onChange={handleChange}
          placeholder="Email address" className="border px-3 py-2 rounded-md" required />

        <input name="department" value={form.department} onChange={handleChange}
          placeholder="Department" className="border px-3 py-2 rounded-md" required />

        <input name="role" value={form.role} onChange={handleChange}
          placeholder="Role" className="border px-3 py-2 rounded-md" required />

        <input name="salary" type="number" value={form.salary} onChange={handleChange}
          placeholder="Salary" className="border px-3 py-2 rounded-md col-span-2" required />
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 rounded-md text-white ${
            loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {initialData ? "Update Employee" : "Add Employee"}
        </button>

        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border rounded-md"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
