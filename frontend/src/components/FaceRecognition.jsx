// // import React, { useEffect, useRef, useState } from 'react';
// // import * as faceapi from 'face-api.js';
// // import './FaceRecognition.css';

// // const FaceRecognition = ({ videoRef, handleVideoOnPlay, detections }) => {
// //   const [capturedImages, setCapturedImages] = useState([]);

// //   useEffect(() => {
// //     const startVideo = () => {
// //       navigator.mediaDevices
// //         .getUserMedia({ video: {} })
// //         .then((stream) => {
// //           videoRef.current.srcObject = stream;
// //         })
// //         .catch((err) => console.error(err));
// //     };

// //     startVideo();
// //   }, [videoRef]);

// //   useEffect(() => {
// //     if (videoRef.current) {
// //       videoRef.current.addEventListener('play', () => {
// //         const canvas = faceapi.createCanvasFromMedia(videoRef.current);
// //         const displaySize = {
// //           width: videoRef.current.width,
// //           height: videoRef.current.height,
// //         };
// //         faceapi.matchDimensions(canvas, displaySize);

// //         const drawDetections = () => {
// //           const context = canvas.getContext('2d');
// //           context.clearRect(0, 0, canvas.width, canvas.height);
// //           const resizedDetections = faceapi.resizeResults(detections, displaySize);
// //           faceapi.draw.drawDetections(canvas, resizedDetections);
// //           faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
// //           faceapi.draw.drawFaceExpressions(canvas, resizedDetections);
// //         };

// //         if (detections.length > 0) {
// //           drawDetections();
// //         }
// //       });
// //     }
// //   }, [detections, videoRef]);

// //   const captureImage = () => {
// //     const video = videoRef.current;

// //     if (video) {
// //       const canvas = document.createElement('canvas');
// //       canvas.width = video.videoWidth;
// //       canvas.height = video.videoHeight;

// //       const context = canvas.getContext('2d');
// //       context.drawImage(video, 0, 0, canvas.width, canvas.height);

// //       // Draw detections and expressions on the canvas
// //       if (detections.length > 0) {
// //         const resizedDetections = faceapi.resizeResults(detections, {
// //           width: canvas.width,
// //           height: canvas.height,
// //         });
// //         faceapi.draw.drawDetections(canvas, resizedDetections);
// //         faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
// //         faceapi.draw.drawFaceExpressions(canvas, resizedDetections);
// //       }

// //       const dataUrl = canvas.toDataURL('image/jpeg');
// //       setCapturedImages([...capturedImages, dataUrl]);

// //       const byteString = atob(dataUrl.split(',')[1]);
// //       const mimeString = dataUrl.split(',')[0].split(':')[1].split(';')[0];
// //       const ab = new ArrayBuffer(byteString.length);
// //       const ia = new Uint8Array(ab);
// //       for (let i = 0; i < byteString.length; i++) {
// //         ia[i] = byteString.charCodeAt(i);
// //       }
// //       const blob = new Blob([ab], { type: mimeString });

// //       const formData = new FormData();
// //       formData.append('image', blob, 'capture.jpg');

// //       fetch('http://localhost:5000/upload', {
// //         method: 'POST',
// //         body: formData,
// //       })
// //         .then((response) => {
// //           if (!response.ok) {
// //             throw new Error('Failed to upload image.');
// //           }
// //           return response.json();
// //         })
// //         .then((data) => {
// //           console.log('Image saved successfully', data);
// //         })
// //         .catch((error) => {
// //           console.error('Error saving image:', error);
// //         });
// //     }
// //   };

// //   return (
// //     <div className="face-recognition-container">
// //       <video
// //         ref={videoRef}
// //         autoPlay
// //         muted
// //         onPlay={handleVideoOnPlay}
// //         width="720"
// //         height="560"
// //         className="video-stream"
// //       />
// //       <button onClick={captureImage} className="capture-button">
// //         Capture Image
// //       </button>
// //       <div className="captured-images-container">
// //         {capturedImages.map((image, index) => (
// //           <img
// //             key={index}
// //             src={image}
// //             alt={`Captured ${index}`}
// //             className="captured-image"
// //           />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default FaceRecognition;



// import React, { useEffect, useRef, useState } from "react";
// import * as faceapi from "face-api.js";
// import "./FaceRecognition.css";

// const FaceRecognition = () => {
//   const videoRef = useRef(null);
//   const [detections, setDetections] = useState([]);
//   const [capturedImages, setCapturedImages] = useState([]);

//   useEffect(() => {
//     navigator.mediaDevices
//       .getUserMedia({ video: {} })
//       .then((stream) => {
//         videoRef.current.srcObject = stream;
//       })
//       .catch((err) => console.error("Camera error:", err));
//   }, []);

//   const handleVideoOnPlay = () => {
//     setInterval(async () => {
//       if (videoRef.current) {
//         const detection = await faceapi
//           .detectSingleFace(videoRef.current)
//           .withFaceLandmarks()
//           .withFaceDescriptor();
//         if (detection) setDetections([detection]);
//       }
//     }, 200);
//   };

//   const captureImage = async () => {
//     const video = videoRef.current;
//     if (!video) return;

//     const canvas = document.createElement("canvas");
//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;

//     const ctx = canvas.getContext("2d");
//     ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

//     const dataUrl = canvas.toDataURL("image/jpeg");
//     setCapturedImages([...capturedImages, dataUrl]);

