import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("Light");
  const [notifications, setNotifications] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = (field, value) => {
    let error = "";

    if (field === "name") {
      if (!value.trim()) error = "Name is required";
    }

    if (field === "email") {
      if (!value.trim()) {
        error = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Enter a valid email";
      }
    }

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));

    return error === "";
  };

  const isFormValid =
    name.trim() &&
    email.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameValid = validate("name", name);
    const emailValid = validate("email", email);

    if (nameValid && emailValid) {
      const formData = {
        name,
        email,
        theme,
        notifications,
      };

      console.log("Saved Settings:", formData);
      alert("Settings saved successfully!");
    }
  };

  return (
    <>
      <style>
        {`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
          }

          body {
            background: #f5f5f5;
          }

          .container {
            max-width: 500px;
            margin: 40px auto;
            padding: 20px;
          }

          .card {
            background: white;
            padding: 24px;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }

          h2 {
            margin-bottom: 20px;
          }

          .field {
            margin-bottom: 16px;
          }

          label {
            display: block;
            margin-bottom: 6px;
            font-weight: bold;
          }

          input,
          select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 6px;
          }

          .checkbox {
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .checkbox input {
            width: auto;
          }

          .error {
            color: red;
            font-size: 14px;
            margin-top: 4px;
          }

          button {
            width: 100%;
            padding: 12px;
            border: none;
            border-radius: 6px;
            background: #2563eb;
            color: white;
            cursor: pointer;
            font-size: 16px;
          }

          button:disabled {
            background: #9ca3af;
            cursor: not-allowed;
          }

          @media (max-width: 600px) {
            .container {
              margin: 20px;
            }
          }
        `}
      </style>

      <div className="container">
        <div className="card">
          <h2>Settings Form</h2>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  validate("name", e.target.value);
                }}
                onBlur={(e) => validate("name", e.target.value)}
              />
              {errors.name && (
                <div className="error">{errors.name}</div>
              )}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  validate("email", e.target.value);
                }}
                onBlur={(e) => validate("email", e.target.value)}
              />
              {errors.email && (
                <div className="error">{errors.email}</div>
              )}
            </div>

            <div className="field">
              <label htmlFor="theme">Theme</label>
              <select
                id="theme"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="Light">Light</option>
                <option value="Dark">Dark</option>
              </select>
            </div>

            <div className="field checkbox">
              <input
                id="notifications"
                type="checkbox"
                checked={notifications}
                onChange={(e) =>
                  setNotifications(e.target.checked)
                }
              />
              <label htmlFor="notifications">
                Enable Notifications
              </label>
            </div>

            <button type="submit" disabled={!isFormValid}>
              Save
            </button>
          </form>
        </div>
      </div>
    </>
  );
}