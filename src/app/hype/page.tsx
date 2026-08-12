"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import ElectricBorder from "@/components/ElectricBorder";

export default function HypePage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [loading, setLoading] = useState(true);

  // Prevent scrolling
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // Video progress update
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handleLoadedData = () => {
      setLoading(false);
      setVideoError(false);
    };

    const handleError = (e: any) => {
      console.error("Video Error:", e);
      setVideoError(true);
      setLoading(false);
    };

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("error", handleError);

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("error", handleError);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch((err) => {
        console.error("Play failed:", err);
        setVideoError(true);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    video.currentTime = x * video.duration;
  };

  const toggleFullscreen = () => {
    const container = document.getElementById("video-container");
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const val = parseFloat(e.target.value);
    video.volume = val;
    setVolume(val);
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(!isMuted);
    if (!isMuted) {
      setVolume(0);
    } else {
      setVolume(1);
      video.volume = 1;
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "fixed",
        top: 0,
        left: 0,
        overflow: "hidden",
        backgroundColor: "#0a0a0a",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: "url('/assets/background4.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 1,
          zIndex: 0,
        }}
      />

      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          zIndex: 1,
        }}
      />

      {/* Back Button */}
      <button
        onClick={() => router.back()}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 3,
          padding: "10px 20px",
          backgroundColor: "rgba(167, 239, 158, 0.1)",
          color: "#A7EF9E",
          border: "1px solid #A7EF9E",
          borderRadius: "5px",
          cursor: "pointer",
          fontFamily: "monospace",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.1)";
        }}
      >
        ← Back
      </button>

      {/* Video Container */}
      <div
        id="video-container"
        style={{
          width: "80%",
          maxWidth: "900px",
          backgroundColor: "rgba(0, 0, 0, 0.9)",
          borderRadius: "14px",
          overflow: "hidden",
          zIndex: 2,
        }}
      >
        {!videoError ? (
          <>
            <ElectricBorder
              color="#A7EF9E"
              speed={2}
              chaos={0.15}
              borderRadius={12}
              style={{
                width: "100%",
                padding: "3px",
                backgroundColor: "#000",
              }}
            >
              <video
                ref={videoRef}
                src="/assets/hype_check.mp4"
                autoPlay
                loop
                muted={false}
                playsInline
                controls={false}
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  backgroundColor: "#000",
                  borderRadius: "10px",
                }}
                onClick={togglePlay}
              />
            </ElectricBorder>

            {/* Video Controls */}
            <div
              style={{
                padding: "15px 20px",
                backgroundColor: "rgba(0, 0, 0, 0.9)",
                display: "flex",
                alignItems: "center",
                gap: "15px",
                borderTop: "1px solid rgba(167, 239, 158, 0.2)",
                flexWrap: "wrap",
              }}
            >
              {/* Play/Pause Button */}
              <button
                onClick={togglePlay}
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  color: "#A7EF9E",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  padding: "5px",
                  transition: "all 0.3s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                {isPlaying ? "⏸️" : "▶️"}
              </button>

              {/* Progress Bar */}
              <div
                onClick={handleProgressClick}
                style={{
                  flex: 1,
                  height: "6px",
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  borderRadius: "3px",
                  cursor: "pointer",
                  position: "relative",
                  minWidth: "100px",
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: "100%",
                    backgroundColor: "#A7EF9E",
                    borderRadius: "3px",
                    transition: "width 0.1s linear",
                  }}
                />
              </div>

              {/* Time Display */}
              <div
                style={{
                  color: "#A7EF9E",
                  fontFamily: "monospace",
                  fontSize: "0.8rem",
                  minWidth: "60px",
                  textAlign: "center",
                }}
              >
                {videoRef.current && !videoError
                  ? `${Math.floor(videoRef.current.currentTime)}s / ${Math.floor(videoRef.current.duration || 0)}s`
                  : "0s / 0s"}
              </div>

              {/* Volume Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button
                  onClick={toggleMute}
                  style={{
                    backgroundColor: "transparent",
                    border: "none",
                    color: "#A7EF9E",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                    padding: "5px",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  {isMuted ? "🔇" : volume > 0.5 ? "🔊" : "🔉"}
                </button>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  style={{
                    width: "80px",
                    height: "4px",
                    backgroundColor: "rgba(255,255,255,0.2)",
                    borderRadius: "2px",
                    cursor: "pointer",
                    accentColor: "#A7EF9E",
                  }}
                />

                <button
                  onClick={toggleFullscreen}
                  style={{
                    backgroundColor: "transparent",
                    border: "none",
                    color: "#A7EF9E",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                    padding: "5px",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  ⛶
                </button>
              </div>
            </div>

            {/* Video Title */}
            <div
              style={{
                position: "absolute",
                bottom: "90px",
                left: "30px",
                zIndex: 5,
                color: "#A7EF9E",
                fontFamily: "monospace",
                fontSize: "1.5rem",
                textShadow: "0 0 20px rgba(0,0,0,0.9)",
                fontWeight: "bold",
                letterSpacing: "2px",
              }}
            >
              🚀 HYPE VIDEO
            </div>
          </>
        ) : (
          /* Error Message */
          <div
            style={{
              padding: "80px 40px",
              textAlign: "center",
              color: "#A7EF9E",
              fontFamily: "monospace",
              minHeight: "400px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p style={{ fontSize: "4rem", marginBottom: "20px" }}>🎥</p>
            <p style={{ fontSize: "1.5rem", marginBottom: "10px" }}>
              Video not found!
            </p>
            <p style={{ fontSize: "1rem", opacity: 0.7, marginBottom: "10px" }}>
              Please check:
            </p>
            <ul
              style={{
                color: "#666",
                fontFamily: "monospace",
                fontSize: "0.9rem",
                textAlign: "left",
                marginBottom: "30px",
              }}
            >
              <li>✅ File name: <strong style={{ color: "#A7EF9E" }}>hype_check.mp4</strong></li>
              <li>✅ Folder: <strong style={{ color: "#A7EF9E" }}>/public/assets/</strong></li>
              <li>✅ File extension: <strong style={{ color: "#A7EF9E" }}>.mp4</strong></li>
            </ul>
            <div style={{ display: "flex", gap: "15px" }}>
              <button
                onClick={() => {
                  setVideoError(false);
                  if (videoRef.current) {
                    videoRef.current.load();
                  }
                }}
                style={{
                  padding: "12px 30px",
                  backgroundColor: "#A7EF9E",
                  color: "#0a0a0a",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontFamily: "monospace",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                🔄 Retry
              </button>
              <button
                onClick={() => router.back()}
                style={{
                  padding: "12px 30px",
                  backgroundColor: "transparent",
                  color: "#A7EF9E",
                  border: "2px solid #A7EF9E",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontFamily: "monospace",
                  fontSize: "1rem",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                ← Go Back
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Text */}
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          zIndex: 3,
          color: "rgba(167, 239, 158, 0.4)",
          fontFamily: "monospace",
          fontSize: "0.8rem",
          letterSpacing: "2px",
        }}
      >
        HACKER HOUSE GOA • 2026
      </div>
    </div>
  );
}