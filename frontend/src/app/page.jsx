"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import UserTable from "../components/UserTable";
import AttendanceTable from "../components/AttendanceTable";
import api from "../utils/api"; // Assuming you have an API utility for making requests
import * as faceapi from "face-api.js";
import FaceCompare from "@/components/FaceCompare";
import FaceRecognition from "@/components/FaceRecognition";

export default function HomePage() {
  const [users, setUsers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [aadhaar, setAadhaar] = useState("");
  const [msg, setMsg] = useState("");

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersResponse = await api.get("/api/users");
        setUsers(usersResponse.data);

        const attendanceResponse = await api.get("/api/attendance");
        setAttendance(attendanceResponse.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        // Handle errors appropriately
      }
    };

    fetchData();
  }, []);

  const videoRef = useRef(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [detections, setDetections] = useState([]);

  const [activeTab, setActiveTab] = useState("recognition");

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      try {
        await Promise.all([
          faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
        console.log("✅ All models loaded");
      } catch (error) {
        console.error("Failed to load models:", error);
      }
    };

    loadModels();
  }, []);

  if (!modelsLoaded) {
    return (
      <div className="app-loading">
        <p>Loading face recognition models...</p>
      </div>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold mb-6 text-center">Face Recognition & Mark Attendance</h1>
      <div className="flex gap-2 justify-center mb-5">
        <Link href="/register">
          <button className="bg-blue-700 text-white px-4 py-2 rounded">
            Register New User
          </button>
        </Link>
      </div>
      <div className="flex items-center flex-col mb-5">
      {modelsLoaded ? (
        <>
          <FaceCompare />
        </>
      ) : (
        <p>Loading models...</p>
      )}

      <div className="my-4">
        <h3 className="font-bold">No face detected? Mark manually:</h3>
        <input
          value={aadhaar}
          onChange={(e) => setAadhaar(e.target.value)}
          placeholder="Aadhaar Number"
          className="border rounded px-3 py-1"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded ml-3">
          Mark Attendance
        </button>
        <span className="block mt-2 text-red-600 font-bold">{msg}</span>
      </div>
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
