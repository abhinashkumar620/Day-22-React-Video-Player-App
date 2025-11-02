import React, { useRef, useState, useEffect } from 'react';
import { LuPlus } from 'react-icons/lu';
import { IoPlayOutline, IoVolumeMuteSharp } from 'react-icons/io5';
import { MdFullscreen, MdFullscreenExit } from 'react-icons/md';
import { FaVolumeHigh } from 'react-icons/fa6';
import { CgPlayPause } from 'react-icons/cg';


const App = () => {
  const videoRef = useRef(null);
  const [src, setSrc] = useState('');
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [ctime, setCtime] = useState(0);
  const [progress, setProgress] = useState(0);
  const [mut, setMut] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const playPause = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const muteCont = () => {
    const video = videoRef.current;
    const newMuteState = !video.muted;
    video.muted = newMuteState;
    setMut(newMuteState);
  };

  const toggleFullscreen = () => {
    const container = videoRef.current.parentElement;
    if (!document.fullscreenElement) {
      container.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };


  const addVideo = (e) => {
    const file = e.target.files[0];
    const url = URL.createObjectURL(file);
    setSrc(url);
  };


  const onLoadedMetadata = (e) => {
    const video = e.currentTarget;
    setDuration(formatTime(video.duration));
    playPause();
  };

  const onTimeUpdate = (e) => {
    const video = e.currentTarget;
    const current = video.currentTime;
    const total = video.duration;
    const p = (current / total) * 100;

    setCtime(formatTime(current));
    setProgress(p);
  };


  const handleSeek = (e) => {
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percent = clickX / width;

    const video = videoRef.current;
    video.currentTime = percent * video.duration;
  };

  return (
    <div className="bg-gray-900 h-screen flex items-center justify-center">
      <div className="w-9/12 relative">
        <video
          ref={videoRef}
          src={src}
          className="w-full"
          onLoadedMetadata={onLoadedMetadata}
          onTimeUpdate={onTimeUpdate}
        />

        {/* Controls Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-40% to-transparent flex justify-between items-end">
          {/* Left Side Controls */}
          <div className="px-6 py-4 flex items-center space-x-6 flex-1">
            {/* Upload Button */}
            <button className="bg-gradient-to-br relative overflow-hidden from-orange-500 via-rose-400 to-orange-500 p-2 rounded-md shadow-lg active:scale-90 duration-300">
              <LuPlus className="text-lg font-bold" />
              <input
                type="file"
                accept="video/*"
                onChange={addVideo}
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
              />
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={playPause}
              className="bg-gradient-to-br from-orange-500 via-rose-400 to-orange-500 p-2 rounded-md shadow-lg active:scale-90 duration-300"
            >
              {playing ? <CgPlayPause /> : <IoPlayOutline />}
            </button>

            {/* Time and Progress Bar */}
            <div className="w-full flex gap-3 items-center text-white">
              <label className="font-medium text-sm">
                {ctime} / {duration}
              </label>
              <div
                className="flex-1 h-2 rounded-sm bg-white overflow-hidden cursor-pointer"
                onClick={handleSeek}
              >
                <div
                  className="bg-gradient-to-br from-orange-500 via-rose-400 to-orange-500 h-full transition-all duration-200"
                  style={{ width: progress + '%' }}
                />
              </div>
            </div>
          </div>

          {/* Right Side Controls */}
          <div className="px-6 py-4 space-x-6">
            <button
              onClick={muteCont}
              className="bg-gradient-to-br from-orange-500 via-rose-400 to-orange-500 p-2 rounded-md shadow-lg active:scale-90 duration-300"
            >
              {mut ? <IoVolumeMuteSharp /> : <FaVolumeHigh />}
            </button>

            <button
              onClick={toggleFullscreen}
              className="bg-gradient-to-br from-orange-500 via-rose-400 to-orange-500 p-2 rounded-md shadow-lg active:scale-90 duration-300"
            >
              {isFullscreen ? <MdFullscreenExit /> : <MdFullscreen />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
