import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function StudentForm({ student, onClose }) {
  const isEdit = !!student;

  const [form, setForm] = useState({
    name: student?.name || "",
    email: student?.email || "",
    age: student?.age || "",
    course: student?.course || "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isEdit) {
        await api.put(`/students/${student.id}`, form);
        toast.success("Student updated");
      } else {
        await api.post("/students", form);
        toast.success("Student added");
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white w-full max-w-md sm:max-w-lg rounded-2xl shadow-2xl p-5 sm:p-6 animate-fadeIn">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-lg sm:text-xl font-semibold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
            {isEdit ? "Edit Student" : "Add New Student"}
          </h3>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-lg"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["name", "email", "age", "course"].map((field) => (
              <div key={field} className="flex flex-col">
                <label className="text-sm font-medium text-gray-600 mb-1 capitalize">
                  {field}
                </label>

                <input
                  type={field === "age" ? "number" : "text"}
                  value={form[field]}
                  onChange={(e) =>
                    setForm({ ...form, [field]: e.target.value })
                  }
                  placeholder={`Enter ${field}`}
                  required
                  className="border border-gray-300 rounded-xl px-3 py-2 text-sm sm:text-base focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
                />
              </div>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-500 text-sm bg-red-50 p-2 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end pt-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition"
            >
              {loading ? "Saving..." : isEdit ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
