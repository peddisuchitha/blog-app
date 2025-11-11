import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <nav className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center shadow-md">
            <h1
                onClick={() => navigate("/dashboard")}
                className="text-xl font-semibold cursor-pointer"
            >
                📝 My Blog
            </h1>
            <div className="flex items-center gap-4">
                {token ? (
                    <>                      

                        <span
                            onClick={() => navigate("/dashboard")}
                            className="text-sm underline cursor-pointer hover:text-yellow-300 transition-colors"
                        >
                            Hi, {user?.name}
                        </span>

                        <Link
                            to="/all-posts"
                            className="bg-yellow-400 px-3 py-1 rounded-md text-blue-900 hover:bg-yellow-500 text-sm"
                        >
                            📝 View All Posts
                        </Link>                        {/* 👇 New Link to UsersList page */}
                        <Link
                            to="/usersx"
                            className="bg-yellow-400 px-3 py-1 rounded-md text-blue-900 hover:bg-yellow-500 text-sm flex items-center gap-1"
                        >
                            <span role="img" aria-label="users">🧑‍🤝‍🧑</span>
                            <span>Users</span>
                        </Link>

                        

                        <Link
                            to="/add"
                            className="bg-green-500 px-3 py-1 rounded-md hover:bg-green-600 text-sm"
                        >
                            + Add Post
                        </Link>
                        <button
                            onClick={logout}
                            className="bg-red-500 px-3 py-1 rounded-md hover:bg-red-600 text-sm"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link
                            to="/"
                            className="bg-white text-blue-700 px-3 py-1 rounded-md text-sm hover:bg-gray-100"
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            className="bg-green-500 px-3 py-1 rounded-md text-sm hover:bg-green-600"
                        >
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}
