import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await API.post("/users/register", form);
            //navigate("/");
            //-----------------
            toast.success("Registration successful! 🎉", {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
            setTimeout(() => navigate("/"), 3000); // Wait for toast before redirect
            //-----------------

        } catch (err) {
            setError(err.response?.data?.error || "Registration failed");
            //-----------------
            const errorMsg = err.response?.data?.error || "Registration failed ❌";
            toast.error(errorMsg, {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
            //-----------------
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gradient-to-br from-green-400 via-emerald-500 to-teal-500 relative overflow-hidden">
            <ToastContainer />
            {/* Decorative blurred circles */}
            <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

            {/* Glassmorphism card */}
            <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96 border border-white/30">
                <h2 className="text-3xl font-bold mb-6 text-center text-white drop-shadow-md">
                    Create Account ✨
                </h2>

                {error && (
                    <p className="text-red-300 bg-red-900/40 p-2 rounded-md text-center mb-3">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                        type="text"
                        placeholder="Full Name"
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full p-3 rounded-md bg-white/70 focus:bg-white outline-none border-none placeholder-gray-500"
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email Address"
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full p-3 rounded-md bg-white/70 focus:bg-white outline-none border-none placeholder-gray-500"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="w-full p-3 rounded-md bg-white/70 focus:bg-white outline-none border-none placeholder-gray-500"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-md font-semibold transition-all duration-200"
                    >
                        Register
                    </button>
                </form>

                <p className="mt-6 text-center text-white/90">
                    Already have an account?{" "}
                    <Link
                        to="/"
                        className="font-semibold text-yellow-300 hover:text-yellow-400 underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
