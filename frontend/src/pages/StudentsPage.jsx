import { useState, useEffect } from "react";
import api from "../api/axios";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

export default function StudentsPage({ onLogout }) {
  const [students, setStudents] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await api.get("/students", {
        params: { page, pageSize: 10, search: search || undefined },
      });
      const data = res.data.data;
      setStudents(data.items);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, search]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/students/${id}`);
      toast.success("Student deleted");
      fetchStudents();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  const handleEdit = (student) => {
    setEditStudent(student);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditStudent(null);
    fetchStudents();
  };

  const handleLogoutClick = () => {
    toast.success("Logged out successfully");
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onLogout={handleLogoutClick} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row sm:justify-end sm:items-center gap-4 mb-5">
          <button
            onClick={() => setShowForm(true)}
            className="w-full sm:w-auto bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 active:scale-95 transition"
          >
            + Add Student
          </button>
        </div>

        <div className="mb-5">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full border border-gray-300 px-4 py-2.5 rounded-xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
          />
        </div>

        <div className="mb-6">
          {loading ? (
            <div className="text-center py-8 text-gray-500">
              Loading students...
            </div>
          ) : (
            <StudentTable
              students={students}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
          >
            ← Prev
          </button>

          <span className="text-sm text-gray-600">
            Page <span className="font-medium">{page}</span> of{" "}
            <span className="font-medium">{totalPages}</span>
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
          >
            Next →
          </button>
        </div>
      </div>

      {showForm && (
        <StudentForm student={editStudent} onClose={handleFormClose} />
      )}
    </div>
  );
}
