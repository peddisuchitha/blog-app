import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditPost() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await API.get("/posts");
                const post = res.data.find((p) => p.id === Number(id));

                if (post) {
                    setTitle(post.title);
                    setContent(post.content);
                    //toast.dismiss();
                    toast.info("Post loaded successfully ✨", {
                        position: "top-center",
                        autoClose: 2000,
                        theme: "colored",
                    });
                } else {
                    toast.error("Post not found!", {
                        position: "top-center",
                        autoClose: 3000,
                        theme: "colored",
                    });
                    navigate("/dashboard");
                }
            } catch (error) {
                console.error("Error fetching post:", error);
                toast.error("Failed to load post. Please try again.", {
                    position: "top-center",
                    autoClose: 3000,
                    theme: "colored",
                });
            }
        };

        fetchPost();
    }, [id, navigate]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await API.put(`/posts/${id}`, { title, content });
            toast.success("Post updated successfully! 🎉", {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
            setTimeout(() => navigate("/dashboard"), 3000);
        } catch (error) {
            console.error("Error updating post:", error);
            toast.error(
                error.response?.data?.error || "Failed to update post. Try again.",
                {
                    position: "top-center",
                    autoClose: 3000,
                    theme: "colored",
                }
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 relative overflow-hidden p-6">
            {/* Decorative blurred circles */}
            <div className="absolute top-20 left-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-16 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

            {/* Edit Post Card */}
            <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl p-8 w-full max-w-lg z-10">
                <h2 className="text-3xl font-bold mb-6 text-center text-white drop-shadow-md">
                    Edit Your Post ✏️
                </h2>

                <form onSubmit={handleUpdate} className="space-y-5">
                    <input
                        type="text"
                        placeholder="Post Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-3 rounded-md bg-white/70 focus:bg-white outline-none border-none placeholder-gray-500"
                        required
                    />
                    <textarea
                        placeholder="Write your post content..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full p-3 rounded-md bg-white/70 focus:bg-white outline-none border-none placeholder-gray-500 h-36 resize-none"
                        required
                    />

                    <div className="flex justify-between items-center">
                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-4 py-2 rounded-md transition-all duration-200"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-5 py-2.5 rounded-md shadow-md transition-all duration-200"
                        >
                            Update Post
                        </button>
                    </div>
                </form>
            </div>

            {/* Toast Container */}
            <ToastContainer />
        </div>
    );
}
