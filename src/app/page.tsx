
"use client";
 
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import FaultyTerminal from "@/components/FaultyTerminal";
 
export default function Home() {
  const router = useRouter();
 
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
 
  useEffect(() => {
    setIsMounted(true);
 
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 767);
    };
 
    checkMobile();
 
    window.addEventListener("resize", checkMobile);
 
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);
 
  const handleCreateClick = () => {
    router.push("/create");
  };
 
  const handleHypeClick = () => {
    router.push("/hype");
  };
 
  return (
    <div className="home-page">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* =====================================================
               FLOATING ANIMATION
            ===================================================== */
 
            @keyframes floatLoop {
              0% {
                transform: translateY(1.25px) rotate(-1.27deg);
              }
 
              50% {
                transform: translateY(-8px) rotate(1deg);
              }
 
              100% {
                transform: translateY(1.25px) rotate(-1.27deg);
              }
            }
 
            /* =====================================================
               PAGE
            ===================================================== */
 
            .home-page {
              width: 100%;
              height: 100vh;
              height: 100dvh;
              min-height: 100vh;
              min-height: 100dvh;
              position: relative;
              overflow: hidden;
              background: #000;
              isolation: isolate;
            }
 
            /* =====================================================
               FAULTY TERMINAL BACKGROUND
               
               IMPORTANT:
               The terminal is ALWAYS behind the content
               and can NEVER capture clicks/touches.
            ===================================================== */
 
            .terminal-background {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              z-index: 0;
              overflow: hidden;
              pointer-events: none !important;
              touch-action: none;
            }
 
            .terminal-background > * {
              pointer-events: none !important;
            }
 
            .terminal-background canvas {
              pointer-events: none !important;
              touch-action: none !important;
            }
 
            /* =====================================================
               CONTENT LAYER
            ===================================================== */
 
            .image-layer {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              z-index: 10;
              pointer-events: none;
            }
 
            /* =====================================================
               LOGO
            ===================================================== */
 
            .home-logo {
              position: absolute;
              top: 60px;
              left: 60px;
              width: 150px;
              height: auto;
              pointer-events: none;
              user-select: none;
            }
 
            /* =====================================================
               HACKER HOUSE IMAGE
            ===================================================== */
 
            .hacker-house-image {
              position: absolute;
              left: 50%;
              top: 205px;
              width: min(1000px, 65vw);
              height: auto;
              transform: translateX(-50%);
              pointer-events: none;
              user-select: none;
            }
 
            /* =====================================================
               HINDI IMAGE
            ===================================================== */
 
            .hindi-image {
              position: absolute;
              left: 50%;
              top: 260px;
              width: 154px;
              height: 152px;
              transform: translateX(180px);
              transform-origin: center;
              animation: floatLoop 3s ease-in-out infinite;
              will-change: transform;
              pointer-events: none;
            }
 
            /* =====================================================
               NAVIGATION
            ===================================================== */
 
            .navigation {
              position: absolute;
              top: 66px;
              right: 60px;
 
              display: flex;
              align-items: center;
              justify-content: center;
 
              gap: 25px;
 
              z-index: 100;
 
              pointer-events: auto !important;
              touch-action: manipulation;
            }
 
            /* =====================================================
               ALL NAVIGATION BUTTONS
            ===================================================== */
 
            .navigation button {
              position: relative;
 
              z-index: 101;
 
              pointer-events: auto !important;
              touch-action: manipulation;
 
              -webkit-tap-highlight-color: transparent;
 
              user-select: none;
              -webkit-user-select: none;
 
              cursor: pointer;
            }
 
            /* =====================================================
               CHECK HYPE BUTTON
            ===================================================== */
 
            .hype-button {
              height: 65px;
 
              padding: 0 35px;
 
              display: flex;
              align-items: center;
              justify-content: center;
 
              background-color: transparent;
 
              color: white;
 
              font-family: monospace;
              font-size: 1.4rem;
              font-weight: bold;
 
              letter-spacing: 2px;
              text-transform: uppercase;
 
              border: 2px solid rgba(167, 239, 158, 0.3);
              border-radius: 8px;
 
              box-shadow:
                0 0 20px rgba(167, 239, 158, 0.1);
 
              transition:
                transform 0.3s ease,
                background-color 0.3s ease,
                box-shadow 0.3s ease,
                color 0.3s ease,
                border-color 0.3s ease;
 
              white-space: nowrap;
            }
 
            .hype-button:hover {
              transform: scale(1.05);
 
              background-color:
                rgba(167, 239, 158, 0.1);
 
              box-shadow:
                0 0 30px rgba(167, 239, 158, 0.3);
 
              color: yellow;
 
              border-color: yellow;
            }
 
            .hype-button:active {
              transform: scale(0.97);
            }
 
            /* =====================================================
               CREATE BUTTON
            ===================================================== */
 
            .create-button {
              width: 197px;
              height: 65.67px;
 
              display: flex;
              align-items: center;
              justify-content: center;
 
              background: rgb(254, 225, 1);
 
              opacity: 1;
 
              font-family: monospace;
              font-size: 1.2rem;
 
              letter-spacing: 2px;
              text-transform: uppercase;
 
              border: none;
              border-radius: 8px;
 
              transition:
                transform 0.3s ease,
                box-shadow 0.3s ease;
 
              box-shadow: none;
            }
 
            .create-button:hover {
              transform: scale(1.05);
 
              box-shadow:
                0 0 30px rgba(254, 225, 1, 0.5);
            }
 
            .create-button:active {
              transform: scale(0.97);
            }
 
            .create-button-text {
              font-weight: bold;
              font-size: 1.5rem;
              color: #065f46;
              pointer-events: none;
            }
 
            /* =====================================================
               LOCATION TEXT
            ===================================================== */
 
            .location-text {
              position: absolute;
 
              left: 50%;
              top: 450px;
 
              transform: translateX(-50%);
 
              width: 500px;
 
              color: rgb(254, 225, 1);
 
              font-family:
                var(--font-victor-mono),
                monospace;
 
              font-weight: 600;
              font-size: 22px;
 
              line-height: 0.84em;
 
              letter-spacing: 0;
 
              text-transform: uppercase;
 
              text-align: center;
 
              white-space: nowrap;
 
              z-index: 10;
 
              pointer-events: none;
            }
 
            /* =====================================================
               STUDIO TEXT
            ===================================================== */
 
            .studio-text {
              position: absolute;
 
              left: calc(50% + 390px);
              top: 450px;
 
              width: 250px;
 
              transform: translateX(-50%);
 
              color: rgb(254, 225, 1);
 
              font-family:
                var(--font-victor-mono),
                monospace;
 
              font-weight: 600;
              font-size: 22px;
 
              line-height: 0.84em;
 
              letter-spacing: 0;
 
              text-transform: uppercase;
 
              text-align: center;
 
              white-space: nowrap;
 
              z-index: 10;
 
              pointer-events: none;
            }
 
            /* =====================================================
               BOTTOM HASHTAG
            ===================================================== */
 
            .bottom-hashtag {
              position: fixed;
 
              left: 50%;
              bottom: 20px;
 
              transform: translateX(-50%);
 
              width: 100%;
 
              box-sizing: border-box;
 
              padding: 0 20px;
 
              color: yellow;
 
              font-family: monospace;
 
              font-size: 1.25rem;
 
              font-weight: bold;
 
              letter-spacing: 2px;
 
              line-height: 1.4;
 
              text-align: center;
 
              text-shadow:
                0 0 10px rgba(255, 255, 0, 0.3);
 
              z-index: 20;
 
              pointer-events: none;
            }
 
            /* =====================================================
               LARGE DESKTOP
            ===================================================== */
 
            @media (min-width: 1600px) {
 
              .home-logo {
                top: 65px;
                left: 70px;
                width: 160px;
              }
 
              .hacker-house-image {
                top: 210px;
                width: 1000px;
              }
 
              .hindi-image {
                top: 260px;
                transform: translateX(200px);
              }
 
              .navigation {
                top: 66px;
                right: 70px;
                gap: 28px;
              }
 
              .location-text {
                top: 450px;
              }
 
              .studio-text {
                top: 450px;
                left: calc(50% + 450px);
              }
            }
 
            /* =====================================================
               LAPTOP / NORMAL DESKTOP
            ===================================================== */
 
            @media (min-width: 1024px) and (max-width: 1599px) {
 
              .home-logo {
                top: 45px;
                left: 45px;
                width: 145px;
              }
 
              .hacker-house-image {
                top: 205px;
                width: min(900px, 70vw);
              }
 
              .hindi-image {
                top: 255px;
                transform: translateX(170px);
              }
 
              .navigation {
                top: 55px;
                right: 45px;
                gap: 18px;
              }
 
              .hype-button {
                height: 60px;
                padding: 0 25px;
                font-size: 1.15rem;
              }
 
              .create-button {
                width: 175px;
                height: 60px;
              }
 
              .create-button-text {
                font-size: 1.3rem;
              }
 
              .location-text {
                top: 430px;
                font-size: 19px;
              }
 
              .studio-text {
                top: 430px;
                left: calc(50% + 350px);
                font-size: 19px;
              }
 
              .bottom-hashtag {
                font-size: 1.1rem;
              }
            }
 
            /* =====================================================
               TABLET
            ===================================================== */
 
            @media (min-width: 768px) and (max-width: 1023px) {
 
              .home-logo {
                top: 30px;
                left: 30px;
                width: 125px;
              }
 
              .navigation {
                top: 30px;
                right: 30px;
                gap: 12px;
              }
 
              .hype-button {
                height: 52px;
                padding: 0 18px;
                font-size: 0.9rem;
                letter-spacing: 1px;
              }
 
              .create-button {
                width: 140px;
                height: 52px;
              }
 
              .create-button-text {
                font-size: 1.1rem;
              }
 
              .hacker-house-image {
                top: 220px;
                width: 82vw;
              }
 
              .hindi-image {
                top: 270px;
                width: 115px;
                height: 115px;
                transform: translateX(125px);
              }
 
              .location-text {
                top: 430px;
                width: 400px;
                font-size: 16px;
              }
 
              .studio-text {
                top: 430px;
                left: calc(50% + 280px);
                width: 180px;
                font-size: 16px;
              }
 
              .bottom-hashtag {
                bottom: 15px;
                font-size: 0.9rem;
                letter-spacing: 1px;
              }
            }
 
            /* =====================================================
               MOBILE
            ===================================================== */
 
            @media (max-width: 767px) {
 
              .home-page {
                height: 100dvh;
                min-height: 100dvh;
              }
 
              /* ---------------------------------------------
                 LOGO
              --------------------------------------------- */
 
              .home-logo {
                top: 22px;
                left: 20px;
                width: 105px;
              }
 
              /* ---------------------------------------------
                 NAVIGATION
              --------------------------------------------- */
 
              .navigation {
                top: 20px;
                right: 18px;
 
                gap: 8px;
 
                z-index: 1000;
 
                pointer-events: auto !important;
 
                touch-action: manipulation;
              }
 
              .navigation button {
                z-index: 1001;
 
                pointer-events: auto !important;
 
                touch-action: manipulation;
              }
 
              /* ---------------------------------------------
                 HYPE BUTTON
              --------------------------------------------- */
 
              .hype-button {
                height: 42px;
 
                padding: 0 12px;
 
                font-size: 0.65rem;
 
                letter-spacing: 1px;
 
                border-radius: 6px;
 
                border-width: 1px;
              }
 
              /* ---------------------------------------------
                 CREATE BUTTON
              --------------------------------------------- */
 
              .create-button {
                width: 95px;
                height: 42px;
 
                border-radius: 6px;
              }
 
              .create-button-text {
                font-size: 0.85rem;
                letter-spacing: 1px;
              }
 
              /* ---------------------------------------------
                 HACKER HOUSE
              --------------------------------------------- */
 
              .hacker-house-image {
                top: 220px;
                width: 92vw;
                max-width: 600px;
              }
 
              /* ---------------------------------------------
                 HINDI
              --------------------------------------------- */
 
              .hindi-image {
                top: 285px;
 
                width: 85px;
                height: 85px;
 
                transform: translateX(75px);
              }
 
              /* ---------------------------------------------
                 LOCATION
              --------------------------------------------- */
 
              .location-text {
                top: 405px;
 
                left: 50%;
 
                width: 90vw;
 
                font-size: 13px;
 
                line-height: 1.2;
 
                white-space: normal;
 
                letter-spacing: 0.5px;
              }
 
              /* ---------------------------------------------
                 STUDIO
              --------------------------------------------- */
 
              .studio-text {
                top: 445px;
 
                left: 50%;
 
                width: 90vw;
 
                font-size: 13px;
 
                line-height: 1.2;
              }
 
              /* ---------------------------------------------
                 HASHTAG
              --------------------------------------------- */
 
              .bottom-hashtag {
                bottom: 12px;
 
                width: 100%;
 
                padding: 0 15px;
 
                font-size: 0.65rem;
 
                letter-spacing: 0.8px;
 
                line-height: 1.4;
              }
            }
 
            /* =====================================================
               SMALL MOBILE
            ===================================================== */
 
            @media (max-width: 480px) {
 
              .home-logo {
                top: 18px;
                left: 16px;
                width: 90px;
              }
 
              .navigation {
                top: 18px;
                right: 14px;
 
                gap: 6px;
 
                z-index: 1000;
              }
 
              .hype-button {
                height: 38px;
 
                padding: 0 9px;
 
                font-size: 0.55rem;
              }
 
              .create-button {
                width: 82px;
                height: 38px;
              }
 
              .create-button-text {
                font-size: 0.7rem;
              }
 
              .hacker-house-image {
                top: 215px;
                width: 96vw;
              }
 
              .hindi-image {
                top: 275px;
 
                width: 70px;
                height: 70px;
 
                transform: translateX(62px);
              }
 
              .location-text {
                top: 390px;
                font-size: 11px;
              }
 
              .studio-text {
                top: 425px;
                font-size: 11px;
              }
 
              .bottom-hashtag {
                font-size: 0.55rem;
                padding: 0 10px;
              }
            }
 
            /* =====================================================
               SHORT MOBILE SCREENS
            ===================================================== */
 
            @media (max-width: 767px) and (max-height: 700px) {
 
              .hacker-house-image {
                top: 180px;
              }
 
              .hindi-image {
                top: 235px;
              }
 
              .location-text {
                top: 340px;
              }
 
              .studio-text {
                top: 375px;
              }
            }
 
            /* =====================================================
               TOUCH DEVICES
               
               Don't depend on hover for mobile.
            ===================================================== */
 
            @media (hover: none) and (pointer: coarse) {
 
              .hype-button:hover {
                transform: none;
                background-color: transparent;
                box-shadow:
                  0 0 20px rgba(167, 239, 158, 0.1);
                color: white;
                border-color:
                  rgba(167, 239, 158, 0.3);
              }
 
              .create-button:hover {
                transform: none;
                box-shadow: none;
              }
 
              .hype-button:active {
                transform: scale(0.96);
              }
 
              .create-button:active {
                transform: scale(0.96);
              }
            }
 
            /* =====================================================
               MOBILE BUTTON FIX
            ===================================================== */
 
            @media (max-width: 767px) {
 
              .create-button {
                position: fixed !important;
 
                left: auto !important;
                right: 15px !important;
 
                top: 20px !important;
 
                width: 100px !important;
                height: 45px !important;
 
                z-index: 999999 !important;
 
                pointer-events: auto !important;
 
                touch-action: manipulation !important;
              }
 
              .hype-button {
                position: fixed !important;
 
                left: auto !important;
                right: 125px !important;
 
                top: 20px !important;
 
                width: 105px !important;
                height: 45px !important;
 
                padding: 0 !important;
 
                display: flex !important;
 
                align-items: center !important;
                justify-content: center !important;
 
                z-index: 999999 !important;
 
                pointer-events: auto !important;
 
                touch-action: manipulation !important;
              }
 
            }
          `,
        }}
      />
 
      {/* =====================================================
          FAULTY TERMINAL
      ===================================================== */}
 
      <div className="terminal-background">
        <FaultyTerminal
          scale={isMobile ? 1 : 1.5}
          gridMul={isMobile ? [1, 1] : [2, 1]}
          digitSize={isMobile ? 1 : 1.2}
          timeScale={0.5}
          pause={false}
          scanlineIntensity={isMobile ? 0.3 : 0.5}
          glitchAmount={isMobile ? 0.5 : 1}
          flickerAmount={isMobile ? 0.5 : 1}
          noiseAmp={isMobile ? 0.5 : 1}
          chromaticAberration={0}
          dither={0}
          curvature={0.1}
          tint="#A7EF9E"
          mouseReact={isMounted && !isMobile}
          mouseStrength={0.5}
          pageLoadAnimation
          brightness={0.6}
        />
      </div>
 
      {/* =====================================================
          CONTENT
      ===================================================== */}
 
      <div className="image-layer">
 
        {/* =================================================
            LOGO
        ================================================= */}
 
        <Image
          className="home-logo"
          src="/assets/logo.svg"
          alt="Logo"
          width={150}
          height={30}
          priority
          loading="eager"
        />
 
        {/* =================================================
            HACKER HOUSE IMAGE
        ================================================= */}
 
        <Image
          className="hacker-house-image"
          src="/assets/Hacker-house-goa.png"
          alt="hackerhouse"
          width={1000}
          height={100}
          priority
          loading="eager"
        />
 
        {/* =================================================
            FLOATING HINDI IMAGE
        ================================================= */}
 
        <div className="hindi-image">
          <Image
            src="/assets/goa_hindi.svg"
            alt="hindi"
            fill
            loading="lazy"
            style={{
              objectFit: "contain",
            }}
          />
        </div>
 
        {/* =================================================
            NAVIGATION
        ================================================= */}
 
        <div className="navigation">
 
          {/* CHECK HYPE */}
 
          <button
            type="button"
            className="hype-button"
            onClick={handleHypeClick}
          >
            Check Hype
          </button>
 
          {/* CREATE */}
 
          <button
            type="button"
            className="create-button"
            onClick={handleCreateClick}
          >
            <div className="create-button-text">
              CREATE
            </div>
          </button>
 
        </div>
 
        {/* =================================================
            GOA / INDIA
        ================================================= */}
 
        <div className="location-text">
          GOA, INDIA · 28 – 31 OCT 2026
        </div>
 
        {/* =================================================
            STUDIO
        ================================================= */}
 
        <div className="studio-text">
          2:47 pm Studio
        </div>
 
        {/* =================================================
            BOTTOM HASHTAG
        ================================================= */}
 
        <div className="bottom-hashtag">
          #FrameInGoa • HH GOA 2026 • August 28-31, 2026 • Goa, India
        </div>
 
      </div>
 
      {/* =====================================================
          PREFETCH
      ===================================================== */}
 
      <link rel="prefetch" href="/create" />
      <link rel="prefetch" href="/hype" />
    </div>
  );
}
 
