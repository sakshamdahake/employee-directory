export default function EmployeeTable({ employees, onEdit, onDelete }) {
  if (!employees || employees.length === 0) {
    return <div className="text-gray-500 mt-4">No employees found.</div>;
  }

  return (
    <table className="w-full border border-gray-200 rounded-lg overflow-hidden bg-white">
      <thead className="bg-gray-50 text-sm font-medium text-gray-700">
        <tr>
          <th className="p-3">Name</th>
          <th className="p-3">Email</th>
          <th className="p-3">Department</th>
          <th className="p-3">Role</th>
          <th className="p-3">Salary</th>
          <th className="p-3">Action</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((e) => (
          <tr key={e.id} className="border-t hover:bg-gray-50">
            <td className="p-3">{e.name}</td>
            <td className="p-3">{e.email}</td>
            <td className="p-3">{e.department}</td>
            <td className="p-3">{e.role}</td>
            <td className="p-3">{e.salary}</td>
            <td className="p-3 flex gap-3">
              <button className="text-blue-600 hover:underline" onClick={() => onEdit(e)}>
                Edit
              </button>
              <button className="text-red-600 hover:underline" onClick={() => onDelete(e.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
