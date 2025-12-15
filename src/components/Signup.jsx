import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

const Signup = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: ""
    });

    // --- Country Code Data and State ---
    const countryCodes = [
        { name: 'IN', code: '+91', flag: '🇮🇳' },
        { name: 'US', code: '+1', flag: '🇺🇸' },
        { name: 'UK', code: '+44', flag: '🇬🇧' },
    ];
    const [countryCode, setCountryCode] = useState(countryCodes[0].code); // Default to India

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate(); // Initialize navigate

    // Handle input changes
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData({ ...formData, [id]: value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const fullPhoneNumber = `${countryCode}${formData.phone}`;

            await addDoc(collection(db, "users"), {
                ...formData,
                phone: fullPhoneNumber, // Save the full number
            });

            setMessage("Account created successfully!");
            setFormData({ firstName: "", lastName: "", email: "", password: "", phone: "" });

            setTimeout(() => {
                navigate("/login"); // Adjust path to your login route
            }, 2000);

        } catch (error) {
            console.error("Error adding document: ", error);
            setMessage("Failed to create account. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white font-sans text-gray-800 flex justify-center items-start py-8 sm:py-6">
            <div className="container mx-auto p-4 sm:p-8 max-w-7xl">
                <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
                    Signup Page
                </h1>

                <div className="mb-6 text-left">
                    <h2 className="text-2xl font-bold tracking-wider text-gray-700">
                        CREATE ACCOUNT
                    </h2>
                </div>

                <div className="bg-gray-50 p-6 sm:p-8 shadow-md rounded-lg">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-gray-600 mb-2">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    id="firstName"
                                    placeholder="First Name"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-gray-600 mb-2">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    id="lastName"
                                    placeholder="Last Name"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-600 mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                                    required
                                />
                            </div>

                            {/* --- MODIFIED Phone Number Field --- */}
                            <div className="md:col-span-2">
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-600 mb-2">
                                    Phone Number
                                </label>
                                <div className="flex">
                                    <select
                                        value={countryCode}
                                        onChange={(e) => setCountryCode(e.target.value)}
                                        className="bg-gray-100 border border-r-0 border-gray-300 rounded-l-md px-3 text-sm focus:outline-none"
                                        aria-label="Country Code"
                                    >
                                        {countryCodes.map(country => (
                                            <option key={country.name} value={country.code}>
                                                {country.flag} {country.code}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="tel"
                                        id="phone"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <button
                                type="submit"
                                className="bg-[#E47C4B] text-white cursor-pointer font-bold py-3 px-10 rounded-md hover:bg-[#d86b3a] transition-colors duration-300 disabled:opacity-50"
                                disabled={loading}
                            >
                                {loading ? "Creating..." : "Create Account"}
                            </button>
                        </div>

                        {message && (
                            <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;