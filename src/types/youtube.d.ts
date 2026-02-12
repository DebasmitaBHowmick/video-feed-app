declare namespace YT {
  interface Player {
    playVideo(): void
    pauseVideo(): void
    getCurrentTime(): number
    getDuration(): number
    seekTo(seconds: number, allowSeekAhead: boolean): void
    getPlayerState(): number
    destroy(): void
  }

  interface OnStateChangeEvent {
    data: number
  }

  const PlayerState: {
    UNSTARTED: -1
    ENDED: 0
    PLAYING: 1
    PAUSED: 2
    BUFFERING: 3
    CUED: 5
  }
}

interface Window {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  YT: any
  onYouTubeIframeAPIReady: () => void
}
