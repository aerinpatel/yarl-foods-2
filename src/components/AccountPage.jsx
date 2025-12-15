import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
    collection,
    doc,
    getDoc,
    updateDoc,
    query,
    where,
    getDocs
} from "firebase/firestore";
import {
    LayoutDashboard,
    Bell,
    Landmark,
    Wallet,
    Coins,
    ScrollText,
    History,
    MapPin,
    LogOut,
    Menu,
    Package,
    Eye,
    ChevronLeft,
    ChevronRight,
    Plus,
    X,
    User, // Added for the new sidebar link
} from "lucide-react";

// --- Reusable Input Field ---
const InputField = ({ label, placeholder, id, value, onChange }) => (
    <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-4">
        <label htmlFor={id} className="text-gray-700 font-medium text-sm">{label}</label>
        <input
            type="text"
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="md:col-span-3 w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 transition-shadow"
        />
    </div>
);

// --- Pagination Component ---
const Pagination = ({ currentPage, totalPages, onPageChange }) => (
    <div className="flex justify-center items-center gap-1 sm:gap-2 mt-8">
        <button
            className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        >
            <ChevronLeft className="w-5 h-5" />
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-md text-sm font-medium transition-colors ${currentPage === page
                    ? "bg-orange-500 text-white shadow-sm"
                    : "bg-white hover:bg-gray-100 text-gray-700"
                    }`}
            >
                {page}
            </button>
        ))}
        <button
            className="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        >
            <ChevronRight className="w-5 h-5" />
        </button>
    </div>
);

// --- Address Modal ---
const AddressModal = ({ isOpen, onClose, onSave, address }) => {
    const [form, setForm] = useState({ details: "", phone: "", pin: "", type: "Shipping", country: "" });

    useEffect(() => {
        if (address) {
            setForm({
                details: address.details || "",
                phone: address.phone || "",
                pin: address.pin || "",
                type: address.source || "Shipping", // Use source for type
                country: address.country || ""
            });
        } else {
            setForm({ details: "", phone: "", pin: "", type: "Shipping", country: "" });
        }
    }, [address, isOpen]);

    const handleSubmit = () => {
        if (!form.details || !form.phone || !form.pin || !form.country) {
            alert("Please fill in all fields");
            return;
        }
        // Save 'type' as 'source' to match the database structure
        onSave({ ...form, id: address?.id || Date.now().toString(), source: form.type });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
                <h2 className="text-xl font-bold mb-4">{address ? "Edit Address" : "Add Address"}</h2>
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Details (e.g., 1234 Main Street)"
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        className="w-full border border-gray-300 rounded p-2"
                    />
                    <input
                        type="text"
                        placeholder="Phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-gray-300 rounded p-2"
                    />
                    <input
                        type="text"
                        placeholder="PIN / Zip Code"
                        value={form.pin}
                        onChange={(e) => setForm({ ...form, pin: e.target.value })}
                        className="w-full border border-gray-300 rounded p-2"
                    />
                    <input
                        type="text"
                        placeholder="Country"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full border border-gray-300 rounded p-2"
                    />
                    <select
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="w-full border border-gray-300 rounded p-2"
                    >
                        <option value="Shipping">Shipping</option>
                        <option value="Billing">Billing</option>
                    </select>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                    <button onClick={onClose} className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200">Cancel</button>
                    <button onClick={handleSubmit} className="px-4 py-2 rounded bg-orange-500 text-white hover:bg-orange-600">Save</button>
                </div>
            </div>
        </div>
    );
};

// --- Address Card ---
const AddressCard = ({ data, handleEdit, handleDelete }) => {
    // Determine the type label. Use 'source' if 'type' is missing.
    const addressType = data.type || (data.source === "Shipping" ? "Shipping" : data.source === "Billing" ? "Billing" : "General");
    
    return (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex flex-col h-full">
            <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-gray-800">{data.source || "Address"}</h3>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${addressType === "Billing" ? "bg-blue-100 text-blue-600" : addressType === "Shipping" ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-600"}`}>
                    {addressType}
                </span>
            </div>
            <p className="text-gray-600 text-sm mb-2">📍 {data.details}</p>
            <p className="text-gray-600 text-sm mb-2">📞 {data.phone}</p>
            {/* Display PIN only if it exists */}
            {data.pin && <p className="text-gray-600 text-sm mb-2">📮 {data.pin}</p>}
            <p className="text-gray-600 text-sm mb-5">🌍 {data.country}</p>
            <div className="flex items-center gap-2 mt-auto border-t border-gray-200 pt-4">
                <button
                    onClick={() => handleEdit(data)}
                    // Allow editing if it's 'Shipping' or 'Billing'
                    disabled={!(data.source === "Shipping" || data.source === "Billing")}
                    className={`w-full text-sm font-medium py-2 px-4 rounded-md transition-colors ${data.source === "Shipping" || data.source === "Billing" ? "bg-white hover:bg-gray-100 border border-gray-200 text-gray-700" : "bg-gray-100 border border-gray-200 text-gray-400 cursor-not-allowed"}`}
                >
                    Edit
                </button>
                <button
                    onClick={() => handleDelete(data)}
                    className="w-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-sm font-medium py-2 px-4 rounded-md transition-colors"
                >
                    Remove
                </button>
            </div>
        </div>
    );
};


