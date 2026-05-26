import { useState } from "react";

function UploadForm() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    console.log("Uploading:", file.name);

    // Backend API call comes later
  };

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "30px",
        borderRadius: "15px",
        width: "400px",
        textAlign: "center",
      }}
    >
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{
          marginBottom: "20px",
          color: "white",
        }}
      />

      <br />

      <button
        onClick={handleUpload}
        style={{
          backgroundColor: "#3b82f6",
          border: "none",
          padding: "12px 20px",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Upload Video
      </button>
    </div>
  );
}

export default UploadForm;