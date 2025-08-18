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
import { useEffect, useState } from "react";
import Link from "next/link";
import UserTable from "@/components/UserTable";
import AttendanceTable from "@/components/AttendanceTable";
import api from "@/utils/api";
import * as faceapi from "face-api.js";
import FaceCompare from "@/components/FaceCompare";

export default function HomePage() {
  const [users, setUsers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [aadhaar, setAadhaar] = useState("");
  const [msg, setMsg] = useState("");
  const [modelsLoaded, setModelsLoaded] = useState(false);

  // Load face-api models once
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
      setModelsLoaded(true);
    };
    loadModels().catch(err => console.error("Failed to load models:", err));
  }, []);

  // Fetch initial users & attendance
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, attRes] = await Promise.all([
          api.get("/api/users"),
          api.get("/api/attendance"),
        ]);
        setUsers(usersRes.data);
        setAttendance(attRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  // Manual mark attendance by Aadhaar
  const markManual = async () => {
    setMsg("");
    try {
      const aadhaarClean = (aadhaar || "").trim();
      if (!/^\d{12}$/.test(aadhaarClean)) {
        setMsg("❌ Enter a valid 12-digit Aadhaar");
        return;
      }
      const { data } = await api.post("/api/attendance/mark", { aadhaar: aadhaarClean });
      if (data?.success) {
        setMsg(
          data.duplicate
            ? `ℹ️ Already marked for today: ${data.record.userId?.name || aadhaarClean}`
            : `✅ Marked for: ${data.record.userId?.name || aadhaarClean}`
        );
        // Refresh attendance list (or push new record)
        setAttendance(prev => [data.record, ...prev]);
      } else {
        setMsg("❌ Failed to mark attendance");
      }
    } catch (e) {
      console.error(e);
      setMsg(e.response?.data?.error || "Server error");
    }
  };

  if (!modelsLoaded) {
    return (
      <div className="app-loading">
        <p>Loading face recognition models...</p>
      </div>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold mb-6 text-center">Mark Attendance</h1>

      <div className="flex gap-2 justify-center mb-5">
        <Link href="/register">
          <button className="bg-blue-700 text-white px-4 py-2 rounded">Register New User</button>
        </Link>
      </div>

      {/* Face comparison and automatic mark */}
      <FaceCompare
        onMarked={(record) => {
          // keep UI in sync after face-mark
          setAttendance(prev => [record, ...prev]);
        }}
      />

      {/* Manual fallback */}
      <div className="my-4">
        <h3 className="font-bold">No face detected? Mark manually:</h3>
        <input
          value={aadhaar}
          onChange={(e) => setAadhaar(e.target.value)}
          placeholder="Aadhaar Number"
          className="border rounded px-3 py-1"
        />
        <button onClick={markManual} className="bg-blue-600 text-white px-4 py-2 rounded ml-3">
          Mark Attendance
        </button>
        <span className="block mt-2 text-red-600 font-bold">{msg}</span>
      </div>

      <div className="flex gap-5">
        <div className="flex-1">
          <UserTable users={users} />
        </div>
        <div className="flex-1">
          <AttendanceTable records={attendance} />
        </div>
      </div>
    </section>
  );
}
