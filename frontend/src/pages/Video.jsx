import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { FiThumbsUp, FiThumbsDown, FiShare2 } from 'react-icons/fi'

export function Video() {
  const { videoId } = useParams()
  const [video, setVideo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchVideo()
  }, [videoId])

  const fetchVideo = async () => {
    try {
      const response = await axios.get(`/api/v1/videos/${videoId}`, {
        withCredentials: true,
      })
      setVideo(response.data.data)
    } catch (error) {
      console.error('Error fetching video:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="animate-pulse">Loading...</div>
  }

  if (!video) {
    return <div className="text-white">Video not found</div>
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="aspect-video bg-gray-900 rounded-lg mb-4">
        <video
          src={video.videoFile}
          controls
          className="w-full h-full rounded-lg"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="mb-4">
        <h1 className="text-2xl font-bold text-white mb-2">{video.title}</h1>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">{formatViews(video.views)} views</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-white hover:bg-gray-800 px-4 py-2 rounded-full">
              <FiThumbsUp size={20} />
              <span>{video.likesCount || 0}</span>
            </button>
            <button className="flex items-center space-x-2 text-white hover:bg-gray-800 px-4 py-2 rounded-full">
              <FiShare2 size={20} />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-4">
        <Link
          to={`/channel/${video.owner?.username}`}
          className="flex items-center space-x-4 mb-4"
        >
          <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
          <div>
            <p className="text-white font-medium">{video.owner?.username}</p>
            <p className="text-gray-400 text-sm">Subscribers</p>
          </div>
        </Link>
        <div className="bg-[#121212] rounded-lg p-4">
          <p className="text-white whitespace-pre-wrap">{video.description}</p>
        </div>
      </div>
    </div>
  )
}

function formatViews(views) {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`
  return `${views} views`
}
