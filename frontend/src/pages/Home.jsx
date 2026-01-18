import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export function Home() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    try {
      const response = await axios.get('/api/v1/videos')
      setVideos(response.data.data.docs || [])
    } catch (error) {
      console.error('Error fetching videos:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-800 aspect-video rounded-lg mb-2"></div>
            <div className="h-4 bg-gray-800 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-800 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {videos.map((video) => (
        <Link
          key={video._id}
          to={`/video/${video._id}`}
          className="group cursor-pointer"
        >
          <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden mb-2">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
              {formatDuration(video.duration)}
            </div>
          </div>
          <div className="flex space-x-3 mt-2">
            <div className="flex-shrink-0">
              <div className="w-9 h-9 bg-gray-800 rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-medium line-clamp-2 group-hover:text-blue-400 transition-colors">
                {video.title}
              </h3>
              <p className="text-gray-400 text-sm mt-1">{video.owner?.username || 'Unknown'}</p>
              <p className="text-gray-400 text-sm">
                {formatViews(video.views)} views
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

function formatDuration(seconds) {
  if (!seconds) return '0:00'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`
}

function formatViews(views) {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
  return views
}