//     // Convert to Blob and upload
//     const byteString = atob(dataUrl.split(",")[1]);
//     const mimeString = dataUrl.split(",")[0].split(":")[1].split(";")[0];
//     const ab = new ArrayBuffer(byteString.length);
//     const ia = new Uint8Array(ab);
//     for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
//     const blob = new Blob([ab], { type: mimeString });

//     const formData = new FormData();
//     formData.append("image", blob, "capture.jpg");

//     try {
//       const res = await fetch("http://localhost:5000/upload", {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       console.log("✅ Uploaded:", data);
//     } catch (err) {
//       console.error("❌ Upload error:", err);
//     }
//   };

//   return (
//     <div className="face-recognition-container">
//       <h2>Face Recognition</h2>
//       <video
//         ref={videoRef}
//         autoPlay
//         muted
//         onPlay={handleVideoOnPlay}
//         width="480"
//         height="360"
//         className="video-stream"
//       />
//       <button onClick={captureImage} className="capture-button">
//         Capture Image
//       </button>
//       <div className="captured-images-container">
//         {capturedImages.map((img, i) => (
//           <img key={i} src={img} alt={`Capture ${i}`} className="captured-image" />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FaceRecognition;




// import React, { useEffect, useRef, useState } from "react";
// import * as faceapi from "face-api.js";

// const FaceRecognition = ({ setDescriptor }) => {
//   const videoRef = useRef(null);
//   const [msg, setMsg] = useState("");

//   useEffect(() => {
//     // Load models
//     const loadModels = async () => {
//       const MODEL_URL = "/models";
//       await Promise.all([
//         faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
//         faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
//         faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
//       ]);
//       console.log("✅ Face models loaded");

//       // Start camera
//       navigator.mediaDevices
//         .getUserMedia({ video: {} })
//         .then((stream) => {
//           if (videoRef.current) videoRef.current.srcObject = stream;
//         })
//         .catch((err) => console.error("Camera error:", err));
//     };

//     loadModels();
//   }, []);

//   const captureFace = async () => {
//     if (!videoRef.current) return;

//     const detection = await faceapi
//       .detectSingleFace(videoRef.current)
//       .withFaceLandmarks()
//       .withFaceDescriptor();

//     if (!detection) {
//       setMsg("⚠️ No face detected, try again.");
//       return;
//     }

//     const descriptorArray = Array.from(detection.descriptor);

//     console.log("✅ Face descriptor captured:", descriptorArray);
//     setDescriptor(descriptorArray); // ✅ update parent state
//     setMsg("✅ Face captured successfully!");
//   };

//   return (
//     <div className="face-recognition-container">
//       <video
//         ref={videoRef}
//         autoPlay
//         muted
//         width="480"
//         height="360"
//         className="video-stream"
//       />
//       <button
//         type="button"
//         onClick={captureFace}
//         className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
//       >
//         Capture Face
//       </button>
//       <p className="text-sm mt-1">{msg}</p>
//     </div>
//   );
// };

// export default FaceRecognition;





import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import api from "@/utils/api";

export default function FaceCompare({ onMarked }) {
  const videoRef = useRef(null);
  const [labeledDescriptors, setLabeledDescriptors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState("");

  // Start webcam once
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: {} })
      .then((stream) => { if (videoRef.current) videoRef.current.srcObject = stream; })
      .catch((err) => console.error("Camera error:", err));
  }, []);

  // Load users & build descriptors once
  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const { data: users } = await api.get("/api/users");
        const descriptors = users
          .filter(u => Array.isArray(u.faceDescriptor) && u.faceDescriptor.length)
          .map(u => new faceapi.LabeledFaceDescriptors(
            // Keep the id in label for easy extraction
            `${u._id}::${u.name}::${u.aadhaar}`,
            [new Float32Array(u.faceDescriptor)]
          ));
        if (isMounted) setLabeledDescriptors(descriptors);
      } catch (e) {
        console.error("Load users error:", e);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => { isMounted = false; };
  }, []);

  const compare = async () => {
    if (!labeledDescriptors.length) {
      setResult("⚠️ No user descriptors loaded");
      return;
    }
    try {
      const live = await faceapi
        .detectSingleFace(videoRef.current)
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!live) {
        setResult("⚠️ No face detected");
        return;
      }

      const matcher = new faceapi.FaceMatcher(labeledDescriptors);
      const bestMatch = matcher.findBestMatch(live.descriptor);

      setResult(bestMatch.toString()); // e.g. "64fb...::Alice::123... (distance: 0.42)"

      if (bestMatch.label !== "unknown") {
        const [userId] = bestMatch.label.split("::");
        const { data } = await api.post("/api/attendance/mark", { userId });
        if (data?.success) {
          onMarked?.(data.record); // let parent update UI
          alert(
            data.duplicate
              ? `ℹ️ Already marked for today: ${data.record.userId.name}`
              : `✅ Attendance marked: ${data.record.userId.name}`
          );
        }
      }
    } catch (e) {
      console.error("Compare error:", e);
      setResult("❌ Error during comparison");
    }
  };

  return (
    <div className="face-compare-container">
      <h2 className="font-semibold mb-2">Face Compare</h2>
      <video ref={videoRef} autoPlay muted width="480" height="360" className="video-stream" />
      <button
        onClick={compare}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
      >
        {loading ? "Loading..." : "Compare Face"}
      </button>
      {result && <p className="mt-2 text-sm">{result}</p>}
    </div>
  );
}
