import React, { useState } from "react";
import axios from "axios";
import "./stylel.css";

function FileUpload() {
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState([]);

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    // console.log("Selected Files:", selectedFiles); 

    if (selectedFiles.length > 0) {
      const previewUrls = selectedFiles.map(file => URL.createObjectURL(file));
      setFiles(selectedFiles);
      setPreview(previewUrls);
    } else {
      console.log("⚠️ No file selected");
      setFiles([]);
      setPreview([]);
    }
  };

  // Handle file upload
  const handleUpload = async () => {
    if (!files || files.length === 0) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    files.forEach(file => formData.append("myfiles", file));

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(res.data);
      setFiles([]);
      setPreview([]);
      document.getElementById("fileInput").value = "";
    } catch (error) {
      console.error("Upload error:", error);
      alert("File upload failed");
    }
  };

  return (
    <div className="upload-container">
      <h2>📂 File Upload</h2>
      <div className="upload-box">
        <input
          type="file"
          id="fileInput"
          multiple
          onChange={handleFileChange}
        />
        {preview.length > 0 &&
          preview.map((src, index) => (
            <img key={index} src={src} alt={`Preview ${index}`} className="preview" />
          ))
        }
        <button onClick={handleUpload}>Upload File</button>
      </div>
    </div>
  );
}

export default FileUpload;
