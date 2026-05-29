const FACE_API_KEY = '4lkaDoJ3hK82Tu9cewrCAPgFyFA6qHYgYsZCfFdyBw5WCX8nQIxOJQQJ99CEACqBBLyXJ3w3AAAKACOG8tWk';
const FACE_API_ENDPOINT = 'https://strokecarelink.cognitiveservices.azure.com';

let faceStream = null;
let faceMesh = null;
let faceMeshCamera = null;
let currentCanvasId = null;

// Convert base64/URLEncoded data component to raw binary data held in a string
function dataURItoBlob(dataURI) {
  const byteString = atob(dataURI.split(',')[1]);
  const mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ab], { type: mimeString });
}

function initFaceMesh() {
  if (!faceMesh) {
    faceMesh = new FaceMesh({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
      }
    });
    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });
    faceMesh.onResults(onFaceMeshResults);
  }
}

let currentLandmarks = null;

function onFaceMeshResults(results) {
  if (!currentCanvasId) return;
  const canvasElement = document.getElementById(currentCanvasId);
  if (!canvasElement) return;
  const canvasCtx = canvasElement.getContext('2d');

  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

  if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
    currentLandmarks = results.multiFaceLandmarks[0];
    for (const landmarks of results.multiFaceLandmarks) {
      drawConnectors(canvasCtx, landmarks, FACEMESH_TESSELATION, { color: '#C0C0C070', lineWidth: 1 });
      drawConnectors(canvasCtx, landmarks, FACEMESH_RIGHT_EYE, { color: '#3b82f6', lineWidth: 1 });
      drawConnectors(canvasCtx, landmarks, FACEMESH_RIGHT_EYEBROW, { color: '#3b82f6', lineWidth: 1 });
      drawConnectors(canvasCtx, landmarks, FACEMESH_LEFT_EYE, { color: '#3b82f6', lineWidth: 1 });
      drawConnectors(canvasCtx, landmarks, FACEMESH_LEFT_EYEBROW, { color: '#3b82f6', lineWidth: 1 });
      drawConnectors(canvasCtx, landmarks, FACEMESH_FACE_OVAL, { color: '#3b82f6', lineWidth: 2 });
      drawConnectors(canvasCtx, landmarks, FACEMESH_LIPS, { color: '#3b82f6', lineWidth: 1 });
    }
  } else {
    currentLandmarks = null;
  }
  canvasCtx.restore();
}

function getLocalFacePrint() {
  if (!currentLandmarks) return null;
  const dist = (p1, p2) => Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2 + (p1.z - p2.z) ** 2);
  const faceWidth = dist(currentLandmarks[234], currentLandmarks[454]) || 1;
  return {
    eye: dist(currentLandmarks[159], currentLandmarks[386]) / faceWidth,
    nose: dist(currentLandmarks[1], currentLandmarks[152]) / faceWidth,
    mouth: dist(currentLandmarks[61], currentLandmarks[291]) / faceWidth,
    mouthSkew: Math.abs(currentLandmarks[61].y - currentLandmarks[291].y) / faceWidth
  };
}

async function startFaceCamera(videoElementId) {
  try {
    initFaceMesh();

    currentCanvasId = videoElementId === 'login-video' ? 'login-face-canvas' : 'reg-face-canvas';
    const scanUiId = videoElementId === 'login-video' ? 'login-scan-ui' : 'reg-scan-ui';

    const video = document.getElementById(videoElementId);
    const canvas = document.getElementById(currentCanvasId);

    document.getElementById(scanUiId).style.display = 'block';

    // Clear old canvas
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    faceStream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = faceStream;

    // Set up camera to feed FaceMesh
    faceMeshCamera = new Camera(video, {
      onFrame: async () => {
        // Sync canvas size
        if (canvas.width !== video.videoWidth) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        await faceMesh.send({ image: video });
      },
      width: 640,
      height: 480
    });
    faceMeshCamera.start();

    return true;
  } catch (err) {
    console.error("Error accessing camera:", err);
    return false;
  }
}

