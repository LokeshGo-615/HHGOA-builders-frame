"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Orbitron } from "next/font/google";
import html2canvas from 'html2canvas';

// Self-hosted + preloaded by Next.js, so the font is ready in the very first
// paint — no async @import, no fallback-font flash, no layout shift on reload.
const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

interface CardData {
  name: string;
  role: string;
  photo: string | null;
}

// Card artwork is 768 x 1376 px. These positions were measured directly
// against that image so the overlays line up with the printed frame/pills.
const CARD_ASPECT = "768 / 1376";

// Circle photo: diameter = 35.68% of card width, centered in the printed oval frame
const PHOTO_CIRCLE = { top: "20.4%", left: "32.6%", width: "35.68%" };

// Pills are centered on the same x as the printed CXVDF / VDSV pills, but
// width is now dynamic ("fit-content") so long names/roles never get clipped.
const NAME_PILL = { top: "65%", height: "4.3%", centerLeft: "50%", minWidth: "38.3%" };
const ROLE_PILL = { top: "70%", height: "2.76%", centerLeft: "50%", minWidth: "30%" };

// Shrinks font size for longer text so it always stays on one line and fully visible.
function fitFontSize(text: string, maxRem: number, minRem: number, idealChars: number) {
  if (!text) return maxRem;
  if (text.length <= idealChars) return maxRem;
  const scaled = maxRem * (idealChars / text.length);
  return Math.max(minRem, scaled);
}

