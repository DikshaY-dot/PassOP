
import React, { useEffect, useState } from 'react';

const API_URL = "http://localhost:3000";

function Manager() {
    const [form, setForm] = useState({
        site: "",
        username: "",
        password: ""
    });

    const [passwordArray, setPasswordArray] = useState([]);
    const [showPassword, setShowPassword] = useState(false);
    const [editId, setEditId] = useState(null);

    // Fetch passwords from MongoDB
    useEffect(() => {
        const fetchPasswords = async () => {
            try {
                const response = await fetch(`${API_URL}/passwords`);

                if (!response.ok) {
                    throw new Error("Failed to fetch passwords");
                }

                const data = await response.json();
                setPasswordArray(data);

            } catch (error) {
                console.error("Error fetching passwords:", error);
            }
        };

        fetchPasswords();
    }, []);

    // Show / Hide password
    const showpassword = () => {
        setShowPassword(prev => !prev);
    };

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Save or Update password
    const savepassword = async () => {
        if (!form.site || !form.username || !form.password) {
            alert("Please fill all the fields");
            return;
        }

        try {
            const isEditing = editId !== null;

            const response = await fetch(
                isEditing
                    ? `${API_URL}/passwords/${editId}`
                    : `${API_URL}/passwords`,
                {
                    method: isEditing ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to save password");
            }

            const data = await response.json();

            if (isEditing) {
                setPasswordArray(prev =>
                    prev.map(item =>
                        item._id === editId ? data : item
                    )
                );

                setEditId(null);
            } else {
                setPasswordArray(prev => [...prev, data]);
            }

            setForm({
                site: "",
                username: "",
                password: ""
            });

            alert(isEditing
                ? "Password updated successfully!"
                : "Password saved successfully!"
            );

        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong!");
        }
    };

    // Delete password
    const deletePassword = async (id) => {
        const ans = window.confirm("Are you sure you want to delete this password?");

        if (!ans) return;

        try {
            const response = await fetch(`${API_URL}/passwords/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Delete failed");
            }

            setPasswordArray(prev =>
                prev.filter(item => item._id !== id)
            );

            if (editId === id) {
                setEditId(null);
                setForm({
                    site: "",
                    username: "",
                    password: ""
                });
            }

        } catch (error) {
            console.error("Delete error:", error);
            alert("Unable to delete password");
        }
    };

    // Edit password
    const editpassword = (item) => {
        setForm({
            site: item.site,
            username: item.username,
            password: item.password
        });

        setEditId(item._id);
    };

    // Copy text
    const copytext = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            alert("Copied to clipboard!");
        } catch (error) {
            console.error("Copy failed:", error);
            alert("Unable to copy text");
        }
    };

    // Cancel editing
    const cancelEdit = () => {
        setEditId(null);

        setForm({
            site: "",
            username: "",
            password: ""
        });
    };

    return (
        <>
            {/* Background */}
            <div className="absolute inset-0 -z-10 min-h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]">
                </div>
            </div>

            <div className="container mx-auto max-w-4xl px-4 sm:px-6">

                {/* Logo */}
                <div className="logo font-bold text-2xl pt-6 text-center">
                    <span className="text-green-700">&lt;</span>
                    Pass
                    <span className="text-green-700">OP/&gt;</span>
                </div>

                <div className="text-sm sm:text-base text-green-500 pt-2 pb-4 text-center">
                    One Vault. Every Password
                </div>

                {/* Input Form */}
                <div className="flex flex-col justify-center p-4 sm:p-8 md:p-10 m-2 sm:m-5 md:m-10">

                    <input
                        value={form.site}
                        onChange={handleChange}
                        name="site"
                        placeholder="Enter website URL"
                        className="rounded-full border border-green-600 m-3 p-2 py-2 w-full"
                        type="text"
                    />

                    <div className="flex flex-col sm:flex-row gap-4 m-2">

                        <input
                            value={form.username}
                            onChange={handleChange}
                            name="username"
                            placeholder="Enter username"
                            className="rounded-full border border-green-600 p-2 py-2 w-full sm:w-1/2"
                            type="text"
                        />

                        <div className="relative w-full sm:w-1/2">

                            <input
                                value={form.password}
                                onChange={handleChange}
                                name="password"
                                placeholder="Enter password"
                                className="rounded-full border border-green-600 p-2 py-2 pr-12 w-full"
                                type={showPassword ? "text" : "password"}
                            />

                            <span
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                                onClick={showpassword}
                            >
                                <img
                                    src={
                                        showPassword
                                            ? "/icon/show.svg"
                                            : "/icon/notShow.svg"
                                    }
                                    alt="Toggle password visibility"
                                    className="w-6 h-6"
                                />
                            </span>

                        </div>
                    </div>

                    {/* Save / Update Button */}
                    <div className="flex justify-center gap-3 mt-8">

                        <button
                            className="flex justify-center items-center bg-green-500 gap-3 px-6 text-black p-2 rounded-full w-fit hover:bg-green-600"
                            onClick={savepassword}
                        >
                            {editId !== null ? "Update Password" : "Save"}

                            <img
                                src="/icon/add.png"
                                alt="Save"
                                className="w-8 h-8"
                            />
                        </button>

                        {editId !== null && (
                            <button
                                onClick={cancelEdit}
                                className="bg-gray-300 px-5 py-2 rounded-full hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </div>

                {/* Password Table */}
                <div className="Passwords w-full overflow-x-auto">

                    <h2 className="text-2xl sm:text-3xl py-4">
                        Your Passwords
                    </h2>

                    {passwordArray.length === 0 && (
                        <div>No password to show</div>
                    )}

                    {passwordArray.length > 0 && (

                        <table className="table-auto w-full min-w-[600px] rounded-md overflow-hidden">

                            <thead className="bg-green-800 text-white">
                                <tr>
                                    <th className="py-2">Website URL</th>
                                    <th>Username</th>
                                    <th>Password</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody className="bg-green-100">

                                {passwordArray.map((items) => (

                                    <tr key={items._id}>

                                        {/* Website */}
                                        <td className="py-2 border border-white text-center">
                                            <div className="flex justify-center items-center gap-2">

                                                <a
                                                    href={
                                                        items.site?.startsWith("http")
                                                            ? items.site
                                                            : `https://${items.site}`
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    {items.site}
                                                </a>

                                                <img
                                                    onClick={() => copytext(items.site)}
                                                    className="w-6 h-6 cursor-pointer"
                                                    src="/icon/copy.gif"
                                                    alt="Copy website"
                                                />

                                            </div>
                                        </td>

                                        {/* Username */}
                                        <td className="py-2 border border-white text-center">
                                            <div className="flex justify-center items-center gap-2">
                                                {items.username}

                                                <img
                                                    onClick={() => copytext(items.username)}
                                                    className="w-6 h-6 cursor-pointer"
                                                    src="/icon/copy.gif"
                                                    alt="Copy username"
                                                />
                                            </div>
                                        </td>

                                        {/* Password */}
                                        <td className="py-2 border border-white text-center">
                                            <div className="flex justify-center items-center gap-2">
                                                {showPassword
                                                    ? items.password
                                                    : "••••••••"
                                                }

                                                <img
                                                    onClick={() => copytext(items.password)}
                                                    className="w-6 h-6 cursor-pointer"
                                                    src="/icon/copy.gif"
                                                    alt="Copy password"
                                                />
                                            </div>
                                        </td>

                                        {/* Actions */}
                                        <td className="py-2 border border-white text-center">
                                            <div className="actions flex gap-3 justify-center">

                                                <button
                                                    onClick={() => deletePassword(items._id)}
                                                    className="w-6 h-6"
                                                >
                                                    <img
                                                        src="/icon/delete.gif"
                                                        alt="Delete"
                                                    />
                                                </button>

                                                <button
                                                    onClick={() => editpassword(items)}
                                                    className="w-6 h-6"
                                                >
                                                    <img
                                                        src="/icon/edit.gif"
                                                        alt="Edit"
                                                    />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    )}

                </div>

            </div>
        </>
    );
}

export default Manager;
