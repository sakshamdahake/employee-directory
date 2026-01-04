export default function Header({ activeTab, onTabChange }) {
  const tabClass = (active) =>
    `px-4 py-2 rounded-md text-sm font-medium ${
      active ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b bg-white">
      <div className="flex gap-4 mx-auto">
        <button className={tabClass(activeTab === "lookup")} onClick={() => onTabChange("lookup")}>
          Lookup Employee
        </button>
        <button className={tabClass(activeTab === "add")} onClick={() => onTabChange("add")}>
          Add Employee
        </button>
      </div>
      <div className="text-lg font-semibold">Employee Directory</div>
    </header>
  );
}
