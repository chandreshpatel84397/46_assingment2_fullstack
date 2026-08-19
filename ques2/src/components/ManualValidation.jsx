import { useState } from "react";

function ManualValidation() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        mobile: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });

        validateField(name, value);
    };

    const validateField = (name, value) => {

        let message = "";

        if (name === "name") {
            if (value.trim() === "") {
                message = "Name is required";
            }
        }

        if (name === "email") {
            if (value.trim() === "") {
                message = "Email is required";
            } else if (!value.includes("@")) {
                message = "Enter a valid email";
            }
        }

        if (name === "password") {
            if (value.length < 6) {
                message = "Password must be at least 6 characters";
            }
        }

        if (name === "mobile") {
            if (!/^[0-9]{10}$/.test(value)) {
                message = "Mobile number must contain 10 digits";
            }
        }

        setErrors((previousErrors) => ({
            ...previousErrors,
            [name]: message
        }));
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        let newErrors = {};

        if (form.name.trim() === "") {
            newErrors.name = "Name is required";
        }

        if (form.email.trim() === "") {
            newErrors.email = "Email is required";
        }

        if (form.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!/^[0-9]{10}$/.test(form.mobile)) {
            newErrors.mobile = "Enter valid 10 digit mobile number";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert("Form submitted successfully!");
        }
    };

    return (
        <div>

            <h2>Manual Form Validation</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Name:</label>
                    <br />

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                    />

                    <p>{errors.name}</p>
                </div>

                <div>
                    <label>Email:</label>
                    <br />

                    <input
                        type="text"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <p>{errors.email}</p>
                </div>

                <div>
                    <label>Password:</label>
                    <br />

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <p>{errors.password}</p>
                </div>

                <div>
                    <label>Mobile:</label>
                    <br />

                    <input
                        type="text"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                    />

                    <p>{errors.mobile}</p>
                </div>

                <button type="submit">
                    Submit
                </button>

            </form>

        </div>
    );
}

export default ManualValidation;