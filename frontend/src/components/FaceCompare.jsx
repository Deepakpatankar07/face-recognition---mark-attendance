// // import React, { useEffect, useState } from "react";
// // import * as faceapi from "face-api.js";

// // const FaceCompare = ({ videoRef }) => {
// //   const [matchResult, setMatchResult] = useState(null);

// //   useEffect(() => {
// //     const runComparison = async () => {
// //       if (!videoRef.current) return;

// //       try {
// //         // --- Load the REFERENCE IMAGE (stored by multer in /uploads) ---
// //         const API_BASE =
// //           process.env.REACT_APP_API_URL || "http://localhost:5000";

// //         const mainImage = await faceapi.fetchImage(
// //           `${API_BASE}/uploads/1755529737214.jpg`
// //         );

// //         console.log("Main Image", mainImage);

// //         const results = await faceapi
// //           .detectAllFaces(mainImage)
// //           .withFaceLandmarks()
// //           .withFaceDescriptors();

// //         if (!results.length) {
// //           alert("⚠️ No face detected in reference image");
// //           return;
// //         }

// //         // Create a matcher with the reference image descriptor
// //         const faceMatcher = new faceapi.FaceMatcher(results);

// //         // --- Every 2s check live camera for a face ---
// //         const interval = setInterval(async () => {
// //           if (!videoRef.current) return;

// //           const singleResult = await faceapi
// //             .detectSingleFace(
// //               videoRef.current,
// //             )
// //             .withFaceLandmarks()
// //             .withFaceDescriptor();

// //           if (singleResult) {
// //             const bestMatch = faceMatcher.findBestMatch(
// //               singleResult.descriptor
// //             );

// //             console.log("Best Match:", bestMatch.toString());
// //             setMatchResult(bestMatch.toString());

// //             if (bestMatch.label !== "unknown") {
// //               alert(`✅ Face Matched: ${bestMatch.toString()}`);
// //               clearInterval(interval); // stop checking after success
// //             }
// //           }
// //         }, 2000);

// //         return () => clearInterval(interval);
// //       } catch (err) {
// //         console.error("❌ Face comparison error:", err);
// //       }
// //     };

// //     runComparison();
// //   }, [videoRef]);

// //   return (
// //     <div>
// //       <h2>Face Compare</h2>
// //       {matchResult ? <p>Result: {matchResult}</p> : <p>Comparing faces...</p>}
// //     </div>
// //   );
// // };

// // export default FaceCompare;




// import React, { useEffect, useRef, useState } from "react";
// import * as faceapi from "face-api.js";

// const FaceCompare = () => {
//   const videoRef = useRef(null);
//   const [matchResult, setMatchResult] = useState(null);

//   useEffect(() => {
//     navigator.mediaDevices
//       .getUserMedia({ video: {} })
//       .then((stream) => {
//         videoRef.current.srcObject = stream;
//       })
//       .catch((err) => console.error("Camera error:", err));
//   }, []);

//   const handleVideoOnPlay = () => {
//     console.log("📹 Video playing for FaceCompare");
//   };

//   const compareFace = async () => {
//     try {
//       const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

//       // Load reference image
//       const refImage = await faceapi.fetchImage(`${API_BASE}/uploads/1755529737214.jpg`);
//       const refDetections = await faceapi
//         .detectSingleFace(refImage)
//         .withFaceLandmarks()
//         .withFaceDescriptor();

//       if (!refDetections) {
//         alert("⚠️ No face detected in reference image");
//         return;
//       }

//       const faceMatcher = new faceapi.FaceMatcher([refDetections]);

//       // Detect face in live video
//       const liveResult = await faceapi
//         .detectSingleFace(videoRef.current)
//         .withFaceLandmarks()
//         .withFaceDescriptor();

//       if (!liveResult) {
//         setMatchResult("No face detected in live video");
//         return;
//       }

//       const bestMatch = faceMatcher.findBestMatch(liveResult.descriptor);
//       setMatchResult(bestMatch.toString());
//     } catch (err) {
//       console.error("❌ Comparison error:", err);
//     }
//   };

//   return (
//     <div className="face-compare-container">
//       <h2>Face Compare</h2>
//       <video
//         ref={videoRef}
//         autoPlay
//         muted
//         onPlay={handleVideoOnPlay}
//         width="480"
//         height="360"
//         className="video-stream"
//       />
//       <button onClick={compareFace} className="compare-button">
//         Compare Face
//       </button>
//       {matchResult && <p>Result: {matchResult}</p>}
//     </div>
//   );
// };

// export default FaceCompare;





import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";

const FaceCompare = () => {
  const videoRef = useRef(null);
  const [matchResult, setMatchResult] = useState(null);

  useEffect(() => {
    // Start webcam
    navigator.mediaDevices
      .getUserMedia({ video: {} })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Camera error:", err));
  }, []);

  const compareFace = async () => {
    try {
      // 1️⃣ Capture face from live video
      const liveDetection = await faceapi
        .detectSingleFace(videoRef.current)
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!liveDetection) {
        setMatchResult("⚠️ No face detected in live video");
        return;
      }

      // 2️⃣ Get all registered users from backend
      const { data: users } = await axios.get("http://localhost:4000/api/users");

      if (!users.length) {
        setMatchResult("❌ No registered users found");
        return;
      }

      // 3️⃣ Build labeled descriptors for each user
      const labeledDescriptors = users
        .filter((u) => u.faceDescriptor && u.faceDescriptor.length)
        .map(
          (u) =>
            new faceapi.LabeledFaceDescriptors(
              `${u.name} (${u.aadhaar})`, // label
              [new Float32Array(u.faceDescriptor)] // descriptor back to Float32Array
            )
        );

      if (!labeledDescriptors.length) {
        setMatchResult("❌ No valid descriptors in DB");
        return;
      }

      const faceMatcher = new faceapi.FaceMatcher(labeledDescriptors);

      // 4️⃣ Compare live face against stored ones
      const bestMatch = faceMatcher.findBestMatch(liveDetection.descriptor);

      setMatchResult(bestMatch.toString());

      if (bestMatch.label !== "unknown") {
        // Optionally: Mark attendance in backend
        await axios.post("http://localhost:4000/api/attendance/mark", {
          aadhaar: bestMatch.label.match(/\((\d{12})\)/)?.[1], // extract Aadhaar from label
        });
        alert(`✅ Attendance marked for ${bestMatch.label}`);
      }
    } catch (err) {
      console.error("❌ Comparison error:", err);
      setMatchResult("Error during face comparison");
    }
  };

  return (
    <div className="face-compare-container">
      <h2>Face Compare</h2>
      <video
        ref={videoRef}
        autoPlay
        muted
        width="480"
        height="360"
        className="video-stream"
      />
      <button
        onClick={compareFace}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
      >
        Compare Face
      </button>
      {matchResult && <p>Result: {matchResult}</p>}
    </div>
  );
};

export default FaceCompare;
