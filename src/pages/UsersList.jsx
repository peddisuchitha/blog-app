import React, { useEffect, useState } from "react";

export default function UsersList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingUser, setEditingUser] = useState(null);
    const [editForm, setEditForm] = useState({ name: "", email: "" });

    // ✅ Fetch all users
    const fetchUsers = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/usersx");
            const data = await res.json();
            setUsers(data);
        } catch (err) {
            console.error("Error fetching users:", err);
        } finally {
            setLoading(false);
        }
    };

    // ✅ Delete user
    const deleteUser = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;

        try {
            const res = await fetch(`http://localhost:5000/api/usersx/${id}`, {
                method: "DELETE",
            });
            const data = await res.json();
            alert(data.message);
            fetchUsers(); // refresh list
        } catch (err) {
            console.error("Error deleting user:", err);
        }
    };

    // ✅ Open edit modal
    const handleEdit = (user) => {
        setEditingUser(user);
        setEditForm({ name: user.name, email: user.email });
    };

    // ✅ Update user
    const updateUser = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:5000/api/usersx/${editingUser.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editForm),
            });
            const data = await res.json();
            alert(data.message);
            setEditingUser(null);
            fetchUsers();
        } catch (err) {
            console.error("Error updating user:", err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-start p-8 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
            <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-6">
                👥 Users List
            </h2>

            <div className="w-full max-w-4xl bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-2xl p-6">
                {loading ? (
                    <p className="text-center text-white/90 text-lg">Loading...</p>
                ) : users.length === 0 ? (
                    <p className="text-center text-white/90 text-lg">No users found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-white">
                            <thead className="bg-white/30 text-indigo-800 font-semibold">
                                <tr>
                                    <th className="border border-white/40 p-3 rounded-tl-xl">ID</th>
                                    <th className="border border-white/40 p-3">Name</th>
                                    <th className="border border-white/40 p-3">Email</th>
                                    <th className="border border-white/40 p-3 rounded-tr-xl">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u, index) => (
                                    <tr
                                        key={u.id}
                                        className={`text-center transition-all duration-300 ${index % 2 === 0
                                                ? "bg-white/20 hover:bg-white/30"
                                                : "bg-white/10 hover:bg-white/20"
                                            }`}
                                    >
                                        <td className="border border-white/30 p-3">{u.id}</td>
                                        <td className="border border-white/30 p-3 font-semibold">{u.name}</td>
                                        <td className="border border-white/30 p-3">{u.email}</td>
                                        <td className="border border-white/30 p-3 space-x-2">
                                            <button
                                                onClick={() => handleEdit(u)}
                                                className="bg-yellow-400 text-black px-3 py-1 rounded-md font-medium hover:bg-yellow-500 transition-all"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => deleteUser(u.id)}
                                                className="bg-red-500 text-white px-3 py-1 rounded-md font-medium hover:bg-red-600 transition-all"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ✏️ Edit Modal */}
            {editingUser && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 shadow-2xl w-96 animate-fadeIn">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800">
                            Edit User
                        </h3>
                        <form onSubmit={updateUser} className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={editForm.name}
                                    onChange={(e) =>
                                        setEditForm({ ...editForm, name: e.target.value })
                                    }
                                    className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-indigo-400"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={editForm.email}
                                    onChange={(e) =>
                                        setEditForm({ ...editForm, email: e.target.value })
                                    }
                                    className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-indigo-400"
                                    required
                                />
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setEditingUser(null)}
                                    className="bg-gray-300 px-3 py-1.5 rounded-md hover:bg-gray-400 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-all"
                                >
                                    Update
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
