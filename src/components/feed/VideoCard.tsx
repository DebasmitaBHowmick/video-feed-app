import type { Videos } from "../../types/video"
import { usePlayerStore } from "../../store/playerStore"

type Props = {
  video: Videos
  categorySlug: string
}

const VideoCard = ({ video, categorySlug }: Props) => {
  const openVideo = usePlayerStore(s => s.openVideo)

  return (
    <div
      className="min-w-50 cursor-pointer"
      onClick={() =>
        openVideo({
          ...video,
          categorySlug
        })
      }
    >
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="rounded-lg w-full h-32 object-cover"
          loading="lazy"
        />

        <span className="absolute bottom-2 right-2 bg-black/80 text-xs px-2 py-1 rounded">
          {video.duration}
        </span>
      </div>

      <p className="mt-2 text-sm line-clamp-2">
        {video.title}
      </p>
    </div>
  )
}

export default VideoCard

