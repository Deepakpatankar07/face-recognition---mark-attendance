// // "use client";
// // import { useState, useEffect, useRef } from "react";
// // import * as faceapi from "face-api.js";
// // import Link from "next/link";
// // import FaceRecognition from "@/components/FaceRecognition";

// // export default function RegisterPage() {
// //   const [form, setForm] = useState({ name: "", aadhaar: "" });
// //   const [descriptor, setDescriptor] = useState(null);
// //   const [msg, setMsg] = useState("");

// //   const videoRef = useRef(null);
// //   const [modelsLoaded, setModelsLoaded] = useState(false);
// //   const [detections, setDetections] = useState([]);

// //   useEffect(() => {
// //     // Load face-api.js models
// //     const loadModels = async () => {
// //       const MODEL_URL = "/models";
// //       await Promise.all([
// //         faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
// //         faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
// //         faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
// //       ]);

// //       console.log("✅ All models loaded");
// //       setModelsLoaded(true);
// //     };

// //     loadModels();
// //   }, []);

// //   async function handleRegister(e) {
// //     e.preventDefault();
// //     if (!descriptor) return setMsg("Please capture face first.");
// //     try {
// //       const response = await api.post(
// //         "/api/users/register",
// //         {
// //           ...form,
// //           descriptor,
// //         },
// //         {
// //           headers: { "Content-Type": "application/json" },
// //         }
// //       );

// //       if (response.data.success) {
// //         setMsg(`Registered! Your user ID is ${response.data.userId}`);
// //         setTimeout(() => (window.location.href = "/"), 1500);
// //       } else {
// //         setMsg(`Error: ${response.data.error || "Unknown"}`);
// //       }
// //     } catch (error) {
// //       setMsg(
// //         `Error: ${
// //           error.response?.data?.error || error.message || "Unknown error"
// //         }`
// //       );
// //     }
// //   }

// //   return (
// //     <div>
// //       <h1 className="text-2xl font-bold mb-3 text-center">Register New User</h1>
// //       <form className="rounded px-6 py-6 mb-6 shadow" onSubmit={handleRegister}>
// //         <label>
// //           Name:
// //           <input
// //             value={form.name}
// //             onChange={(e) => setForm({ ...form, name: e.target.value })}
// //             required
// //             className="block border rounded px-3 py-2 my-2 w-sm"
// //           />
// //         </label>
// //         <label>
// //           Aadhaar:
// //           <input
// //             value={form.aadhaar}
// //             onChange={(e) => setForm({ ...form, aadhaar: e.target.value })}
// //             required
// //             pattern="\d{12}"
// //             maxLength={12}
// //             className="block border rounded px-3 py-2 my-2 w-full"
// //           />
// //         </label>
// //         <FaceRecognition/>
// //         <button className="bg-blue-700 text-white px-4 py-2 rounded">
// //           Register
// //         </button>
// //         <span className="block mt-2 text-green-700 font-bold">{msg}</span>
// //       </form>
// //       <Link href="/">
// //         <button className="bg-gray-500 text-white px-4 py-2 rounded">
// //           Back
// //         </button>
// //       </Link>
// //     </div>
// //   );
// // }

// // "use client";
// // import { useState } from "react";
// // import Link from "next/link";
// // import FaceRecognition from "@/components/FaceRecognition";
// // import api from "@/utils/api"; // Adjust the import based on your API setup

// // export default function RegisterPage() {
// //   const [form, setForm] = useState({ name: "", aadhaar: "" });
// //   const [descriptor, setDescriptor] = useState(null);
// //   const [msg, setMsg] = useState("");

// //   async function handleRegister() {
// //     e.preventDefault();
// //     if (!descriptor) return setMsg("⚠️ Please capture face first.");

// //     try {
// //       const response = await api.post(
// //         "/api/users/register",
// //         {
// //           ...form,
// //           faceDescriptor: descriptor,
// //         },
// //         { headers: { "Content-Type": "application/json" } }
// //       );

// //       setMsg(`✅ Registered! User ID: ${response.data._id}`);
// //       setTimeout(() => (window.location.href = "/"), 1500);
// //     } catch (error) {
// //       setMsg(
// //         `❌ Error: ${
// //           error.response?.data?.error || error.message || "Unknown error"
// //         }`
// //       );
// //     }
// //   }

// //   return (
// //     <div className="flex justify-center items-center flex-col">
// //       <h1 className="text-2xl font-bold mb-3 text-center">Register New User</h1>
// //       <form className="max-w-4xl rounded px-6 py-6 mb-6 shadow" onSubmit={handleRegister}>
// //         <label>
// //           Name:
// //           <input
// //             value={form.name}
// //             onChange={(e) => setForm({ ...form, name: e.target.value })}
// //             required
// //             className="block border rounded px-3 py-2 my-2 w-sm"
// //           />
// //         </label>
// //         <label>
// //           Aadhaar:
// //           <input
// //             value={form.aadhaar}
// //             onChange={(e) => setForm({ ...form, aadhaar: e.target.value })}
// //             required
// //             pattern="\d{12}"
// //             maxLength={12}
// //             className="block border rounded px-3 py-2 my-2 w-full"
// //           />
// //         </label>

