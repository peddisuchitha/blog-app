import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Dashboard() {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();
    const hasFetched = useRef(false);

    const fetchPosts = async () => {
        try {
            const res = await API.get("/posts");
            setPosts(res.data);

            if (res.data.length > 0) {
                toast.success("Posts loaded successfully ✅", {
                    position: "top-center",
                    autoClose: 2000,
                    theme: "colored",
                });
            } else {
                toast.info("No posts found. Create your first one! ✨", {
                    position: "top-center",
                    autoClose: 2500,
                    theme: "colored",
                });
            }
        } catch (error) {
            console.error("Error fetching posts:", error);
            toast.error("Failed to load posts. Please try again.", {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this post?")) {
            try {
                await API.delete(`/posts/${id}`);
                toast.success("Post deleted successfully 🗑️", {
                    position: "top-center",
                    autoClose: 2500,
                    theme: "colored",
                });
                fetchPosts();
            } catch (error) {
                console.error("Error deleting post:", error);
                toast.error("Failed to delete post. Try again.", {
                    position: "top-center",
                    autoClose: 3000,
                    theme: "colored",
                });
            }
        }
    };

    useEffect(() => {
        if (!hasFetched.current) {
            fetchPosts();
            hasFetched.current = true;
        }
    }, []);

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col items-center p-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
            {/* 🌌 Animated background glows */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-16 right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

            {/* 🧭 Header */}
            <div className="w-full max-w-5xl flex justify-between items-center mb-10 z-10">
                <h1 className="text-4xl font-bold text-white drop-shadow-lg">
                    🌟 Your Blog Dashboard
                </h1>
            
            </div>

            {/* 📋 Posts Section */}
            <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-2xl p-8 w-full max-w-5xl z-10">
                {posts.length === 0 ? (
                    <p className="text-center text-white/90 text-lg">
                        No posts yet. Click{" "}
                        <span className="font-semibold text-yellow-300">
                            “+ Add Post”
                        </span>{" "}
                        to create your first blog post!
                    </p>
                ) : (
                    <div className="space-y-6">
                        {posts.map((p, index) => (
                            <div
                                key={p.id}
                                className={`rounded-xl p-5 shadow-md transition-all duration-300 transform hover:scale-[1.02] ${index % 2 === 0
                                        ? "bg-gradient-to-r from-white/90 to-white/80"
                                        : "bg-gradient-to-r from-purple-100/80 to-pink-100/70"
                                    }`}
                            >
                                <h4 className="font-bold text-2xl text-gray-800 mb-2">
                                    {p.title}
                                </h4>
                                <p className="text-gray-700 leading-relaxed">{p.content}</p>
                                <p className="text-gray-600 text-sm mt-3 italic">
                                    ✍️ <span className="font-semibold">Posted by:</span>{" "}
                                    {p.user_name} ({p.user_email})
                                </p>

                                <div className="mt-4 flex gap-3">
                                    <button
                                        onClick={() => navigate(`/edit/${p.id}`)}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                                    >
                                        ✏️ Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(p.id)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                                    >
                                        🗑️ Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* 🧁 Toast Notifications */}
            <ToastContainer />
        </div>
    );
}
