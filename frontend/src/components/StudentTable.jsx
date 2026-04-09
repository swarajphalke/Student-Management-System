import { useState } from "react";
import { Pencil, Trash2, X, AlertTriangle } from "lucide-react";

export default function StudentTable({ students, onEdit, onDelete }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    onDelete(selectedId);
    setShowModal(false);
    setSelectedId(null);
  };

  const cancelDelete = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  if (students.length === 0)
    return (
      <div className="text-center py-10 text-gray-500">No students found.</div>
    );

  return (
    <>
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-indigo-100 sticky top-0 z-10">
              <tr className="text-sm text-gray-700">
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Age</th>
                <th className="p-3">Course</th>
                <th className="p-3">Joined</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s, i) => (
                <tr
                  key={s.id}
                  className="border-b hover:bg-gray-50 transition duration-150"
                >
                  <td className="p-3 text-sm">{i + 1}</td>

                  <td className="p-3 font-medium text-gray-800">{s.name}</td>

                  <td className="p-3 text-gray-600 text-sm">{s.email}</td>

                  <td className="p-3 text-sm">{s.age}</td>

                  <td className="p-3">
                    <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded-lg text-xs sm:text-sm">
                      {s.course}
                    </span>
                  </td>

                  <td className="p-3 text-sm text-gray-500">
                    {new Date(s.createdDate).toLocaleDateString()}
                  </td>

                  {/* Actions */}
                  <td className="p-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => onEdit(s)}
                        className="bg-yellow-400 hover:bg-yellow-500 active:scale-90 p-2 rounded-lg transition"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDeleteClick(s.id)}
                        className="bg-red-500 hover:bg-red-600 active:scale-90 text-white p-2 rounded-lg transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white w-full max-w-sm sm:max-w-md rounded-2xl shadow-2xl p-5 sm:p-6 relative animate-fadeIn">
            <button
              onClick={cancelDelete}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>

            <div className="flex justify-center mb-4">
              <div className="bg-red-100 text-red-600 p-3 rounded-full">
                <AlertTriangle size={24} />
              </div>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-center text-gray-800 mb-2">
              Delete Student
            </h2>

            <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
              Are you sure you want to delete this student? <br />
              <span className="text-red-500 font-medium">
                This action cannot be undone.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={cancelDelete}
                className="w-full sm:w-auto flex-1 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="w-full sm:w-auto flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
