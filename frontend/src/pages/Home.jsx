import { useEffect, useState } from 'react'

import Navbar from '../components/Navbar'
import VideoUpload from '../components/VideoUpload'

import { getTestMessage } from '../api/testApi'

function Home() {

  const [message, setMessage] = useState('')

  useEffect(() => {

    const fetchData = async () => {
      try {
        const data = await getTestMessage()
        setMessage(data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchData()

  }, [])

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <main className="max-w-4xl mx-auto p-6">

        <div className="bg-green-100 p-4 rounded-lg mb-6">
          <h2 className="font-bold text-lg">
            Backend Response:
          </h2>

          <p>{message}</p>
        </div>

        <VideoUpload />

      </main>

    </div>
  )
}

export default Home