
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { API_CONFIG, djangoAPI } from "../../config/api";

// function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     userName: "", // Added userName
//     phone: "",
//     email: "",
//     role: "student",
//     parentEmail: "", // Added parentEmail
//     password: "",
//     confirmPassword: "",
//   });
// localStorage.setItem("userRole", form.role);

//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "phone") {
//       const numericValue = value.replace(/\D/g, "").slice(0, 10);
//       setForm({ ...form, [name]: numericValue });
//     } else {
//       setForm({ ...form, [name]: value });
//     }

//     if (errors[name]) {
//       setErrors({ ...errors, [name]: "" });
//     }
//     if (name === "password" && errors.confirmPassword) {
//       setErrors({ ...errors, confirmPassword: "" });
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     const nameRegex = /^[a-zA-Z\s]+$/;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phoneRegex = /^[6-9][0-9]{9}$/;

//     if (!form.firstName.trim()) {
//       newErrors.firstName = "First name is required";
//     } else if (!nameRegex.test(form.firstName)) {
//       newErrors.firstName = "First name should contain only letters and spaces";
//     }

//     if (!form.lastName.trim()) {
//       newErrors.lastName = "Last name is required";
//     } else if (!nameRegex.test(form.lastName)) {
//       newErrors.lastName = "Last name should contain only letters and spaces";
//     }

//     if (!form.userName.trim()) { // Validate userName
//       newErrors.userName = "User name is required";
//     }

//     if (!form.phone.trim()) {
//       newErrors.phone = "Phone number is required";
//     } else if (!phoneRegex.test(form.phone)) {
//       newErrors.phone = "Please enter a valid phone number";
//     }

//     if (!form.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!emailRegex.test(form.email)) {
//       newErrors.email = "Please enter a valid email address";
//     }

//     if (form.role === "student" && !form.parentEmail.trim()) { // Validate parentEmail for students
//       newErrors.parentEmail = "Parent's email is required for students";
//     } else if (form.role === "student" && !emailRegex.test(form.parentEmail)) {
//       newErrors.parentEmail = "Please enter a valid parent's email address";
//     }

//     if (!form.password) {
//       newErrors.password = "Password is required";
//     } else if (form.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters long";
//     }

//     if (!form.confirmPassword) {
//       newErrors.confirmPassword = "Please confirm your password";
//     } else if (form.password !== form.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