// --- Dashboard ---
const DashboardContent = ({ userData }) => {
    const StatCard = ({ icon, value, label }) => (
        <div className="flex items-center gap-4 p-4">
            <div className="text-orange-500">{icon}</div>
            <div>
                <p className="text-xl font-bold text-orange-600">{value}</p>
                <p className="text-sm text-gray-500">{label}</p>
            </div>
        </div>
    );

    return (
        <div>
            {/* The console.log(userData) will run, but it's better to remove it for production */}
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Hello, {userData.name}!</h1>
            <p className="text-gray-600 leading-relaxed mb-8">From your My Account Dashboard you can view recent activity and update information.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 border border-gray-200 rounded-md divide-y md:divide-y-0 md:divide-x divide-gray-200 mb-10">
                <StatCard icon={<Wallet size={40} strokeWidth={1.5} />} value={`$${userData.totalOrderValue}`} label="Total Order" />
                <StatCard icon={<Coins size={40} strokeWidth={1.5} />} value={userData.totalPoints} label="Total Points" />
                <StatCard icon={<Package size={40} strokeWidth={1.5} />} value={userData.totalOrders} label="Total Orders" />
            </div>
        </div>
    );
};


// --- Account Info Page ---
const AccountInfoPage = ({ userData, onUpdateUser }) => {
    const [isEditingEmail, setIsEditingEmail] = useState(false);
    const [isEditingPassword, setIsEditingPassword] = useState(false);
    const [isEditingName, setIsEditingName] = useState(false);

    const [email, setEmail] = useState(userData.email);
    const [password, setPassword] = useState({ current: "", new: "", confirm: "" });

    // Initialize from userData
    const [firstName, setFirstName] = useState(userData.firstName || "");
    const [lastName, setLastName] = useState(userData.lastName || "");

    const handleEmailSave = () => {
        // Pass the *entire* user object back, just with the email changed
        onUpdateUser({ ...userData, email });
        setIsEditingEmail(false);
    };

    const handlePasswordSave = () => {
        if (password.new !== password.confirm) {
            alert("New passwords do not match!");
            return;
        }
        if (password.new.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }
        // This is a simulation. Real password updates should be handled securely with Firebase Auth.
        alert("Password updated successfully (simulation).");
        setIsEditingPassword(false);
        setPassword({ current: "", new: "", confirm: "" });
    };

    const handleNameSave = () => {
        if (!firstName || !lastName) {
            alert("First and last name are required.");
            return;
        }
        const updatedUser = {
            ...userData,
            firstName,
            lastName,
            fullName: `${firstName} ${lastName}`,
            name: `${firstName} ${lastName}`, // Update 'name' as well for the dashboard
        };
        onUpdateUser(updatedUser);
        setIsEditingName(false);
    };

    return (
        <div>
            <div className="mb-10">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Account Information</h2>
                
                {/* Name Editing Section */}
                {!isEditingName ? (
                     <ul className="space-y-3 text-gray-700 list-disc list-inside">
                        <li>
                            <span className="font-semibold">Full Name:</span> {userData.fullName || "-"}
                            <button
                                onClick={() => {
                                    setFirstName(userData.firstName || ""); // Reset on edit
                                    setLastName(userData.lastName || "");  // Reset on edit
                                    setIsEditingName(true);
                                }}
                                className="text-orange-600 hover:underline text-sm ml-2"
                            >
                                Edit
                            </button>
                        </li>
                        <li><span className="font-semibold">Phone:</span> {userData.phone}</li>
                    </ul>
                ) : (
                    <div className="mt-2 space-y-2 p-4 border rounded-md bg-gray-50">
                        <label className="text-sm font-medium">First Name</label>
                        <input
                            type="text"
                            placeholder="First Name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm"
                        />
                        <label className="text-sm font-medium">Last Name</label>
                        <input
                            type="text"
                            placeholder="Last Name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm"
                        />
                        <div className="flex gap-2 pt-2">
                            <button
                                onClick={handleNameSave}
                                className="bg-orange-500 text-white text-xs font-bold py-1.5 px-3 rounded-md"
                            >
                                Save
                            </button>
                            <button
                                onClick={() => setIsEditingName(false)}
                                className="bg-gray-100 text-gray-600 text-xs font-bold py-1.5 px-3 rounded-md"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Login Details Section */}
            <div>
                {/* <h2 className="text-xl font-bold text-gray-800 mb-4">Login Details</h2> */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    
                    {/* Email Editing */}
                    {!isEditingEmail ? (
                        <div className="text-gray-700">
                            <b>Email</b>: <p>{userData.email}</p>
                            <button
                                onClick={() => {
                                    setEmail(userData.email); // Reset on edit
                                    setIsEditingEmail(true);
                                }}
                                className="text-orange-600 hover:underline text-sm mt-1 inline-block"
                            >
                                Edit
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm"
                            />
                            <div className="flex gap-2">
                                <button
                                    onClick={handleEmailSave}
                                    className="bg-orange-500 text-white text-xs font-bold py-1.5 px-3 rounded-md"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={() => setIsEditingEmail(false)}
                                    className="bg-gray-100 text-gray-600 text-xs font-bold py-1.5 px-3 rounded-md"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Password Editing */}
                    {/* {!isEditingPassword ? (
                        <div className="text-gray-700">
                            <p>Password : ••••••••</p>
                            <button
                                onClick={() => setIsEditingPassword(true)}
                                className="text-orange-600 hover:underline text-sm mt-1 inline-block"
                            >
                                Edit
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-2">
                             <label className="text-sm font-medium">New Password</label>
                            <input
                                type="password"
                                placeholder="New Password"
                                value={password.new}
                                onChange={(e) =>
                                    setPassword((p) => ({ ...p, new: e.target.value }))
                                }
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm"
                            />
                             <label className="text-sm font-medium">Confirm New Password</label>
                            <input
                                type="password"
                                placeholder="Confirm New Password"
                                value={password.confirm}
                                onChange={(e) =>
                                    setPassword((p) => ({ ...p, confirm: e.target.value }))
                                }
                                className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm"
                            />
                            <div className="flex gap-2 pt-1">
                                <button
                                    onClick={handlePasswordSave}
                                    className="bg-orange-500 text-white text-xs font-bold py-1.5 px-3 rounded-md"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={() => {
                                        setIsEditingPassword(false);
                                        setPassword({ current: "", new: "", confirm: "" });
                                    }}
                                    className="bg-gray-100 text-gray-600 text-xs font-bold py-1.5 px-3 rounded-md"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )} */}
                </div>
            </div>
        </div>
    );
};


// --- My Orders Page ---
const MyOrdersPage = ({ userId }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true); // Add loading state
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 6;

    useEffect(() => {
        const fetchOrders = async () => {
            if (!userId) return;

            setLoading(true);
            try {
                const ordersCollectionRef = collection(db, "orders");
                // Query for orders where 'userId' field matches the logged-in user's ID
                const q = query(ordersCollectionRef, where("userId", "==", userId));
                const querySnapshot = await getDocs(q);
                
                const fetchedOrders = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                
                // Sort by date, newest first
                fetchedOrders.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
                
                setOrders(fetchedOrders);
            } catch (error) {
                console.error("Error fetching orders: ", error);
            }
            setLoading(false);
        };

        fetchOrders();
    }, [userId]); // Re-run when userId is available

    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);
    const totalPages = Math.ceil(orders.length / ordersPerPage);

    if (loading) {
        return <div>Loading orders...</div>;
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h1>
            {orders.length === 0 ? (
                <p>You have not placed any orders yet.</p>
            ) : (
                <>
                    <div className="overflow-x-auto bg-white rounded-md shadow-sm">
                        <table className="w-full min-w-[700px] lg:min-w-0 text-sm text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr className="text-gray-600 font-medium">
                                    <th className="p-4">Order Number</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Amount</th>
                                    <th className="p-4">Payment Status</th>
                                    <th className="p-4">Payment Method</th>
                                    <th className="p-4">Option</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {currentOrders.map((order) => (
                                    <tr key={order.id} className="text-gray-700">
                                        <td className="p-4 font-medium">#{order.orderId || order.id}</td>
                                        <td className="p-4">
                                            {order.createdAt?.seconds ? new Date(order.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                                        </td>
                                        <td className="p-4">${(order.total || 0).toFixed(2)}</td>
                                        <td className="p-4">
                                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${order.paymentId ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                                                {order.paymentId ? "Paid" : "Pending"}
                                            </span>
                                        </td>
                                        <td className="p-4">{order.paymentMethod || 'N/A'}</td>
                                        <td className="p-4">
                                            <button className="text-gray-500 hover:text-orange-500 transition-colors cursor-pointer">
                                                <Eye size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {totalPages > 1 && (
                        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                    )}
                </>
            )}
        </div>
    );
};

// --- Refund Page ---
const RefundPage = ({ userId }) => {
    const [refunds, setRefunds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const refundsPerPage = 4;

    useEffect(() => {
        const fetchRefunds = async () => {
            if (!userId) return;
            setLoading(true);
            try {
                const userRef = doc(db, "users", userId);
                const userSnap = await getDoc(userRef);
                if (userSnap.exists()) {
                    setRefunds(userSnap.data().refunds || []);
                }
            } catch (error) {
                console.error("Error fetching refunds: ", error);
            }
            setLoading(false);
        };
        fetchRefunds();
    }, [userId]);

    const indexOfLastRefund = currentPage * refundsPerPage;
    const indexOfFirstRefund = indexOfLastRefund - refundsPerPage;
    const currentRefunds = refunds.slice(indexOfFirstRefund, indexOfLastRefund);
    const totalPages = Math.ceil(refunds.length / refundsPerPage);

    if (loading) {
        return <div>Loading refund history...</div>;
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Refund History</h1>
            {refunds.length === 0 ? (
                <p>You have no refund requests.</p>
            ) : (
                <>
                    <div className="overflow-x-auto bg-white rounded-md shadow-sm">
                        <table className="min-w-full text-sm text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr className="text-gray-600 font-medium">
                                    <th className="p-4">Order</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Reason</th>
                                    <th className="p-4">Created At</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {currentRefunds.map((refund, index) => (
                                    <tr key={index} className="text-gray-700">
                                        <td className="p-4 font-medium">{refund.order}</td>
                                        <td className="p-4">
                                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${refund.status === "Rejected" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                                                {refund.status}
                                            </span>
                                        </td>
                                        <td className="p-4 max-w-xs truncate">{refund.reason}</td>
                                        <td className="p-4">{refund.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {totalPages > 1 && (
                        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                    )}
                </>
            )}
        </div>
    );
};

// --- Saved Address Page ---
const SavedAddressPage = ({ userId }) => {
    const [addresses, setAddresses] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchAddresses = async () => {
        if (!userId) return;
        setLoading(true);
        try {
            const userRef = doc(db, "users", userId);
            const userSnap = await getDoc(userRef);
            if (userSnap.exists()) {
                const data = userSnap.data();
                // This logic correctly merges different address types
                const allAddresses = [
                    ...(data.addresses || []).map((a) => ({ ...a, source: "General", id: a.id || Date.now() })), 
                    ...(data.shippingAddresses || []).map((a) => ({ ...a, source: "Shipping", id: a.id || Date.now() })),
                    ...(data.billingAddresses || []).map((a) => ({ ...a, source: "Billing", id: a.id || Date.now() })),
                ];
                setAddresses(allAddresses);
            }
        } catch (error) {
            console.error("Error fetching addresses: ", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchAddresses();
    }, [userId]);

    const saveAddressesToFirebase = async (newAddresses) => {
        if (!userId) return;
        try {
            const userRef = doc(db, "users", userId);
            // Re-separate the addresses based on their 'source'
            const shippingAddresses = newAddresses.filter((a) => a.source === "Shipping");
            const billingAddresses = newAddresses.filter((a) => a.source === "Billing");
            const generalAddresses = newAddresses.filter((a) => a.source === "General");
            
            await updateDoc(userRef, {
                addresses: generalAddresses,
                shippingAddresses: shippingAddresses,
                billingAddresses: billingAddresses
            });
            setAddresses(newAddresses); // Update local state
        } catch (error) {
            console.error("Error saving addresses: ", error);
            alert("Could not save addresses. Please try again.");
        }
    };

    const handleAddNew = () => {
        setEditingAddress(null);
        setIsModalOpen(true);
    };

    const handleEdit = (address) => {
        if (address.source === "Shipping" || address.source === "Billing") {
            setEditingAddress(address);
            setIsModalOpen(true);
        } else {
            alert("Only Shipping and Billing addresses can be updated from here.");
        }
    };

    const handleSave = (addressData) => {
        let newAddresses;
        if (editingAddress) {
            // Update existing address
            newAddresses = addresses.map((addr) => 
                addr.id === editingAddress.id ? { ...addressData, id: editingAddress.id } : addr
            );
        } else {
            // Add new address
            newAddresses = [...addresses, { ...addressData, id: Date.now().toString() }];
        }
        saveAddressesToFirebase(newAddresses);
        setIsModalOpen(false);
        setEditingAddress(null);
    };

    const handleDelete = (addressToDelete) => {
        if (window.confirm("Are you sure you want to remove this address?")) {
            saveAddressesToFirebase(addresses.filter((a) => a.id !== addressToDelete.id));
        }
    };

    if (loading) {
        return <div>Loading addresses...</div>;
    }

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Saved Addresses</h1>
                <button 
                    onClick={handleAddNew} 
                    className="bg-orange-500 text-white font-bold py-2 px-4 rounded-md hover:bg-orange-600 transition-colors flex items-center gap-2 self-start sm:self-auto"
                >
                    <Plus size={18} /> Add New Address
                </button>
            </div>
            {addresses.length === 0 ? (
                <p>You have no saved addresses.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {addresses.map((addr) => (
                        <AddressCard key={addr.id} data={addr} handleEdit={handleEdit} handleDelete={handleDelete} />
                    ))}
                </div>
            )}
            <AddressModal 
                isOpen={isModalOpen} 
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingAddress(null);
                }} 
                onSave={handleSave} 
                address={editingAddress} 
            />
        </div>
    );
};

// --- Bank Details Page ---
const BankDetailsPage = ({ userId }) => {
    const [bankData, setBankData] = useState({ accountNumber: "", bankName: "", holderName: "", swiftCode: "", ifscCode: "", paypalEmail: "" });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBank = async () => {
            if (!userId) return;
            setLoading(true);
            try {
                const userRef = doc(db, "users", userId);
                const snap = await getDoc(userRef);
                if (snap.exists() && snap.data().bankDetails) {
                    setBankData(snap.data().bankDetails);
                }
            } catch (error) {
                console.error("Error fetching bank details: ", error);
            }
            setLoading(false);
        };
        fetchBank();
    }, [userId]);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setBankData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSave = async () => {
        if (!userId) return;
        try {
            const userRef = doc(db, "users", userId);
            await updateDoc(userRef, { bankDetails: bankData });
            alert("Bank details updated successfully!");
        } catch (error) {
            console.error("Error saving bank details: ", error);
            alert("Could not save details. Please try again.");
        }
    };

    if (loading) {
        return <div>Loading bank details...</div>
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Bank Details</h1>
            <div className="space-y-6">
                <InputField id="accountNumber" label="Bank Account Number" placeholder="Enter Bank Account Number" value={bankData.accountNumber} onChange={handleChange} />
                <InputField id="bankName" label="Bank Name" placeholder="Enter Bank Name" value={bankData.bankName} onChange={handleChange} />
                <InputField id="holderName" label="Holder Name" placeholder="Enter Bank Holder Name" value={bankData.holderName} onChange={handleChange} />
                <InputField id="swiftCode" label="Swift" placeholder="Enter Swift Code" value={bankData.swiftCode} onChange={handleChange} />
                <InputField id="ifscCode" label="IFSC" placeholder="Enter IFSC Code" value={bankData.ifscCode} onChange={handleChange} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mt-10 mb-6 pt-6 border-t">Payment Details</h2>
            <div className="space-y-6">
                <InputField id="paypalEmail" label="Paypal Email" placeholder="Enter Paypal Email" value={bankData.paypalEmail} onChange={handleChange} />
            </div>
            <div className="flex justify-end mt-8">
                <button onClick={handleSave} className="bg-orange-500 text-white font-bold py-2.5 px-8 rounded-md hover:bg-orange-600 transition-colors">Save</button>
            </div>
        </div>
    );
};

// --- Sidebar ---
const Sidebar = ({ activeLink, setActiveLink, closeSidebar, handleLogout, userData }) => {
    const navItems = [
        { name: "Dashboard", icon: LayoutDashboard },
        // This is now handled by the profile button
        // { name: "Account Details", icon: User }, 
        { name: "Bank Details", icon: Landmark },
        { name: "My Orders", icon: ScrollText },
        { name: "Refund History", icon: History },
        { name: "Saved Address", icon: MapPin },
    ];

    const handleLinkClick = (name) => {
        setActiveLink(name);
        if (closeSidebar) closeSidebar();
    };

    const userInitial = userData?.name ? userData.name.charAt(0).toUpperCase() : "U";

    return (
        <aside className="bg-white border-r border-gray-200 flex flex-col h-fit min-h-0 rounded-xl shadow-sm">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                {/* Make the entire user block a button to go to Account Details */}
                <button 
                    onClick={() => handleLinkClick("Account Details")} 
                    className="flex items-center gap-4 text-left w-full rounded-lg hover:bg-gray-50 p-2 -m-2 transition-colors"
                >
                    <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg text-white text-xl font-bold shadow-sm">{userInitial}</div>
                    <div>
                        <p className="font-semibold text-gray-800">
                            {userData?.name || userData?.phone || "User"}
                        </p>
                        <p className="text-sm text-gray-500">{userData.email}</p>
                    </div>
                </button>
                {closeSidebar && <button onClick={closeSidebar} className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"><X className="w-6 h-6 text-gray-700" /></button>}
            </div>
            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeLink === item.name;
                    return (
                        <button key={item.name} onClick={() => handleLinkClick(item.name)} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? "bg-orange-50 text-orange-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"}`}>
                            <Icon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
                            <span>{item.name}</span>
                        </button>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-gray-200">
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200">
                    <LogOut className="w-5 h-5" /> Logout
                </button>
            </div>
        </aside>
    );
};

// --- Main Account Page ---
const AccountPage = () => {
    const [activeLink, setActiveLink] = useState("Dashboard");
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [userData, setUserData] = useState(null); // Start as null
    const [userId, setUserId] = useState(null);     // Start as null
    const [loading, setLoading] = useState(true);   // Add loading state

    // Function to handle logout
    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    // --- START: MODIFIED SECTION ---
    useEffect(() => {
        // This async function fetches data from Firestore
        const fetchUserData = async (id) => {
            try {
                const userDocRef = doc(db, "users", id);
                const userSnap = await getDoc(userDocRef);

                if (userSnap.exists()) {
                    const data = userSnap.data();

                    // Set the user data from Firestore
                    setUserData({
                        // Use fullName from DB, or build it
                        name: data.fullName || `${data.firstName || ''} ${data.lastName || ''}`,
                        totalOrderValue: data.totalOrderValue || 0,
                        totalPoints: data.totalPoints || 0,
                        totalOrders: data.totalOrders || 0,
                        fullName: data.fullName || `${data.firstName || ''} ${data.lastName || ''}`,
                        firstName: data.firstName || "",
                        lastName: data.lastName || "",
                        phone: data.phone || id,
                        email: data.email || "",
                        // Add any other fields from your DB here
                        ...data // Spread the rest of the data
                    });
                } else {
                    // User ID in localStorage, but no doc in Firestore
                    console.error("No such user document!");
                    handleLogout(); // Log them out
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
                handleLogout(); // Log out on error
            } finally {
                setLoading(false); // Stop loading
            }
        };

        // Get the user ID from localStorage
        const storedUser = localStorage.getItem("userId");
        if (storedUser) {
            const user = JSON.parse(storedUser);
            // From your screenshot, the document ID is the phone number
            const id = user.uid || user.phone; 

            if (id) {
                setUserId(id);       // Set the ID for child components
                fetchUserData(id); // Fetch the user's data from Firestore
            } else {
                // No ID found in localStorage
                handleLogout();
            }
        } else {
            // Not logged in
            handleLogout();
        }
    }, []); // Empty dependency array so it only runs once on load
    // --- END: MODIFIED SECTION ---


    const handleUpdateUser = async (updatedData) => {
        if (!userId) return;

        // Optimistically update local state
        setUserData(updatedData); 

        try {
            const userRef = doc(db, "users", userId);
            
            // Create a clean object to save to Firestore
            // (Removes any 'undefined' values)
            const dataToSave = { ...updatedData };
            Object.keys(dataToSave).forEach(key => {
                if (dataToSave[key] === undefined) {
                    delete dataToSave[key];
                }
            });

            // Update Firestore
            await updateDoc(userRef, dataToSave);

            // Update localStorage with the fresh data
            // Store the ID consistently as 'uid'
            const dataToStore = { ...dataToSave, uid: userId };
            localStorage.setItem("userId", JSON.stringify(dataToStore));
            
            // alert("Profile updated successfully!"); // Optional: feedback
        } catch (error) {
            console.error("Failed to update user:", error);
            alert("Error updating profile. Please try again.");
            // Optionally, you could refetch the data here to revert
        }
    };


    // Show a loading screen while fetching data
    if (loading) {
        return (
            <div className="bg-gray-50 min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading your account...</p>
                {/* You could add a spinner here */}
            </div>
        );
    }
    
    // This should not happen if logic is correct, but it's a good safeguard
    if (!userData) {
         return (
            <div className="bg-gray-50 min-h-screen flex items-center justify-center">
                <p className="text-red-600">Could not load user data. Please try logging in again.</p>
            </div>
        );
    }

    const renderContent = () => {
        switch (activeLink) {
            case "Dashboard": return <DashboardContent userData={userData} />;
            case "Account Details": return <AccountInfoPage userData={userData} onUpdateUser={handleUpdateUser} />;
            case "Bank Details": return <BankDetailsPage userId={userId} />;
            case "My Orders": return <MyOrdersPage userId={userId} />;
            case "Refund History": return <RefundPage userId={userId} />;
            case "Saved Address": return <SavedAddressPage userId={userId} />;
            default: return <DashboardContent userData={userData} />;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="flex items-start gap-6 p-4 md:p-6">
                <div className="hidden lg:block w-72 flex-shrink-0">
                    <Sidebar activeLink={activeLink} setActiveLink={setActiveLink} handleLogout={handleLogout} userData={userData} />
                </div>
                {isSidebarOpen && (
                    <div className="lg:hidden fixed inset-0 z-40 flex">
                        <div className="w-72 bg-white h-full shadow-xl animate-in slide-in-from-left duration-300 z-50">
                            <Sidebar activeLink={activeLink} setActiveLink={setActiveLink} closeSidebar={() => setSidebarOpen(false)} handleLogout={handleLogout} userData={userData} />
                        </div>
                        <div className="flex-1 bg-transparent backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSidebarOpen(false)} />
                    </div>
                )}
                <main className="flex-1 min-w-0">
                    <div className="lg:hidden mb-4">
                        <button onClick={() => setSidebarOpen(true)} className="bg-white text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-100 border border-gray-200 transition-colors flex items-center gap-2">
                            <Menu size={18} /> Menu
                        </button>
                    </div>
                    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm">{renderContent()}</div>
                </main>
            </div>
        </div>
    );
};

export default AccountPage;