export {}

import { motion, AnimatePresence } from "framer-motion"
import { useCallback, useEffect, useRef, useState } from "react"
import { usePlayerStore } from "../../store/playerStore"
import { categories } from "../../data/video"

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    YT: any 
    onYouTubeIframeAPIReady: () => void
  }
}

const VideoPlayer = () => {
  const { currentVideo, isOpen, openVideo, close, minimize } =  usePlayerStore()

  const containerRef = useRef<HTMLDivElement | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const playerRef = useRef<any>(null) 
  const intervalRef = useRef<number | null>(null)
  const nextTimerRef = useRef<number | null>(null)

  const [isPlaying, setIsPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  // autoplay next
  const [showNext, setShowNext] = useState(false)
  const [countdown, setCountdown] = useState(2)

  // ---------- GET RELATED ----------
  const relatedVideos =
    categories.find(c => c.slug === currentVideo?.categorySlug)
      ?.videos || []

  // ---------- NEXT VIDEO HELPER ----------
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getNextVideo = useCallback(() => {
    const category = categories.find(
      c => c.slug === currentVideo?.categorySlug
    )
    if (!category || !currentVideo) return null

    const i = category.videos.findIndex(
      v => v.id === currentVideo.id
    )

    return category.videos[i + 1] || null
  }, [currentVideo])

  // ---------- LOAD YOUTUBE ----------
  useEffect(() => {
    if (!currentVideo || !isOpen) return

    const videoId =
      currentVideo.videoUrl.split("/embed/")[1]?.split("?")[0]

    const createPlayer = () => {
      playerRef.current = new window.YT.Player(
        containerRef.current,
        {
          videoId,
          playerVars: { autoplay: 1, controls: 0, modestbranding: 1,rel: 0, fs: 0, iv_load_policy: 3, },
          events: {
            onReady: () => {
              intervalRef.current = window.setInterval(() => {
                const p = playerRef.current
                if (!p) return
                setCurrentTime(p.getCurrentTime())
                setDuration(p.getDuration())
              }, 500)
            },

            onStateChange: (e:YT.OnStateChangeEvent) => {
              // play/pause sync
              setIsPlaying(e.data === 1)

              // ---------- AUTOPLAY NEXT ----------
              if (e.data === 0) {
                const next = getNextVideo()
                if (!next) return

                setShowNext(true)
                setCountdown(2)

                let c = 2

                nextTimerRef.current = window.setInterval(() => {
                  c--
                  setCountdown(c)

                  if (c === 0) {
                    clearInterval(nextTimerRef.current!)
                    setShowNext(false)
                    openVideo(next)
                  }
                }, 1000)
              }
            },
          },
        }
      )
    }

    if (!window.YT) {
      const tag = document.createElement("script")
      tag.src = "https://www.youtube.com/iframe_api"
      document.body.appendChild(tag)
      window.onYouTubeIframeAPIReady = createPlayer
    } else createPlayer()

    return () => {
      playerRef.current?.destroy()
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (nextTimerRef.current) clearInterval(nextTimerRef.current)
    }

  },
   // eslint-disable-next-line react-hooks/exhaustive-deps
  [currentVideo, isOpen])

  if (!isOpen || !currentVideo) return null

  // ---------- CONTROLS ----------
  const togglePlay = () => {
    const p = playerRef.current
    if (!p) return
    
    if (isPlaying) {
  p.pauseVideo()
} else {
  p.playVideo()
}

}

  const skip = (sec:number) => {
    const p = playerRef.current
    if (!p) return
    p.seekTo(p.getCurrentTime() + sec, true)
  }

  const format = (t:number) =>
    `${Math.floor(t/60)}:${Math.floor(t%60)
      .toString()
      .padStart(2,"0")}`

  // ---------- UI ----------
  return (
   <AnimatePresence>
  {isOpen && currentVideo && (
    <motion.div
      className="fixed inset-0 bg-black text-white z-50 flex flex-col"
      initial={{ opacity:0, y:40 }}
      animate={{ opacity:1, y:0 }}
      exit={{ opacity:0, y:40 }} transition={{
        duration: 0.25,
        ease: "easeInOut"}} >

      {/* TOP BAR */}
      <div className="flex justify-between p-3 md:p-4">
        <motion.button  whileTap={{ scale: 0.9 }} onClick={close}>Close</motion.button>
        <motion.button whileTap={{ scale: 0.9 }} onClick={minimize}>Minimize</motion.button>
      </div>

      {/* MAIN AREA */}
      <div className="flex flex-1 flex-col md:flex-row overflow-hidden">

        {/* PLAYER SIDE */}
        <motion.div
          className="flex-1 flex flex-col items-center px-2 md:px-6"
          drag="y"
          dragConstraints={{ top:0, bottom:300 }}
          onDragEnd={(e,info)=>{
            if(info.offset.y>150) minimize()
          }}
        >

          {/* VIDEO */}
          <div
            ref={containerRef}
            className="
              w-full
              max-w-120
              aspect-9/16
              bg-black
            "
          />

          {/* CONTROLS */}
          <div className="flex gap-6 my-3 text-lg md:text-base">
            <button onClick={()=>skip(-10)}>⏪</button>
            <button onClick={togglePlay}>
              {isPlaying ? "⏸" : "▶"}
            </button>
            <button onClick={()=>skip(10)}>⏩</button>
          </div>

          {/* PROGRESS */}
          <div className="w-full max-w-120 px-1">
            <input
              type="range"
              min={0}
              max={duration}
              value={currentTime}
              onChange={(e)=>{
                const t=Number(e.target.value)
                playerRef.current?.seekTo(t,true)
              }}
              className="w-full accent-red-500"
            />

            <div className="flex justify-between text-xs">
              <span>{format(currentTime)}</span>
              <span>{format(duration)}</span>
            </div>
          </div>

        </motion.div>

        {/* RELATED */}
        <div
          className="
            w-full md:w-85
            overflow-y-auto
            border-t md:border-t-0 md:border-l
            border-gray-800
            p-3 md:p-4
            space-y-4
          "
        >
          {relatedVideos.map(v=>(
            <div
              key={v.id}
              onClick={()=>openVideo(v)}
              className="flex gap-3 cursor-pointer"
            >
              <img
                src={v.thumbnail}
                className="w-28 h-16 md:w-32 md:h-20 rounded object-cover"
                loading="lazy"
              />

              <div>
                <p className="text-sm">{v.title}</p>
                <p className="text-xs text-gray-400">
                  {v.duration}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* AUTOPLAY OVERLAY */}
      {showNext && (
        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center">
          <p>Next video in {countdown}...</p>

          <button
            onClick={()=>{
              setShowNext(false)
              if(nextTimerRef.current)
                clearInterval(nextTimerRef.current)
            }}
            className="mt-3 bg-red-600 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      )}

    </motion.div>
  )}
</AnimatePresence>

  )
}

export default VideoPlayer





