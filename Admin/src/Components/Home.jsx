import React, { useState, useEffect, useRef } from "react"; 

// Component to inject custom background animation styles and Watermark styles
const AnimatedBackgroundStyles = () => (
    // This style tag defines the keyframes for the moving gradient background
    <style>{`
        /* Define the keyframes for the continuous background gradient movement */
        @keyframes gradient-move {
            0% {
                background-position: 0% 50%;
            }
            50% {
                background-position: 100% 50%;
            }
            100% {
                background-position: 0% 50%;
            }
        }
        /* Class definition for the section background */
        .animated-gradient-bg {
            /* Using deep, dynamic colors for a sleek look */
            background: linear-gradient(135deg, #1A1A2E, #16213E, #0F3460, #1B588D, #537FE7);
            background-size: 400% 400%;
            animation: gradient-move 20s ease infinite; /* Slow, smooth motion */
        }

        /* --- Watermark Styles --- */

        /* Keyframes for diagonal scrolling motion (updated for smaller movement) */
        @keyframes watermark-scroll {
            0% {
                transform: translate(0, 0); 
            }
            /* Move just enough distance to ensure seamless repetition across the screen */
            100% {
                transform: translate(-10rem, -10rem); 
            }
        }

        .watermark-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%; /* Constrained to viewport */
            height: 100%; /* Constrained to viewport */
            overflow: hidden; /* Important to keep movement within bounds */
            pointer-events: none; 
            z-index: 1; 
            opacity: 0.1; /* Slightly higher opacity for visibility of smaller text */
            color: #ffffff; 
            font-size: 3rem; /* Smaller text size */
            font-weight: 700;
            line-height: 1.5; /* Vertical spacing */
            letter-spacing: 0.5rem; /* Horizontal spacing */
            white-space: pre-wrap; /* Allows line breaks while preserving spaces */
            transform-origin: 0% 0%;
            animation: watermark-scroll 30s linear infinite; /* Faster scroll to show movement */
            text-shadow: 0 0 5px rgba(0,0,0,0.1); 
        }
    `}</style>
);


/**
 * AdminLoginModal Component
 * This is the mandatory entry point. Close and Cancel buttons have been removed.
 */
const AdminLoginModal = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    // State to handle custom messages (replaces alert())
    const [message, setMessage] = useState(null); 
    const modalRef = useRef();

    // Only listen for the Enter key to submit the form; Escape is removed.
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "Enter") handleSubmit(e); 
        };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
        // eslint-disable-next-line
    }, []); 

    // Close on click outside is removed because the modal must remain open.
    // onClose is removed from props.

    // Handles form submission and login logic, using fetch instead of axios
    const handleSubmit = async (e) => {
        e && e.preventDefault();
        setMessage(null); // Clear previous messages

        if (!email || !password) {
            setMessage("Enter both email and password."); // Replaced alert()
            return;
        }
        
        setLoading(true);
        try {
            // Using standard fetch instead of axios for single-file deployment
            const response = await fetch("http://localhost:5000/api/admin/login", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                // store admin token separately
                localStorage.setItem("adminToken", data.token);
                localStorage.setItem("admin", JSON.stringify(data.admin));
                
                setLoading(false);
                // On successful login, redirect immediately
                window.location.href = "/admin/dashboard";
            } else {
                setLoading(false);
                // Replaced alert() with message state update
                setMessage(data.msg || "Login failed. Please check credentials.");
            }
        } catch (err) {
            setLoading(false);
            console.error("Login request error:", err);
            setMessage("Network error occurred. Could not connect to the server.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 p-4">
            <div
                ref={modalRef}
                // Making the modal surface sleek: using white background on a dark dynamic background
                className="w-full max-w-md bg-white rounded-2xl p-8 relative shadow-2xl transform transition-all duration-300 scale-100"
            >
                {/* Close Button (X) REMOVED */}

                <h3 className="text-3xl font-extrabold text-pink-700 mb-6 text-center">Admin Access</h3>
                
                {/* Display custom error/feedback message */}
                {message && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative mb-4" role="alert">
                        <span className="block sm:inline">{message}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-sm font-semibold text-gray-700 block mb-1">Email</label>
                        <input
                            autoFocus
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition duration-150"
                            type="email"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-gray-700 block mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition duration-150"
                            required
                        />
                    </div>

                    <div className="flex justify-center pt-2">
                        {/* Cancel Button REMOVED */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 rounded-xl text-white font-bold transition duration-150 shadow-lg ${
                                loading 
                                ? "bg-pink-400 cursor-not-allowed" 
                                : "bg-pink-600 hover:bg-pink-700 focus:ring-4 focus:ring-pink-300"
                            }`}
                        >
                            {loading ? "AUTHENTICATING..." : "LOGIN"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

/**
 * Home Component (Main export)
 * Renders the AdminLoginModal directly upon loading.
 */
const Home = () => {
    // handleClose logic removed as the modal must remain open until successful login.

    return (
        <>
            {/* Inject custom CSS for the animated background and watermark */}
            <AnimatedBackgroundStyles />
            
            {/* Watermark Overlay Element: fixed position, low opacity, slow infinite scroll */}
            <div className="watermark-overlay">
                {/* Repeat the name "Praveen" many more times to create a dense pattern */}
                {"Beauty Galaxies ".repeat(100)}
            </div>

            {/* Apply the custom class to the main section */}
            <section className="min-h-screen flex items-center justify-center animated-gradient-bg p-4">
                {/* The Home page now directly renders the login component */}
                <AdminLoginModal />
            </section>
        </>
    );
};

export default Home;
