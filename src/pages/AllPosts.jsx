import { useEffect, useState } from "react";
import API from "../api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AllPosts() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchAllPosts = async () => {
            try {
                const res = await API.get("/posts/all");
                setPosts(res.data);
                toast.success("All posts loaded successfully ✅", { autoClose: 2000 });
            } catch (err) {
                console.error(err);
                toast.error("Failed to load posts ❌");
            }
        };
        fetchAllPosts();
    }, []);

    // Color palette for post cards
    const colors = [
        "from-blue-400 to-indigo-500",
        "from-purple-400 to-pink-500",
        "from-green-400 to-emerald-500",
        "from-orange-400 to-red-500",
        "from-cyan-400 to-sky-500",
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 flex flex-col items-center">
            {/* Header with Badge */}
            <div className="flex items-center space-x-3 mb-8">
                <h1 className="text-4xl font-bold text-white drop-shadow-lg">All Blog Posts 🌍</h1>
                {posts.length > 0 && (
                    <span className="bg-red-500 text-white font-semibold rounded-full px-3 py-1 text-sm shadow-md">
                        {posts.length}
                    </span>
                )}
            </div>

            {/* Posts container */}
            <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl p-8 w-full max-w-4xl z-10">
                {posts.length === 0 ? (
                    <p className="text-center text-white/90 text-lg">No posts found.</p>
                ) : (
                    <div className="space-y-6">
                        {posts.map((p, index) => (
                            <div
                                key={p.post_id}
                                className={`bg-gradient-to-r ${colors[index % colors.length]} text-white rounded-xl p-5 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]`}
                            >
                                <h4 className="font-bold text-xl">{p.title}</h4>
                                <p className="mt-2 text-white/90">{p.content}</p>
                                {/* <p className="text-white/80 text-sm mt-3">
                                    <span className="font-semibold">Posted by:</span> {p.user_name} ({p.user_email})
                                </p> */}
                                <p className="text-white/80 text-sm mt-3 italic">
                                    ✍️ <span className="font-semibold">Posted by:</span>{" "}
                                    {p.user_name} ({p.user_email})
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <ToastContainer />
        </div>
    );
}
