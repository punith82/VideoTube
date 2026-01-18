import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export function Channel() {
  const { username } = useParams()
  const [channel, setChannel] = useState(null)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchChannel()
    fetchChannelVideos()
  }, [username])

  const fetchChannel = async () => {
    try {
      const response = await axios.get(`/api/v1/users/c/${username}`, {
        withCredentials: true,
      })
      setChannel(response.data.data)
    } catch (error) {
      console.error('Error fetching channel:', error)
    }
  }

  const fetchChannelVideos = async () => {
    try {
      const response = await axios.get(`/api/v1/videos?userId=${username}`, {
        withCredentials: true,
      })
      setVideos(response.data.data.docs || [])
    } catch (error) {
      console.error('Error fetching videos:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-white">Loading...</div>
  }

  return (
    <div>
      <div className="h-48 bg-gray-800 rounded-lg mb-4"></div>
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-24 h-24 bg-gray-800 rounded-full"></div>
        <div>
          <h1 className="text-2xl font-bold text-white">{channel?.username}</h1>
          <p className="text-gray-400">{channel?.subscribersCount || 0} subscribers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {videos.map((video) => (
          <div key={video._id} className="cursor-pointer">
            <div className="aspect-video bg-gray-900 rounded-lg mb-2">
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover rounded-lg" />
            </div>
            <h3 className="text-white font-medium line-clamp-2">{video.title}</h3>
            <p className="text-gray-400 text-sm">{formatViews(video.views)} views</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function formatViews(views) {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
  return views
}
