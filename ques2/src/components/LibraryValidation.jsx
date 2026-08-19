import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function LibraryValidation() {

    const validationSchema = Yup.object({
        name: Yup.string()
            .required("Name is required"),

        email: Yup.string()
            .email("Invalid email")
            .required("Email is required"),

        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Password is required"),

        mobile: Yup.string()
            .matches(/^[0-9]{10}$/, "Mobile must contain 10 digits")
            .required("Mobile is required")
    });

    return (
        <div>

            <h2>Third Party Form Validation</h2>

            <Formik
                initialValues={{
                    name: "",
                    email: "",
                    password: "",
                    mobile: ""
                }}

                validationSchema={validationSchema}

                onSubmit={(values) => {
                    alert("Form submitted successfully!");
                    console.log(values);
                }}
            >

                <Form>

                    <div>
                        <label>Name:</label>
                        <br />

                        <Field
                            type="text"
                            name="name"
                        />

                        <br />
                        <ErrorMessage
                            name="name"
                        />
                    </div>

                    <br />

                    <div>
                        <label>Email:</label>
                        <br />

                        <Field
                            type="email"
                            name="email"
                        />

                        <br />

                        <ErrorMessage
                            name="email"
                        />
                    </div>

                    <br />

                    <div>
                        <label>Password:</label>
                        <br />

                        <Field
                            type="password"
                            name="password"
                        />

                        <br />

                        <ErrorMessage
                            name="password"
                        />
                    </div>

                    <br />

                    <div>
                        <label>Mobile:</label>
                        <br />

                        <Field
                            type="text"
                            name="mobile"
                        />

                        <br />

                        <ErrorMessage
                            name="mobile"
                        />
                    </div>

                    <br />

                    <button type="submit">
                        Submit
                    </button>

                </Form>

            </Formik>

        </div>
    );
}

export default LibraryValidation;