// //         {/* ✅ Pass setter */}
// //         <FaceRecognition setDescriptor={setDescriptor} />

// //         <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded mt-3">
// //           Register
// //         </button>
// //         <span className="block mt-2 text-green-700 font-bold">{msg}</span>
// //       </form>
// //       <Link href="/">
// //         <button className="bg-gray-500 text-white px-4 py-2 rounded">
// //           Back
// //         </button>
// //       </Link>
// //     </div>
// //   );
// // }

// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import FaceRecognition from "@/components/FaceRecognition";
// import api from "@/utils/api"; // Adjust based on your API setup

// export default function RegisterPage() {
//   const [form, setForm] = useState({ name: "", aadhaar: "" });
//   const [descriptor, setDescriptor] = useState(null);
//   const [msg, setMsg] = useState("");

//   async function handleRegister(e) {
//     // ✅ accept event
//     e.preventDefault(); // ✅ prevent page reload
//     if (!descriptor) return setMsg("⚠️ Please capture face first.");

//     try {
//       const response = await api.post(
//         "/api/users/register",
//         {
//           ...form,
//           faceDescriptor: descriptor,
//         },
//         { headers: { "Content-Type": "application/json" } }
//       );

//       setMsg(`✅ Registered! User ID: ${response.data._id}`);
//       setTimeout(() => (window.location.href = "/"), 1500);
//     } catch (error) {
//       setMsg(
//         `❌ Error: ${
//           error.response?.data?.error || error.message || "Unknown error"
//         }`
//       );
//     }
//   }

//   return (
//     <div className="flex justify-center items-center flex-col">
//       <h1 className="text-2xl font-bold mb-3 text-center">Register New User</h1>

//       {/* ✅ Corrected: pass `handleRegister` properly */}
//       <form
//         className="max-w-4xl rounded px-6 py-6 mb-6 shadow"
//         onSubmit={handleRegister}
//       >
//         <label>
//           Name:
//           <input
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             required
//             className="block border rounded px-3 py-2 my-2 w-sm"
//           />
//         </label>
//         <label>
//           Aadhaar:
//           <input
//             value={form.aadhaar}
//             onChange={(e) => setForm({ ...form, aadhaar: e.target.value })}
//             required
//             pattern="\d{12}"
//             maxLength={12}
//             className="block border rounded px-3 py-2 my-2 w-full"
//           />
//         </label>

//         {/* ✅ Pass setter to FaceRecognition */}
//         <FaceRecognition setDescriptor={setDescriptor} />

//         <button
//           type="submit"
//           disabled={!descriptor}
//           className={`px-4 py-2 rounded mt-3 ${
//             descriptor ? "bg-blue-700 text-white" : "bg-gray-400 text-gray-200"
//           }`}
//         >
//           Register
//         </button>

//         <span className="block mt-2 text-green-700 font-bold">{msg}</span>
//       </form>

//       <Link href="/">
//         <button className="bg-gray-500 text-white px-4 py-2 rounded">
//           Back
//         </button>
//       </Link>
//     </div>
//   );
// }





"use client";
import { useState } from "react";
import Link from "next/link";
import FaceRecognition from "@/components/FaceRecognition";
import api from "@/utils/api"; // Adjust based on your API setup

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", aadhaar: "" });
  const [descriptor, setDescriptor] = useState(null);
  const [msg, setMsg] = useState("");

  async function handleRegister(e) {   // ✅ accept event
    e.preventDefault();                // ✅ prevent page reload
    if (!descriptor) return setMsg("⚠️ Please capture face first.");

    try {
      const response = await api.post(
        "/api/users/register",
        {
          ...form,
          faceDescriptor: descriptor,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      setMsg(`✅ Registered! User ID: ${response.data._id}`);
      setTimeout(() => (window.location.href = "/"), 1500);
    } catch (error) {
      setMsg(
        `❌ Error: ${
          error.response?.data?.error || error.message || "Unknown error"
        }`
      );
    }
  }

  return (
    <div className="flex justify-center items-center flex-col">
      <h1 className="text-2xl font-bold mb-3 text-center">Register New User</h1>

      {/* ✅ Corrected: pass `handleRegister` properly */}
      <form
        className="max-w-4xl rounded px-6 py-6 mb-6 shadow"
        onSubmit={handleRegister}
      >
        <label>
          Name:
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="block border rounded px-3 py-2 my-2 w-sm"
          />
        </label>
        <label>
          Aadhaar:
          <input
            value={form.aadhaar}
            onChange={(e) => setForm({ ...form, aadhaar: e.target.value })}
            required
            pattern="\d{12}"
            maxLength={12}
            className="block border rounded px-3 py-2 my-2 w-full"
          />
        </label>

        {/* ✅ Pass setter to FaceRecognition */}
        <FaceRecognition setDescriptor={setDescriptor} />

        <button
          type="submit" // ✅ submit button
          className="bg-blue-700 text-white px-4 py-2 rounded mt-3"
        >
          Register
        </button>
        <span className="block mt-2 text-green-700 font-bold">{msg}</span>
      </form>

      <Link href="/">
        <button className="bg-gray-500 text-white px-4 py-2 rounded">
          Back
        </button>
      </Link>
    </div>
  );
}
