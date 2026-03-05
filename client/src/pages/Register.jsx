// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/Register.css";

// const Register = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault(); // 🚫 prevent page reload

//     try {
//       const response = await fetch("http://localhost:5000/api/auth/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(formData)
//       });

//       if (response.ok) {
//         alert("Registration successful!");
//         navigate("/events"); // ✅ redirect to login page
//       } else {
//         alert("Registration failed");
//       }
//     } catch (error) {
//       console.error("Register error:", error);
//       alert("Something went wrong");
//     }
//   };

//   return (
//     <div className="register-container">
//       <form className="register-card" onSubmit={handleSubmit}>
//         <h1>Signup</h1>

//         <input
//           type="text"
//           placeholder="Name"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         {/* Avatar button should NOT submit form */}
//         <button type="button" className="avatar-btn">
//           Choose Avatar
//         </button>

//         <button type="submit" className="signup-btn">
//           Signup
//         </button>

//         {/* Google button should NOT submit form */}
//         <button type="button" className="google-btn">
//           Signup with Google
//         </button>

//         <p className="login-text">
//           Already have an account?{" "}
//           <span
//             style={{ cursor: "pointer", color: "blue" }}
//             onClick={() => navigate("/")}
//           >
//             Log in
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Register;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ Store token (auto login)
        localStorage.setItem("token", data.token);

        // ✅ Store user info (optional but useful)
        localStorage.setItem("user", JSON.stringify(data.user));

        alert("Registration successful!");

        // ✅ Redirect to events page
        navigate("/events");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Register error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="register-container">
      <form className="register-card" onSubmit={handleSubmit}>
        <h1>Signup</h1>

        <input
          type="text"
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="button" className="avatar-btn">
          Choose Avatar
        </button>

        <button type="submit" className="signup-btn">
          Signup
        </button>

        <button type="button" className="google-btn">
          Signup with Google
        </button>

        <p className="login-text">
          Already have an account?{" "}
          <span
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => navigate("/")}
          >
            Log in
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;