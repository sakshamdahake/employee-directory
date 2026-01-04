import { useEffect, useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const t = setTimeout(() => onSearch(value), 400);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="flex items-center gap-2 mb-4">
      <input
        className="border rounded-md px-3 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Search employees by name"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button
        onClick={() => onSearch(value)}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
}