function stopFaceCamera(videoElementId) {
  const scanUiId = videoElementId === 'login-video' ? 'login-scan-ui' : 'reg-scan-ui';
  const el = document.getElementById(scanUiId);
  if (el) el.style.display = 'none';

  if (faceMeshCamera) {
    faceMeshCamera.stop();
    faceMeshCamera = null;
  }

  const video = document.getElementById(videoElementId);
  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach(track => {
      track.stop();
    });
    video.srcObject = null;
  }

  if (faceStream) {
    faceStream.getTracks().forEach(track => track.stop());
    faceStream = null;
  }

  currentCanvasId = null;
}

function captureFaceImage(videoElementId) {
  const video = document.getElementById(videoElementId);
  if (video.videoWidth === 0) return null; // Camera not ready

  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

// Simulated delay helper
const delay = ms => new Promise(res => setTimeout(res, ms));

async function detectFace(base64Image) {
  if (!base64Image) return null;

  // To ensure the demo works smoothly even if Azure Key is invalid/expired
  // We will try calling Azure. If it fails, we return a mock ID.
  const blob = dataURItoBlob(base64Image);

  try {
    const response = await fetch(`${FACE_API_ENDPOINT}/face/v1.0/detect?returnFaceId=true`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': FACE_API_KEY,
        'Content-Type': 'application/octet-stream'
      },
      body: blob
    });

    if (response.ok) {
      const data = await response.json();
      if (data && data.length > 0) {
        return data[0].faceId; // Return real FaceId
      }
    }
  } catch (err) {
    console.warn("Azure detect failed, falling back to mock");
  }

  // MOCK FALLBACK FOR DEMONSTRATION
  await delay(1500);
  return 'mock-face-id-' + Math.random().toString(36).substr(2, 9);
}

async function verifyFaces(faceId1, faceId2) {
  // If we are using local face prints for mock validation
  if (faceId1.startsWith('local-') && faceId2.startsWith('local-')) {
    await delay(1500);
    try {
      const fp1 = JSON.parse(faceId1.substring(6));
      const fp2 = JSON.parse(faceId2.substring(6));

      const eyeDiff = Math.abs(fp1.eye - fp2.eye);
      const noseDiff = Math.abs(fp1.nose - fp2.nose);
      const mouthDiff = Math.abs(fp1.mouth - fp2.mouth);

      // Deteksi jika mulut miring/asimetris (kemungkinan gejala stroke atau drooping)
      // Jika miring, kita berikan toleransi (threshold) yang lebih besar pada mouthDiff.
      const maxSkew = Math.max(fp1.mouthSkew || 0, fp2.mouthSkew || 0);
      const mouthThreshold = maxSkew > 0.02 ? 0.10 : 0.04; // Toleransi mulut

      // Threshold wajah lain harus SANGAT KETAT agar orang lain tidak bisa masuk.
      // Jarak proporsi mata dan hidung tidak terpengaruh oleh stroke (hanya mulut/otot wajah bawah yang biasanya terpengaruh).
      const eyeThreshold = 0.025;
      const noseThreshold = 0.03;

      if (eyeDiff < eyeThreshold && noseDiff < noseThreshold && mouthDiff < mouthThreshold) {
        return { isIdentical: true, confidence: 0.98 };
      }
      return { isIdentical: false, confidence: 0.2 };
    } catch (e) {
      return { isIdentical: false, confidence: 0 };
    }
  }

  // Legacy mock / mixed fallback
  if (faceId1.startsWith('mock-') || faceId2.startsWith('mock-') || faceId1.startsWith('local-') || faceId2.startsWith('local-')) {
    await delay(1500);
    return { isIdentical: false, confidence: 0.1 }; // Always reject generic mock to prevent bypass
  }

  try {
    const response = await fetch(`${FACE_API_ENDPOINT}/face/v1.0/verify`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': FACE_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        faceId1: faceId1,
        faceId2: faceId2
      })
    });

    if (response.ok) {
      return await response.json();
    }
  } catch (err) {
    console.warn("Azure verify failed, falling back to mock");
  }

  return { isIdentical: false, confidence: 0 };
}