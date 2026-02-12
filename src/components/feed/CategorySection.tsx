import { useState } from "react"
import VideoCard from "./VideoCard"
import type { Categories } from "../../types/video"

type Props = {
  category: Categories
}

const CategorySection = ({ category }: Props) => {
  const [visible, setVisible] = useState(6);


  return (
    <section className="mb-6">

      {/* Category Title */}
      <h2 className="px-4 mb-3 text-lg font-medium">
        {category.name}
      </h2>

      {/* Horizontal Scroll Row */}
      <div className=" flex gap-4 overflow-x-auto px-4  scrollbar-hide">
        {category.videos.slice(0, visible).map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            categorySlug={category.slug}
          />
        ))}

        {/* Load more button */}
        {visible < category.videos.length && (
          <button
            onClick={() => setVisible(v => v + 4)}
            className="text-sm text-gray-400 whitespace-nowrap"
          >
            Load more →
          </button>
        )}
      </div>
    </section>
  )
}

export default CategorySection

