export type Videos = {
  id: string
  title: string
  thumbnail: string
  videoUrl: string
  duration: string
  videoSrc?: string,
  categorySlug?: string
}

export type Categories = {
  slug: string
  name: string
  videos: Videos[],
  
}

