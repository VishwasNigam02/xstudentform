import { useState } from "react";
import "./App.css";

const FIELDS = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "username", label: "Username", autoComplete: "username" },
  { name: "college", label: "College", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  {
    name: "password",
    label: "Password",
    type: "password",
    autoComplete: "new-password",
  },
  { name: "address", label: "Address" },
];

const EMPTY_FORM = {
  name: "",
  username: "",
  college: "",
  email: "",
  password: "",
  address: "",
};

// Something before the @, then a domain with a dot in it, and no spaces
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the error message for one field, or an empty string if it's valid
const validateField = (name, value) => {
  switch (name) {
    case "name":
      return value.trim() ? "" : "Name is required";
    case "username":
      if (!value.trim()) return "Username is required";
      return value === value.toLowerCase()
        ? ""
        : "Username must be lowercase only";
    case "college":
      return value.trim() ? "" : "College is required";
    case "email":
      return EMAIL_PATTERN.test(value) ? "" : "Enter a valid email address";
    case "password":
      return value.length >= 8 ? "" : "Password must be at least 8 characters";
    case "address":
      return value.trim() ? "" : "Address is required";
    default:
      return "";
  }
};

function App() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isRegistered, setIsRegistered] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    setIsRegistered(false);

    // Once a field shows an error, keep checking it until it's fixed.
    // Other fields stay quiet until the form is submitted.
    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};
    FIELDS.forEach(({ name }) => {
      newErrors[name] = validateField(name, formData[name]);
    });
    setErrors(newErrors);

    const firstInvalid = FIELDS.find(({ name }) => newErrors[name]);
    if (firstInvalid) {
      setIsRegistered(false);
      event.target.elements.namedItem(firstInvalid.name).focus();
      return;
    }

    // There is no server to send the details to, so they are only cleared
    setFormData(EMPTY_FORM);
    setIsRegistered(true);
  };

  return (
    <main className="card">
      <h1>Student Registration Form</h1>
      {/* noValidate turns off the browser's messages, so ours show instead */}
      <form onSubmit={handleSubmit} noValidate>
        {FIELDS.map(({ name, label, type = "text", autoComplete }) => (
          <div key={name} className="field">
            <label htmlFor={name}>{label}</label>
            <input
              id={name}
              type={type}
              name={name}
              placeholder={`Enter ${name}`}
              autoComplete={autoComplete}
              autoCapitalize={name === "username" ? "none" : undefined}
              value={formData[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
            />
            {errors[name] && (
              <p id={`${name}-error`} className="error">
                {errors[name]}
              </p>
            )}
          </div>
        ))}
        <button type="submit">Register</button>
      </form>
      <div role="status">
        {isRegistered && <p className="success">Registration successful!</p>}
      </div>
    </main>
  );
}

export default App;
