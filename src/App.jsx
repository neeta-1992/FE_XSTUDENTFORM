
import React, { useState } from "react";
export default function App() {
    const [formData, setFormData] = useState({
        name: "",
        username: "",
        college: "",
        email: "",
        password: "",
        address: "",
    });

    const [errors, setErrors] = useState({});

    // Validate form fields
    const validateForm = (data) => {
        const newErrors = {};

        // Name validation
        if (!data.name.trim()) {
            newErrors.name = "Name is required";
        }

        // Username validation
        if (/[A-Z]/.test(data.username)) {
            newErrors.username = "Username must be lowercase only";
        }

        // College validation
        if (!data.college.trim()) {
            newErrors.college = "College is required";
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (data.email && !emailRegex.test(data.email)) {
            newErrors.email = "Enter a valid email address";
        }

        // Password validation
        if (data.password && data.password.length < 8) {
            newErrors.password =
                "Password must be at least 8 characters";
        }

        // Address validation
        if (!data.address.trim()) {
            newErrors.address = "Address is required";
        }

        return newErrors;
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        const updatedData = {
            ...formData,
            [name]: value,
        };

        setFormData(updatedData);

        // Update validation errors while typing
        const updatedErrors = validateForm(updatedData);

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: updatedErrors[name] || "",
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateForm(formData);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            alert("Registration successful!");

            console.log("Student Registration Data:", formData);
        }
    };

    return (
        <div className="app-container">
            <div className="registration-card">
                <h1>Student Registration Form</h1>

                <form onSubmit={handleSubmit} noValidate>

                    {/* Name */}
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                        />
                        {errors.name && (
                            <span className="error">{errors.name}</span>
                        )}
                    </div>

                    {/* Username */}
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter username"
                        />
                        {errors.username && (
                            <span className="error">{errors.username}</span>
                        )}
                    </div>

                    {/* College */}
                    <div className="form-group">
                        <label htmlFor="college">College</label>
                        <input
                            type="text"
                            id="college"
                            name="college"
                            value={formData.college}
                            onChange={handleChange}
                            placeholder="Enter college name"
                        />
                        {errors.college && (
                            <span className="error">{errors.college}</span>
                        )}
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                        />
                        {errors.email && (
                            <span className="error">{errors.email}</span>
                        )}
                    </div>

                    {/* Password */}
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                        />
                        {errors.password && (
                            <span className="error">{errors.password}</span>
                        )}
                    </div>

                    {/* Address */}
                    <div className="form-group">
                        <label htmlFor="address">Address</label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your address"
                        />
                        {errors.address && (
                            <span className="error">{errors.address}</span>
                        )}
                    </div>

                    <button type="submit" className="register-btn">
                        Register
                    </button>

                </form>
            </div>
        </div>
    );
}
