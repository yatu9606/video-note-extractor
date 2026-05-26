import { useState } from 'react'
import axios from 'axios'
import ReactMarkdown from 'react-markdown'

function VideoUpload() {

  const [file, setFile] = useState(null)

  const [notes, setNotes] = useState("")

  const [loading, setLoading] = useState(false)

  const uploadVideo = async () => {

    if (!file) {

      alert("Please select a file")
      return
    }

    const formData = new FormData()

    formData.append("file", file)

    try {

      setLoading(true)

      const response = await axios.post(
        "http://localhost:8080/api/video/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      )

      console.log(response.data)

      // SET NOTES
      setNotes(response.data)

      alert("Upload successful")

    } catch (error) {

      console.log("FULL ERROR:", error)

      if (error.response) {

        console.log("BACKEND RESPONSE:")
        console.log(error.response.data)

        alert(JSON.stringify(error.response.data))

      } else if (error.request) {

        console.log("NO RESPONSE FROM BACKEND")
        console.log(error.request)

        alert("Backend not responding")

      } else {

        console.log("ERROR MESSAGE:")
        console.log(error.message)

        alert(error.message)
      }

    } finally {

      setLoading(false)
    }
  }

  return (

    <div>

      {/* Upload Box */}

      <div className="bg-white p-6 rounded-xl shadow-md mb-6">

        <h2 className="text-2xl font-bold mb-4">
          Upload Video
        </h2>

        <input
          type="file"
          accept="video/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4"
        />

        <p className="mb-4">
          Selected: {file ? file.name : "No file selected"}
        </p>

        <button
          onClick={uploadVideo}
          disabled={loading}
          className="bg-blue-700 text-white px-6 py-3 rounded-lg disabled:bg-gray-400"
        >
          {loading
            ? "Generating Notes..."
            : "Upload Video"}
        </button>

      </div>

      {/* Notes Box */}

      <div className="bg-white p-6 rounded-xl shadow-md">

        <h2 className="text-2xl font-bold mb-4">
          Generated Notes
        </h2>

        <div className="prose max-w-none whitespace-pre-wrap">

          {notes ? (

            <ReactMarkdown>
              {notes}
            </ReactMarkdown>

          ) : (

            <p>
              Notes will appear here...
            </p>
          )}

        </div>

      </div>

    </div>
  )
}

export default VideoUpload