export default function PreviewPage() {
  const router = useRouter();
  const [cardData, setCardData] = useState<CardData | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const data = localStorage.getItem("cardData");
    if (data) {
      setCardData(JSON.parse(data));
    } else {
      router.push("/create");
    }
  }, [router]);

  const downloadCard = async () => {
    const card = cardRef.current;
    if (!card) return;

    try {
      const canvas: HTMLCanvasElement = await html2canvas(card, {
        scale: 2,
        backgroundColor: '#0a0a0a',
        useCORS: true,
        allowTaint: true,
        logging: false,
      });

      const link = document.createElement('a');
      link.download = `ID-Card-${cardData?.name || 'user'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error: unknown) {
      console.error('Download error:', error);
      alert('Failed to download card. Please try again.');
    }
  };

  // Share to X (Twitter) Function with Confirmation
  const shareToX = async () => {
    const card = cardRef.current;
    if (!card) return;

    const wantToAddImage = confirm(
      '📸 Do you want to add your ID Card image to the post?\n\n' +
      '• Click "OK" - Card image will be attached\n' +
      '• Click "Cancel" - Share text only'
    );

    setIsSharing(true);

    try {
      let imageDataUrl: string | null = null;
      let blob: Blob | null = null;

      if (wantToAddImage) {
        const canvas: HTMLCanvasElement = await html2canvas(card, {
          scale: 2,
          backgroundColor: '#0a0a0a',
          useCORS: true,
          allowTaint: true,
          logging: false,
        });

        blob = await new Promise<Blob>((resolve) => {
          canvas.toBlob((blob) => {
            resolve(blob!);
          }, 'image/png');
        });

        const reader = new FileReader();
        imageDataUrl = await new Promise<string>((resolve) => {
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.readAsDataURL(blob!);
        });
      }

      const tweetText = encodeURIComponent(
        `🚀 Check out my HH Goa 2026 Builder ID Card!\n\n` +
        `🏷️ ${cardData?.name} | ${cardData?.role}\n\n` +
        `#HHGoa2026 #HackerHouse #Goa #BuildShipRepeat #HackerHouseGoa`
      );

      const twitterUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;
      window.open(twitterUrl, '_blank', 'width=600,height=600');

      if (wantToAddImage && imageDataUrl && blob) {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              [blob.type]: blob
            })
          ]);

          setTimeout(() => {
            alert('✅ Your ID Card image has been copied to clipboard!\n\n' +
                  '1. Go to the X (Twitter) tab that just opened\n' +
                  '2. Click on the image icon 📷 in the tweet composer\n' +
                  '3. Paste (Ctrl+V / Cmd+V) the image\n' +
                  '4. Click "Post" to share your card!');
          }, 500);
        } catch (clipError) {
          console.log('Clipboard copy failed');
          alert('📋 Could not copy image automatically.\n\n' +
                'Please download the card image and attach it to your tweet manually.');
        }
      } else {
        setTimeout(() => {
          alert('✅ Your tweet text is ready in X (Twitter)!\n\n' +
                'Just review and click "Post" to share.');
        }, 500);
      }

      setIsSharing(false);

    } catch (error: unknown) {
      console.error('Share error:', error);

      const tweetText = encodeURIComponent(
        `🚀 Check out my HH Goa 2026 Builder ID Card!\n\n` +
        `🏷️ ${cardData?.name} | ${cardData?.role}\n\n` +
        `#HHGoa2026 #HackerHouse #Goa #BuildShipRepeat #HackerHouseGoa`
      );
      window.open(
        `https://twitter.com/intent/tweet?text=${tweetText}`,
        '_blank'
      );

      alert('⚠️ Could not share image directly.\n\nYour tweet text is ready in X (Twitter).');
      setIsSharing(false);
    }
  };

  if (!cardData) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          backgroundColor: "#0a0a0a",
          color: "#A7EF9E",
          fontFamily: "monospace",
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <>
      <style jsx global>{`
        *::-webkit-scrollbar {
          display: none;
        }
        * {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>

      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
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
            zIndex: 0,
          }}
        >
          <Image
            src="/assets/card back.jpg"
            alt="Background"
            fill
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </div>

        {/* Dark Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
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
            backgroundColor: "rgba(167, 239, 158, 0.15)",
            color: "#A7EF9E",
            border: "1px solid rgba(167, 239, 158, 0.3)",
            borderRadius: "8px",
            cursor: "pointer",
            fontFamily: "monospace",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s",
            fontSize: "0.9rem",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.25)";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.15)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          ← Back
        </button>

        {/* ✅ "Your Boarding Pass is Ready" Text */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: "#A7EF9E",
              fontFamily: orbitron.style.fontFamily,
              fontSize: "1.4rem",
              fontWeight: 700,
              letterSpacing: "4px",
              textTransform: "uppercase",
              textShadow: "0 0 30px rgba(167, 239, 158, 0.3)",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              padding: "10px 30px",
              borderRadius: "12px",
              border: "1px solid rgba(167, 239, 158, 0.2)",
              backdropFilter: "blur(10px)",
            }}
          >
            🎟️ Your Boarding Pass is Ready
          </div>
        </div>

        {/* CARD */}
        <div
          ref={cardRef}
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: "400px",
            aspectRatio: CARD_ASPECT,
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 0 60px rgba(167, 239, 158, 0.12)",
            backgroundImage: "url('/assets/card_img.jpg')",
            backgroundSize: "100% 100%",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Photo — true circle, centered in the printed oval frame */}
          <div
            style={{
              position: "absolute",
              top: PHOTO_CIRCLE.top,
              left: PHOTO_CIRCLE.left,
              width: PHOTO_CIRCLE.width,
              aspectRatio: "1 / 1",
              borderRadius: "50%",
              overflow: "hidden",
              backgroundColor: "#f0e6d2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.1)",
            }}
          >
            {cardData.photo ? (
              <img
                src={cardData.photo}
                alt="Profile"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            ) : (
              <span style={{ fontSize: "3rem", color: "#c9b98a" }}>👤</span>
            )}
          </div>

          {/* Name — solid pill, same position as the printed one, auto-widens
              and auto-shrinks font so the full name always shows on one line */}
          <div
            style={{
              position: "absolute",
              top: NAME_PILL.top,
              left: NAME_PILL.centerLeft,
              transform: "translateX(-50%)",
              minWidth: NAME_PILL.minWidth,
              maxWidth: "90%",
              width: "fit-content",
              height: NAME_PILL.height,
              boxSizing: "border-box",
              borderRadius: "999px",
              backgroundColor: "#0b3818",
              border: "1px solid rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 5%",
            }}
          >
            <span
              style={{
                color: "#FFFFFF",
                fontFamily: orbitron.style.fontFamily,
                fontWeight: 700,
                letterSpacing: "1px",
                whiteSpace: "nowrap",
                textTransform: "uppercase",
                fontSize: `${fitFontSize(cardData.name, 1.05, 0.5, 9)}rem`,
              }}
            >
              {cardData.name}
            </span>
          </div>

          {/* Role — solid pill, same position as the printed one, auto-widens
              and auto-shrinks font so the full role always shows on one line */}
          <div
            style={{
              position: "absolute",
              top: ROLE_PILL.top,
              left: ROLE_PILL.centerLeft,
              transform: "translateX(-50%)",
              minWidth: ROLE_PILL.minWidth,
              maxWidth: "85%",
              width: "fit-content",
              height: ROLE_PILL.height,
              boxSizing: "border-box",
              borderRadius: "999px",
              backgroundColor: "#f0b400",
              border: "1px solid rgba(0,0,0,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 5%",
            }}
          >
            <span
              style={{
                color: "#7A1E1E",
                fontFamily: orbitron.style.fontFamily,
                fontWeight: 700,
                letterSpacing: "1px",
                whiteSpace: "nowrap",
                textTransform: "uppercase",
                fontSize: `${fitFontSize(cardData.role, 0.85, 0.42, 12)}rem`,
              }}
            >
              {cardData.role}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            marginTop: "25px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => router.push("/create")}
            style={{
              padding: "12px 24px",
              backgroundColor: "rgba(167, 239, 158, 0.15)",
              color: "#A7EF9E",
              border: "1px solid rgba(167, 239, 158, 0.3)",
              borderRadius: "8px",
              cursor: "pointer",
              fontFamily: "monospace",
              fontSize: "0.85rem",
              transition: "all 0.3s",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.25)";
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(167, 239, 158, 0.15)";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            ✏️ Edit
          </button>

          <button
            onClick={downloadCard}
            style={{
              padding: "12px 24px",
              backgroundColor: "#A7EF9E",
              color: "#0a0a0a",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontFamily: "monospace",
              fontSize: "0.85rem",
              fontWeight: "bold",
              transition: "all 0.3s",
              boxShadow: "0 0 30px rgba(167, 239, 158, 0.2)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 0 50px rgba(167, 239, 158, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 0 30px rgba(167, 239, 158, 0.2)";
            }}
          >
            💾 Download
          </button>

          {/* Share to X Button */}
          <button
            onClick={shareToX}
            disabled={isSharing}
            style={{
              padding: "12px 24px",
              backgroundColor: isSharing ? "#333" : "#000000",
              color: "#FFFFFF",
              border: "1px solid #FFFFFF",
              borderRadius: "8px",
              cursor: isSharing ? "not-allowed" : "pointer",
              fontFamily: "monospace",
              fontSize: "0.85rem",
              fontWeight: "bold",
              transition: "all 0.3s",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              opacity: isSharing ? 0.6 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isSharing) {
                e.currentTarget.style.backgroundColor = "#1a1a1a";
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isSharing) {
                e.currentTarget.style.backgroundColor = "#000000";
                e.currentTarget.style.transform = "scale(1)";
              }
            }}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            {isSharing ? "Sharing..." : "Share to X"}
          </button>
        </div>
      </div>
    </>
  );
}
