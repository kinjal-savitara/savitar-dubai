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
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: "black",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={handleEnded}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Left Arrow */}
      {index > 0 && (
        <button
          onClick={() => setIndex(index - 1)}
          style={{
            position: "absolute",
            top: "50%",
            left: "30px",
            transform: "translateY(-50%)",
            fontSize: "30px",
            color: "white",
            background: "rgba(0, 0, 0, 0.4)",
            border: "none",
            borderRadius: "50%",
            cursor: "pointer",
            padding: "8px 18px",
            zIndex: 10,
          }}
        >
          ⟨
        </button>
      )}

      {/* Right Arrow */}
      {index < videos.length - 1 && (
        <button
          onClick={() => setIndex(index + 1)}
          style={{
            position: "absolute",
            top: "50%",
            right: "30px",
            transform: "translateY(-50%)",
            fontSize: "44px",
            color: "white",
            background: "rgba(0, 0, 0, 0.4)",
            border: "none",
            borderRadius: "50%",
            cursor: "pointer",
            padding: "8px 18px",
            zIndex: 10,
          }}
        >
          ⟩
        </button>
      )}

      {/* Enter Tour Button */}
      {showEnter && (
        <button
          onClick={() =>
            (window.location.href = "https://savitarrealty.com/vr/project-name")
          }
          style={{
            position: "absolute",
            bottom: "60px",
            left: "50%",
            transform: "translateX(-50%)",
            background:
              "linear-gradient(90deg, #007C77 0%, #00C2FF 100%)",
            color: "white",
            fontSize: "30px",
            fontWeight: 600,
            border: "none",
            padding: "14px 36px",
            borderRadius: "8px",
            cursor: "pointer",
            zIndex: 15,
            boxShadow: "0 0 15px rgba(0, 0, 0, 0.4)",
          }}
        >
          Enter Tour
        </button>
      )}
    </div>
  );
}
