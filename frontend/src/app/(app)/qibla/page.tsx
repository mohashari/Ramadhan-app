"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useUserStore } from "@/lib/stores";

function calcQiblaAngle(lat: number, lng: number): number {
  const KAABA_LAT = 21.4225;
  const KAABA_LNG = 39.8262;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLng = toRad(KAABA_LNG - lng);
  const latRad = toRad(lat);
  const kaabaLatRad = toRad(KAABA_LAT);
  const y = Math.sin(dLng) * Math.cos(kaabaLatRad);
  const x = Math.cos(latRad) * Math.sin(kaabaLatRad) - Math.sin(latRad) * Math.cos(kaabaLatRad) * Math.cos(dLng);
  const bearing = (Math.atan2(y, x) * 180) / Math.PI;
  return (bearing + 360) % 360;
}

export default function QiblaPage() {
  const { location, setLocation } = useUserStore();
  const [qiblaAngle, setQiblaAngle] = useState<number | null>(null);
  const [deviceHeading, setDeviceHeading] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [permissionState, setPermissionState] = useState<"idle" | "requesting" | "granted" | "denied">("idle");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleOrientation = useCallback((e: DeviceOrientationEvent) => {
    const alpha = e.alpha ?? 0;
    setDeviceHeading(alpha);
  }, []);

  useEffect(() => {
    if (location) {
      const angle = calcQiblaAngle(location.lat, location.lng);
      setQiblaAngle(angle);
    }
  }, [location]);

  useEffect(() => {
    window.addEventListener("deviceorientation", handleOrientation, true);
    return () => window.removeEventListener("deviceorientation", handleOrientation, true);
  }, [handleOrientation]);

  const requestLocation = () => {
    setPermissionState("requesting");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, city: "Current Location" });
        setPermissionState("granted");
      },
      () => {
        setError("Could not get location. Using default (Mecca).");
        setLocation({ lat: 21.3891, lng: 39.8579, city: "Mecca" });
        setPermissionState("granted");
      }
    );
  };

  const compassRotation = qiblaAngle !== null ? qiblaAngle - deviceHeading : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Qibla Direction</h1>
      <p className="text-white/50 text-sm">Find the direction of the Kaaba in Mecca</p>

      {!location ? (
        <div className="glass-card p-8 text-center space-y-4">
          <div className="text-6xl">🕌</div>
          <p className="text-white/70">Allow location access to find Qibla direction</p>
          <button
            onClick={requestLocation}
            disabled={permissionState === "requesting"}
            className="px-6 py-3 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-xl hover:bg-amber-500/30 transition-all"
          >
            {permissionState === "requesting" ? "Getting location..." : "Enable Location"}
          </button>
        </div>
      ) : (
        <>
          {error && <p className="text-yellow-400 text-sm bg-yellow-400/10 p-3 rounded-xl">{error}</p>}

          {/* Compass */}
          <div className="glass-card p-8 flex flex-col items-center space-y-6">
            <div className="relative w-64 h-64">
              {/* Compass ring */}
              <div className="absolute inset-0 rounded-full border-2 border-amber-500/30 flex items-center justify-center">
                <div className="absolute inset-4 rounded-full border border-white/10" />
                {/* Cardinal directions */}
                {[
                  { label: "N", top: "4px", left: "50%", transform: "translateX(-50%)" },
                  { label: "S", bottom: "4px", left: "50%", transform: "translateX(-50%)" },
                  { label: "E", right: "4px", top: "50%", transform: "translateY(-50%)" },
                  { label: "W", left: "4px", top: "50%", transform: "translateY(-50%)" },
                ].map(({ label, ...style }) => (
                  <span key={label} className="absolute text-xs text-white/40 font-bold" style={style as React.CSSProperties}>
                    {label}
                  </span>
                ))}

                {/* Qibla arrow */}
                <div
                  className="absolute w-full h-full transition-transform duration-200"
                  style={{ transform: `rotate(${compassRotation}deg)` }}
                >
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-b-[40px] border-l-transparent border-r-transparent border-b-amber-400" />
                    <span className="text-lg mt-1">🕋</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-4xl font-mono font-bold gold-gradient">{qiblaAngle?.toFixed(1)}°</p>
              <p className="text-white/50 text-sm mt-1">from North</p>
            </div>
          </div>

          <div className="glass-card p-4">
            <p className="text-white/50 text-xs text-center">
              📍 {location.city} ({location.lat.toFixed(4)}, {location.lng.toFixed(4)})
            </p>
            <p className="text-white/30 text-xs text-center mt-1">
              Point your device toward the arrow to face the Kaaba
            </p>
          </div>
        </>
      )}
    </div>
  );
}
