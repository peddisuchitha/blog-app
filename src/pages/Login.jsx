import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post("/users/login", { email, password });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.error || "Login failed");
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
            {/* subtle animated circles */}
            <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

            {/* Glass card */}
            <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96 border border-white/30">
                <h2 className="text-3xl font-bold mb-6 text-center text-white drop-shadow-md">
                    Welcome Back 👋
                </h2>

                {error && (
                    <p className="text-red-300 bg-red-900/40 p-2 rounded-md text-center mb-3">
                        {error}
                    </p>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 rounded-md bg-white/70 focus:bg-white outline-none border-none placeholder-gray-500"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 rounded-md bg-white/70 focus:bg-white outline-none border-none placeholder-gray-500"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-md font-semibold transition-all duration-200"
                    >
                        Login
                    </button>
                </form>

                <p className="mt-6 text-center text-white/90">
                    No account?{" "}
                    <Link
                        to="/register"
                        className="font-semibold text-yellow-300 hover:text-yellow-400 underline"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
