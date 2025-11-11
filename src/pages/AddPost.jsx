import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem("user")); // get logged-in user
      if (!user || !user.id) {
        toast.error("User not found. Please log in again.", {
          position: "top-center",
          autoClose: 3000,
          theme: "colored",
        });
        return;
      }

      await API.post("/posts", {
        title,
        content,
        userId: user.id,
      });

      toast.success("Post created successfully! 🎉", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
      });

      // Redirect after toast shows
      setTimeout(() => navigate("/dashboard"), 3000);
    } catch (error) {
      console.error("Error creating post:", error);
      toast.error(
        error.response?.data?.error || "Failed to create post. Try again.",
        {
          position: "top-center",
          autoClose: 3000,
          theme: "colored",
        }
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 relative overflow-hidden p-6">
      {/* Animated blurred circles */}
      <div className="absolute top-16 left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

      {/* Add Post Card */}
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl p-8 w-full max-w-lg z-10">
        <h2 className="text-3xl font-bold mb-6 text-center text-white drop-shadow-md">
          Create New Post 🌱
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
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
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2.5 rounded-md shadow-md transition-all duration-200"
            >
              Save Post
            </button>
          </div>
        </form>
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
}
