
import './App.css'
import MiniPlayer from './components/player/MiniPlayer';
import VideoPlayer from './components/player/VideoPlayer';
import HomePage from './page/HomePage';

function App() {


  return (
    <div>
      <h1 className='text-2xl text-center font-bold font-sans p-4'>Video Feed App</h1>
     <HomePage/>
     <VideoPlayer/>
     <MiniPlayer/>
    </div>
  )
}

export default App
