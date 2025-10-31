import Head from 'next/head'
import Header from '@components/Header'
import Footer from '@components/Footer'
import React, { useState, useRef, useEffect } from "react";

export default function Home() {
  const videos = [
    "http://burj-azizi.3dapp.space/intro/1.mp4",
    "http://burj-azizi.3dapp.space/intro/2.mp4"
  ];
  const [index, setIndex] = useState(0);
  const [showEnter, setShowEnter] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.src = videos[index];
      videoRef.current.play();
      setShowEnter(false);
    }
  }, [index]);

  const handleEnded = () => {
    if (index === videos.length - 1) setShowEnter(true);
  };

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden flex items-center justify-center">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={handleEnded}
        className="w-full h-full object-cover"
      />
      {index > 0 && (
        <button
          onClick={() => setIndex(index - 1)}
          className="absolute left-10 text-white text-5xl bg-black/50 px-4 py-2 rounded-full"
        >
          ⟨
        </button>
      )}
      {index < videos.length - 1 && (
        <button
          onClick={() => setIndex(index + 1)}
          className="absolute right-10 text-white text-5xl bg-black/50 px-4 py-2 rounded-full"
        >
          ⟩
        </button>
      )}
      {showEnter && (
        <button
          onClick={() => (window.location.href = "https://savitarrealty.com/vr/project-name")}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 text-white text-2xl px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-400"
        >
          Enter Tour
        </button>
      )}
    </div>
  );
}