// // ✅ Handle signup submit - REAL API INTEGRATION
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (validateForm()) {
//     try {
//       // Prepare data for Django backend
//       const registrationData = {
//         username: form.userName,
//         email: form.email,
//         password: form.password,
//         confirm_password: form.confirmPassword, // Required by Django serializer
//         firstname: form.firstName,
//         lastname: form.lastName,
//         phonenumber: form.phone,
//         role: form.role.charAt(0).toUpperCase() + form.role.slice(1), // Capitalize first letter (Student/Parent)
//       };

//       // Add parent email for students
//       if (form.role === "student") {
//         registrationData.parent_email = form.parentEmail;
//       }

//       // Call Django backend register API (no auth needed for registration)
//       const response = await djangoAPI.postNoAuth(API_CONFIG.DJANGO.AUTH.REGISTER, registrationData);

//       // Save user data to localStorage for quick access
//       const userDataToStore = {
//         firstName: form.firstName,
//         lastName: form.lastName,
//         userName: form.userName,
//         phone: form.phone,
//         email: form.email,
//         role: form.role,
//         parentEmail: form.parentEmail,
//         userId: response.user?.id || response.user?.userid
//       };
      
//       if (form.role === "student") {
//         localStorage.setItem("studentData", JSON.stringify(userDataToStore));
//       } else if (form.role === "parent") {
//         localStorage.setItem("parentData", JSON.stringify(userDataToStore));
//       }

//       // Show success message
//       toast.success("Account created successfully! Redirecting to login...");
      
//       // Navigate to login after successful registration
//       setTimeout(() => navigate("/login"), 2000);
      
//     } catch (error) {
//       console.error('Registration error:', error);
      
//       // Handle specific error messages from backend
//       if (error.message.includes('username')) {
//         toast.error("Username already exists. Please choose a different username.");
//       } else if (error.message.includes('email')) {
//         toast.error("Email already registered. Please use a different email.");
//       } else if (error.message.includes('phone')) {
//         toast.error("Phone number already registered. Please use a different number.");
//       } else {
//         toast.error(error.message || "Registration failed. Please try again.");
//       }
//     }
//   }
// };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(to right, #2D5D7B, #A62D69)",
//         position: "relative",
//         overflow: "hidden",
//         padding: "20px",
//       }}
//     >
//       {/* Floating background circles */}
//       <svg
//         style={{
//           position: "absolute",
//           width: "100%",
//           height: "100%",
//           pointerEvents: "none",
//         }}
//       >
//         {[...Array(12)].map((_, i) => (
//           <motion.circle
//             key={i}
//             cx={Math.random() * 100 + "%"}
//             cy={Math.random() * 100 + "%"}
//             r={5 + Math.random() * 12}
//             fill={i % 2 === 0 ? "#2D5D7B" : "#A62D69"}
//             animate={{ cy: ["-10%", "110%"] }}
//             transition={{
//               repeat: Infinity,
//               duration: 12 + Math.random() * 8,
//               delay: Math.random() * 5,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Back Arrow */}
//       <motion.div
//         onClick={() => navigate("/login")}
//         style={{
//           position: "absolute",
//           top: "20px",
//           left: "20px",
//           zIndex: 10,
//           cursor: "pointer",
//           display: "flex",
//           alignItems: "center",
//           color: "white",
//           fontWeight: "bold",
//         }}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           width="24"
//           height="24"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           style={{ marginRight: "8px" }}
//         >
//           <line x1="19" y1="12" x2="5" y2="12"></line>
//           <polyline points="12 19 5 12 12 5"></polyline>
//         </svg>
//         Back to Login
//       </motion.div>

//       <motion.div
//         initial={{ scale: 0.95, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 0.3 }}
//         style={{
//           background: "white",
//           width: "100%",
//           maxWidth: "500px",
//           padding: "30px",
//           borderRadius: "12px",
//           boxShadow: "0 5px 25px rgba(0,0,0,0.2)",
//           zIndex: 1,
//           position: "relative",
//         }}
//       >
//         <h4
//           style={{
//             textAlign: "center",
//             marginBottom: "25px",
//             color: "#2D5D7B",
//           }}
//         >
//           Create Account
//         </h4>

//         <form onSubmit={handleSubmit}>
//           {/* First + Last Name */}
//           <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
//             <div style={{ flex: 1 }}>
//               <label htmlFor="firstName">First Name</label>
//               <motion.input
//                 id="firstName"
//                 type="text"
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 placeholder="Enter First Name"
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   borderRadius: "8px",
//                   border: errors.firstName
//                     ? "1px solid #ff4d4f"
//                     : "1px solid #2D5D7B",
//                   marginTop: "5px",
//                 }}
//                 whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//               />
//               {errors.firstName && (
//                 <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
//                   {errors.firstName}
//                 </p>
//               )}
//             </div>
//             <div style={{ flex: 1 }}>
//               <label htmlFor="lastName">Last Name</label>
//               <motion.input
//                 id="lastName"
//                 type="text"
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 placeholder="Enter Last Name"
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   borderRadius: "8px",
//                   border: errors.lastName
//                     ? "1px solid #ff4d4f"
//                     : "1px solid #2D5D7B",
//                   marginTop: "5px",
//                 }}
//                 whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//               />
//               {errors.lastName && (
//                 <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
//                   {errors.lastName}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* User Name
//           <label htmlFor="userName">User Name</label>
//           <motion.input
//             id="userName"
//             type="text"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             placeholder="Enter User Name"
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "8px",
//               border: errors.userName
//                 ? "1px solid #ff4d4f"
//                 : "1px solid #2D5D7B",
//               marginTop: "5px",
//               marginBottom: errors.userName ? "5px" : "15px",
//             }}
//             whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//           />
//           {errors.userName && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.userName}</p>
//           )} */}

//           {/* Phone */}
//           <label htmlFor="phone">Phone Number</label>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               marginBottom: errors.phone ? "5px" : "15px",
//             }}
//           >
//             <span
//               style={{
//                 padding: "10px",
//                 background: "#f0f0f0",
//                 border: "1px solid #2D5D7B",
//                 borderRadius: "8px 0 0 8px",
//                 color: "#555",
//               }}
//             >
//               +91
//             </span>
//             <motion.input
//               id="phone"
//               type="tel"
//               name="phone"
//               value={form.phone}
//               onChange={handleChange}
//               placeholder="Enter Phone Number"
//               style={{
//                 flex: 1,
//                 padding: "10px",
//                 borderRadius: "0 8px 8px 0",
//                 border: errors.phone
//                   ? "1px solid #ff4d4f"
//                   : "1px solid #2D5D7B",
//                 borderLeft: "none",
//               }}
//               whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//             />
//           </div>
//           {errors.phone && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.phone}</p>
//           )}

//           {/* Email */}
//           <label htmlFor="email">Email</label>
//           <motion.input
//             id="email"
//             type="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Enter Email"
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "8px",
//               border: errors.email
//                 ? "1px solid #ff4d4f"
//                 : "1px solid #2D5D7B",
//               marginTop: "5px",
//               marginBottom: errors.email ? "5px" : "15px",
//             }}
//             whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//           />
//           {errors.email && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.email}</p>
//           )}

//           {/* Role */}
//           <label htmlFor="role">Role</label>
//           <motion.select
//             id="role"
//             name="role"
//             value={form.role}
//             onChange={handleChange}
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "8px",
//               border: "1px solid #2D5D7B",
//               marginTop: "5px",
//               marginBottom: "15px",
//             }}
//             whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//           >
//             <option value="student">Student</option>
//             <option value="parent">Parent</option>
//           </motion.select>

//           {/* Parent Email for Students */}
//           {form.role === "student" && (
//             <>
//               <label htmlFor="parentEmail">Parent's Email</label>
//               <motion.input
//                 id="parentEmail"
//                 type="email"
//                 name="parentEmail"
//                 value={form.parentEmail}
//                 onChange={handleChange}
//                 placeholder="Enter Parent's Email"
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   borderRadius: "8px",
//                   border: errors.parentEmail
//                     ? "1px solid #ff4d4f"
//                     : "1px solid #2D5D7B",
//                   marginTop: "5px",
//                   marginBottom: errors.parentEmail ? "5px" : "15px",
//                 }}
//                 whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//               />
//               {errors.parentEmail && (
//                 <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
//                   {errors.parentEmail}
//                 </p>
//               )}
//             </>
//           )}

//                     {/* User Name */}
//           <label htmlFor="userName">User Name</label>
//           <motion.input
//             id="userName"
//             type="text"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             placeholder="Enter User Name"
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "8px",
//               border: errors.userName
//                 ? "1px solid #ff4d4f"
//                 : "1px solid #2D5D7B",
//               marginTop: "5px",
//               marginBottom: errors.userName ? "5px" : "15px",
//             }}
//             whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//           />
//           {errors.userName && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.userName}</p>
//           )}
//           {/* Password */}
//           <label htmlFor="password">Password</label>
//           <div style={{ position: "relative", marginBottom: errors.password ? "5px" : "10px" }}>
//             <motion.input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               placeholder="Create Password"
//               style={{
//                 width: "100%",
//                 padding: "10px 40px 10px 10px",
//                 borderRadius: "8px",
//                 border: errors.password
//                   ? "1px solid #ff4d4f"
//                   : "1px solid #2D5D7B",
//                 marginTop: "5px",
//               }}
//               whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//             />
//             <span
//               onClick={() => setShowPassword(!showPassword)}
//               style={{
//                 position: "absolute",
//                 right: "10px",
//                 top: "50%",
//                 transform: "translateY(-50%)",
//                 cursor: "pointer",
//               }}
//             >
//               {showPassword ? (
//                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-7-10-7a18.166 18.166 0 015.058-5.058M9.88 9.88a3 3 0 014.243 4.243M6.1 6.1L18 18"/>
//                 </svg>
//               ) : (
//                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
//                 </svg>
//               )}
//             </span>
//           </div>
//           {errors.password && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.password}</p>
//           )}

//           {/* Confirm Password */}
//           <label htmlFor="confirmPassword">Confirm Password</label>
//           <div style={{ position: "relative", marginBottom: errors.confirmPassword ? "5px" : "20px" }}>
//             <motion.input
//               id="confirmPassword"
//               type={showConfirmPassword ? "text" : "password"}
//               name="confirmPassword"
//               value={form.confirmPassword}
//               onChange={handleChange}
//               placeholder="Confirm Password"
//               style={{
//                 width: "100%",
//                 padding: "10px 40px 10px 10px",
//                 borderRadius: "8px",
//                 border: errors.confirmPassword
//                   ? "1px solid #ff4d4f"
//                   : "1px solid #2D5D7B",
//                 marginTop: "5px",
//               }}
//               whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//             />
//             <span
//               onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//               style={{
//                 position: "absolute",
//                 right: "10px",
//                 top: "50%",
//                 transform: "translateY(-50%)",
//                 cursor: "pointer",
//               }}
//             >
//               {showConfirmPassword ? (
//                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-7-10-7a18.166 18.166 0 015.058-5.058M9.88 9.88a3 3 0 014.243 4.243M6.1 6.1L18 18"/>
//                 </svg>
//               ) : (
//                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
//                 </svg>
//               )}
//             </span>
//           </div>
//           {errors.confirmPassword && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.confirmPassword}</p>
//           )}

//           <motion.button
//             type="submit"
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "8px",
//               border: "none",
//               background: "#2D5D7B",
//               color: "#fff",
//               fontSize: "16px",
//               cursor: "pointer",
//             }}
//             whileHover={{ scale: 1.03 }}
//             whileTap={{ scale: 0.97 }}
//           >
//             Sign Up
//           </motion.button>
//         </form>
//       </motion.div>

//       {/* Toast Container */}
//       <ToastContainer position="top-center" autoClose={2000} />
//     </div>
//   );
// }

// export default Signup;
 






// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// // If you have a config, you can swap the base URL from there.
// const DJANGO_BASE = "http://127.0.0.1:8000/api/auth";

// function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     userName: "",
//     phone: "",
//     email: "",
//     role: "student",        // "student" | "parent"
//     parentEmail: "",        // required only for students
//     password: "",
//     confirmPassword: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // persist selected role for later pages
//   useEffect(() => {
//     localStorage.setItem("userRole", form.role);
//   }, [form.role]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // only digits for phone, up to 10
//     if (name === "phone") {
//       const numericValue = value.replace(/\D/g, "").slice(0, 10);
//       setForm((prev) => ({ ...prev, [name]: numericValue }));
//     } else {
//       setForm((prev) => ({ ...prev, [name]: value }));
//     }

//     if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
//     if (name === "password" && errors.confirmPassword) {
//       setErrors((prev) => ({ ...prev, confirmPassword: "" }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     const nameRegex = /^[a-zA-Z\s]+$/;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phoneRegex = /^[6-9][0-9]{9}$/;

//     if (!form.firstName.trim()) {
//       newErrors.firstName = "First name is required";
//     } else if (!nameRegex.test(form.firstName)) {
//       newErrors.firstName = "First name should contain only letters and spaces";
//     }

//     if (!form.lastName.trim()) {
//       newErrors.lastName = "Last name is required";
//     } else if (!nameRegex.test(form.lastName)) {
//       newErrors.lastName = "Last name should contain only letters and spaces";
//     }

//     if (!form.userName.trim()) {
//       newErrors.userName = "User name is required";
//     }

//     if (!form.phone.trim()) {
//       newErrors.phone = "Phone number is required";
//     } else if (!phoneRegex.test(form.phone)) {
//       newErrors.phone = "Please enter a valid phone number";
//     }

//     if (!form.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!emailRegex.test(form.email)) {
//       newErrors.email = "Please enter a valid email address";
//     }

//     if (form.role === "student") {
//       if (!form.parentEmail.trim()) {
//         newErrors.parentEmail = "Parent's email is required for students";
//       } else if (!emailRegex.test(form.parentEmail)) {
//         newErrors.parentEmail = "Please enter a valid parent's email address";
//       }
//     }

//     if (!form.password) {
//       newErrors.password = "Password is required";
//     } else if (form.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters long";
//     }

//     if (!form.confirmPassword) {
//       newErrors.confirmPassword = "Please confirm your password";
//     } else if (form.password !== form.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // ---- REAL API SUBMIT (uses your Django endpoints) ----
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     try {
//       let url = "";
//       let payload = {};

//       if (form.role === "parent") {
//         // POST /api/auth/register-parent/
//         url = `${DJANGO_BASE}/register-parent/`;
//         payload = {
//           email: form.email,
//           first_name: form.firstName,
//           last_name: form.lastName,
//           phone_number: `+91 ${form.phone}`, // backend accepts +country format too
//           parent_username: form.userName,
//           parent_password: form.password,
//           confirm_password: form.confirmPassword,
//         };
//       } else {
//         // POST /api/auth/register-student/
//         url = `${DJANGO_BASE}/register-student/`;
//         payload = {
//           first_name: form.firstName,
//           last_name: form.lastName,
//           phone_number: `+91 ${form.phone}`,
//           student_username: form.userName,
//           student_email: form.email,
//           parent_email: form.parentEmail,
//           password: form.password,
//           confirm_password: form.confirmPassword,
//         };
//       }

//       const res = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         // show backend validation clearly
//         const msg =
//           typeof data === "object" ? JSON.stringify(data) : String(data);
//         toast.error(`Signup failed: ${msg}`);
//         return;
//         }

//       // store minimal info
//       const toStore = {
//         firstName: form.firstName,
//         lastName: form.lastName,
//         userName: form.userName,
//         phone: form.phone,
//         email: form.email,
//         role: form.role,
//         parentEmail: form.parentEmail || null,
//         userId: data?.user_id || data?.user?.userid || null,
//       };
//       localStorage.setItem(
//         form.role === "student" ? "studentData" : "parentData",
//         JSON.stringify(toStore)
//       );

//       toast.success("Account created successfully! Redirecting to login...");
//       setTimeout(() => navigate("/login"), 1400);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to fetch. Is Django running on :8000?");
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(to right, #2D5D7B, #A62D69)",
//         position: "relative",
//         overflow: "hidden",
//         padding: "20px",
//       }}
//     >
//       {/* Floating background circles */}
//       <svg
//         style={{
//           position: "absolute",
//           width: "100%",
//           height: "100%",
//           pointerEvents: "none",
//         }}
//       >
//         {[...Array(12)].map((_, i) => (
//           <motion.circle
//             key={i}
//             cx={Math.random() * 100 + "%"}
//             cy={Math.random() * 100 + "%"}
//             r={5 + Math.random() * 12}
//             fill={i % 2 === 0 ? "#2D5D7B" : "#A62D69"}
//             animate={{ cy: ["-10%", "110%"] }}
//             transition={{
//               repeat: Infinity,
//               duration: 12 + Math.random() * 8,
//               delay: Math.random() * 5,
//             }}
//           />
//         ))}
//       </svg>

//       {/* Back Arrow */}
//       <motion.div
//         onClick={() => navigate("/login")}
//         style={{
//           position: "absolute",
//           top: "20px",
//           left: "20px",
//           zIndex: 10,
//           cursor: "pointer",
//           display: "flex",
//           alignItems: "center",
//           color: "white",
//           fontWeight: "bold",
//         }}
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//       >
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           width="24"
//           height="24"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           style={{ marginRight: "8px" }}
//         >
//           <line x1="19" y1="12" x2="5" y2="12"></line>
//           <polyline points="12 19 5 12 12 5"></polyline>
//         </svg>
//         Back to Login
//       </motion.div>

//       <motion.div
//         initial={{ scale: 0.95, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 0.3 }}
//         style={{
//           background: "white",
//           width: "100%",
//           maxWidth: "500px",
//           padding: "30px",
//           borderRadius: "12px",
//           boxShadow: "0 5px 25px rgba(0,0,0,0.2)",
//           zIndex: 1,
//           position: "relative",
//         }}
//       >
//         <h4
//           style={{
//             textAlign: "center",
//             marginBottom: "25px",
//             color: "#2D5D7B",
//           }}
//         >
//           Create Account
//         </h4>

//         <form onSubmit={handleSubmit}>
//           {/* First + Last Name */}
//           <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
//             <div style={{ flex: 1 }}>
//               <label htmlFor="firstName">First Name</label>
//               <motion.input
//                 id="firstName"
//                 type="text"
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 placeholder="Enter First Name"
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   borderRadius: "8px",
//                   border: errors.firstName
//                     ? "1px solid #ff4d4f"
//                     : "1px solid #2D5D7B",
//                   marginTop: "5px",
//                 }}
//                 whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//               />
//               {errors.firstName && (
//                 <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
//                   {errors.firstName}
//                 </p>
//               )}
//             </div>
//             <div style={{ flex: 1 }}>
//               <label htmlFor="lastName">Last Name</label>
//               <motion.input
//                 id="lastName"
//                 type="text"
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 placeholder="Enter Last Name"
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   borderRadius: "8px",
//                   border: errors.lastName
//                     ? "1px solid #ff4d4f"
//                     : "1px solid #2D5D7B",
//                   marginTop: "5px",
//                 }}
//                 whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//               />
//               {errors.lastName && (
//                 <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
//                   {errors.lastName}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Phone */}
//           <label htmlFor="phone">Phone Number</label>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               marginBottom: errors.phone ? "5px" : "15px",
//             }}
//           >
//             <span
//               style={{
//                 padding: "10px",
//                 background: "#f0f0f0",
//                 border: "1px solid #2D5D7B",
//                 borderRadius: "8px 0 0 8px",
//                 color: "#555",
//               }}
//             >
//               +91
//             </span>
//             <motion.input
//               id="phone"
//               type="tel"
//               name="phone"
//               value={form.phone}
//               onChange={handleChange}
//               placeholder="Enter Phone Number"
//               style={{
//                 flex: 1,
//                 padding: "10px",
//                 borderRadius: "0 8px 8px 0",
//                 border: errors.phone
//                   ? "1px solid #ff4d4f"
//                   : "1px solid #2D5D7B",
//                 borderLeft: "none",
//               }}
//               whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//             />
//           </div>
//           {errors.phone && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.phone}</p>
//           )}

//           {/* Email */}
//           <label htmlFor="email">Email</label>
//           <motion.input
//             id="email"
//             type="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Enter Email"
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "8px",
//               border: errors.email ? "1px solid #ff4d4f" : "1px solid #2D5D7B",
//               marginTop: "5px",
//               marginBottom: errors.email ? "5px" : "15px",
//             }}
//             whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//           />
//           {errors.email && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.email}</p>
//           )}

//           {/* Role */}
//           <label htmlFor="role">Role</label>
//           <motion.select
//             id="role"
//             name="role"
//             value={form.role}
//             onChange={handleChange}
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "8px",
//               border: "1px solid #2D5D7B",
//               marginTop: "5px",
//               marginBottom: "15px",
//             }}
//             whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//           >
//             <option value="student">Student</option>
//             <option value="parent">Parent</option>
//           </motion.select>

//           {/* Parent Email for Students */}
//           {form.role === "student" && (
//             <>
//               <label htmlFor="parentEmail">Parent's Email</label>
//               <motion.input
//                 id="parentEmail"
//                 type="email"
//                 name="parentEmail"
//                 value={form.parentEmail}
//                 onChange={handleChange}
//                 placeholder="Enter Parent's Email"
//                 style={{
//                   width: "100%",
//                   padding: "10px",
//                   borderRadius: "8px",
//                   border: errors.parentEmail
//                     ? "1px solid #ff4d4f"
//                     : "1px solid #2D5D7B",
//                   marginTop: "5px",
//                   marginBottom: errors.parentEmail ? "5px" : "15px",
//                 }}
//                 whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//               />
//               {errors.parentEmail && (
//                 <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
//                   {errors.parentEmail}
//                 </p>
//               )}
//             </>
//           )}

//           {/* User Name */}
//           <label htmlFor="userName">User Name</label>
//           <motion.input
//             id="userName"
//             type="text"
//             name="userName"
//             value={form.userName}
//             onChange={handleChange}
//             placeholder="Enter User Name"
//             style={{
//               width: "100%",
//               padding: "10px",
//               borderRadius: "8px",
//               border: errors.userName
//                 ? "1px solid #ff4d4f"
//                 : "1px solid #2D5D7B",
//               marginTop: "5px",
//               marginBottom: errors.userName ? "5px" : "15px",
//             }}
//             whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//           />
//           {errors.userName && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.userName}</p>
//           )}

//           {/* Password */}
//           <label htmlFor="password">Password</label>
//           <div style={{ position: "relative", marginBottom: errors.password ? "5px" : "10px" }}>
//             <motion.input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               placeholder="Create Password"
//               style={{
//                 width: "100%",
//                 padding: "10px 40px 10px 10px",
//                 borderRadius: "8px",
//                 border: errors.password
//                   ? "1px solid #ff4d4f"
//                   : "1px solid #2D5D7B",
//                 marginTop: "5px",
//               }}
//               whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//             />
//             <span
//               onClick={() => setShowPassword(!showPassword)}
//               style={{
//                 position: "absolute",
//                 right: "10px",
//                 top: "50%",
//                 transform: "translateY(-50%)",
//                 cursor: "pointer",
//               }}
//             >
//               {showPassword ? "🙈" : "👁️"}
//             </span>
//           </div>
//           {errors.password && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.password}</p>
//           )}

//           {/* Confirm Password */}
//           <label htmlFor="confirmPassword">Confirm Password</label>
//           <div style={{ position: "relative", marginBottom: errors.confirmPassword ? "5px" : "20px" }}>
//             <motion.input
//               id="confirmPassword"
//               type={showConfirmPassword ? "text" : "password"}
//               name="confirmPassword"
//               value={form.confirmPassword}
//               onChange={handleChange}
//               placeholder="Confirm Password"
//               style={{
//                 width: "100%",
//                 padding: "10px 40px 10px 10px",
//                 borderRadius: "8px",
//                 border: errors.confirmPassword
//                   ? "1px solid #ff4d4f"
//                   : "1px solid #2D5D7B",
//                 marginTop: "5px",
//               }}
//               whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
//             />
//             <span
//               onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//               style={{
//                 position: "absolute",
//                 right: "10px",
//                 top: "50%",
//                 transform: "translateY(-50%)",
//                 cursor: "pointer",
//               }}
//             >
//               {showConfirmPassword ? "🙈" : "👁️"}
//             </span>
//           </div>
//           {errors.confirmPassword && (
//             <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
//               {errors.confirmPassword}
//             </p>
//           )}

//           <motion.button
//             type="submit"
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "8px",
//               border: "none",
//               background: "#2D5D7B",
//               color: "#fff",
//               fontSize: "16px",
//               cursor: "pointer",
//             }}
//             whileHover={{ scale: 1.03 }}
//             whileTap={{ scale: 0.97 }}
//           >
//             Sign Up
//           </motion.button>
//         </form>
//       </motion.div>

//       <ToastContainer position="top-center" autoClose={2000} />
//     </div>
//   );
// }

// export default Signup;










import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DJANGO_BASE = "http://127.0.0.1:8000/api/auth";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    phone: "",
    email: "",
    role: "student",
    parentEmail: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    localStorage.setItem("userRole", form.role);
  }, [form.role]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setForm((prev) => ({ ...prev, [name]: numericValue }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (name === "password" && errors.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const nameRegex = /^[a-zA-Z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9][0-9]{9}$/;

    if (!form.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (!nameRegex.test(form.firstName)) {
      newErrors.firstName = "First name should contain only letters";
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (!nameRegex.test(form.lastName)) {
      newErrors.lastName = "Last name should contain only letters";
    }

    if (!form.userName.trim()) {
      newErrors.userName = "User name is required";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(form.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (form.role === "student") {
      if (!form.parentEmail.trim()) {
        newErrors.parentEmail = "Parent email is required";
      } else if (!emailRegex.test(form.parentEmail)) {
        newErrors.parentEmail = "Invalid parent email";
      }
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ FIXED API CALL
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      let url = "";
      let payload = {};

      if (form.role === "parent") {
        url = `${DJANGO_BASE}/register-parent/`;
        payload = {
          email: form.email,
          first_name: form.firstName,
          last_name: form.lastName,
          phone_number: `+91 ${form.phone}`,
          parent_username: form.userName,
          parent_password: form.password,
          confirm_password: form.confirmPassword,
        };
      } else {
        url = `${DJANGO_BASE}/register-student/`;
        payload = {
          first_name: form.firstName,
          last_name: form.lastName,
          phone_number: `+91 ${form.phone}`,
          student_username: form.userName,
          student_email: form.email,
          parent_email: form.parentEmail,
          password: form.password,
          confirm_password: form.confirmPassword,
        };
      }

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(JSON.stringify(data));
        return;
      }

      toast.success("Account created successfully! Redirecting...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch. Is Django running on port 8000?");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #2D5D7B, #A62D69)",
        position: "relative",
        overflow: "hidden",
        padding: "20px",
      }}
    >
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        {[...Array(12)].map((_, i) => (
          <motion.circle
            key={i}
            cx={Math.random() * 100 + "%"}
            cy={Math.random() * 100 + "%"}
            r={5 + Math.random() * 12}
            fill={i % 2 === 0 ? "#2D5D7B" : "#A62D69"}
            animate={{ cy: ["-10%", "110%"] }}
            transition={{
              repeat: Infinity,
              duration: 12 + Math.random() * 8,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </svg>

      <motion.div
        onClick={() => navigate("/login")}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          zIndex: 10,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          color: "white",
          fontWeight: "bold",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        ← Back to Login
      </motion.div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background: "white",
          width: "100%",
          maxWidth: "500px",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 5px 25px rgba(0,0,0,0.2)",
          zIndex: 1,
          position: "relative",
        }}
      >
        <h4
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#2D5D7B",
          }}
        >
          Create Account
        </h4>

        <form onSubmit={handleSubmit}>
          {/* FIRST + LAST NAME */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <div style={{ flex: 1 }}>
              <label>First Name</label>
              <motion.input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Enter First Name"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: errors.firstName
                    ? "1px solid #ff4d4f"
                    : "1px solid #2D5D7B",
                  marginTop: "5px",
                }}
                whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
              />
              {errors.firstName && (
                <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
                  {errors.firstName}
                </p>
              )}
            </div>

            <div style={{ flex: 1 }}>
              <label>Last Name</label>
              <motion.input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Enter Last Name"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: errors.lastName
                    ? "1px solid #ff4d4f"
                    : "1px solid #2D5D7B",
                  marginTop: "5px",
                }}
                whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
              />
              {errors.lastName && (
                <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* PHONE */}
          <label>Phone Number</label>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                padding: "10px",
                background: "#f0f0f0",
                border: "1px solid #2D5D7B",
                borderRadius: "8px 0 0 8px",
                color: "#555",
              }}
            >
              +91
            </span>
            <motion.input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "0 8px 8px 0",
                border: errors.phone
                  ? "1px solid #ff4d4f"
                  : "1px solid #2D5D7B",
              }}
            />
          </div>
          {errors.phone && (
            <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.phone}</p>
          )}

          {/* EMAIL */}
          <label>Email</label>
          <motion.input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter Email"
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: errors.email
                ? "1px solid #ff4d4f"
                : "1px solid #2D5D7B",
              marginTop: "5px",
              marginBottom: "15px",
            }}
            whileFocus={{ scale: 1.02, borderColor: "#A62D69" }}
          />
          {errors.email && (
            <p style={{ color: "#ff4d4f", fontSize: "12px" }}>{errors.email}</p>
          )}

          {/* ROLE */}
          <label>Role</label>
          <motion.select
            name="role"
            value={form.role}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #2D5D7B",
              marginTop: "5px",
              marginBottom: "15px",
            }}
          >
            <option value="student">Student</option>
            <option value="parent">Parent</option>
          </motion.select>

          {/* PARENT EMAIL - for students only */}
          {form.role === "student" && (
            <>
              <label>Parent Email</label>
              <motion.input
                type="email"
                name="parentEmail"
                value={form.parentEmail}
                onChange={handleChange}
                placeholder="Enter Parent Email"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: errors.parentEmail
                    ? "1px solid #ff4d4f"
                    : "1px solid #2D5D7B",
                  marginTop: "5px",
                  marginBottom: "15px",
                }}
              />
              {errors.parentEmail && (
                <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
                  {errors.parentEmail}
                </p>
              )}
            </>
          )}

          {/* USERNAME */}
          <label>User Name</label>
          <motion.input
            type="text"
            name="userName"
            value={form.userName}
            onChange={handleChange}
            placeholder="Enter User Name"
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: errors.userName
                ? "1px solid #ff4d4f"
                : "1px solid #2D5D7B",
              marginTop: "5px",
              marginBottom: "15px",
            }}
          />
          {errors.userName && (
            <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
              {errors.userName}
            </p>
          )}

          {/* PASSWORD */}
          <label>Password</label>
          <div style={{ position: "relative" }}>
            <motion.input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create Password"
              style={{
                width: "100%",
                padding: "10px 40px 10px 10px",
                borderRadius: "8px",
                border: errors.password
                  ? "1px solid #ff4d4f"
                  : "1px solid #2D5D7B",
                marginTop: "5px",
              }}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.password && (
            <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
              {errors.password}
            </p>
          )}

          {/* CONFIRM PASSWORD */}
          <label>Confirm Password</label>
          <div style={{ position: "relative" }}>
            <motion.input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              style={{
                width: "100%",
                padding: "10px 40px 10px 10px",
                borderRadius: "8px",
                border: errors.confirmPassword
                  ? "1px solid #ff4d4f"
                  : "1px solid #2D5D7B",
                marginTop: "5px",
              }}
            />
            <span
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.confirmPassword && (
            <p style={{ color: "#ff4d4f", fontSize: "12px" }}>
              {errors.confirmPassword}
            </p>
          )}

          <motion.button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "#2D5D7B",
              color: "#fff",
              fontSize: "16px",
              cursor: "pointer",
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Sign Up
          </motion.button>
        </form>
      </motion.div>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default Signup;
