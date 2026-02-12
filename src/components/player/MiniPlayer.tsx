import { AnimatePresence, motion } from "framer-motion"
import { useState,  } from "react"
import { usePlayerStore } from "../../store/playerStore"

const MiniPlayer = () => {
  const { currentVideo, isMinimized, close, restore } = usePlayerStore()

  const [playing, setPlaying] = useState(true);
 // if (!isMinimized || !currentVideo) return null;


  return (
    <AnimatePresence>
      { isMinimized && currentVideo && (
   <motion.div
  className=" fixed bottom-4 right-4 w-80 max-w-[90vw] bg-black rounded-xl shadow-xl z-50 overflow-hidden  transition hover:scale-105 ">

  {/* VIDEO PREVIEW */}
  <div
    className="relative cursor-pointer"
    onClick={restore}
  >
    <iframe
      src={`${currentVideo.videoUrl}?autoplay=1&mute=1&controls=0`}
      className="w-full aspect-video pointer-events-none"
      allow="autoplay"
    />

    {/* Tap overlay */}
    <div className="absolute inset-0" />
  </div>

  {/* BOTTOM BAR */}
  <div className="flex items-center justify-between px-3 py-2 bg-zinc-900 text-white">

    {/* TITLE */}
    <p className="truncate text-sm font-medium max-w-[55%]">
      {currentVideo.title}
    </p>

    {/* CONTROLS */}
    <div className="flex items-center gap-3 text-lg">

      {/* Play / Pause */}
      <button
        onClick={() => setPlaying(!playing)}
        className="hover:scale-110 transition"
      >
        {playing ? "⏸" : "▶"}
      </button>

      {/* Close */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          close()
        }}
        className="hover:text-red-400 text-lg"
      >
        ✕
      </button>

    </div>
  </div>

</motion.div>
)}
</AnimatePresence>

  )
}

export default MiniPlayer

