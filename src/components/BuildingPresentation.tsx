"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, RotateCcw, ExternalLink, Play, Pause } from "lucide-react";

/* ─── Building coordinates ─────────────────────────────── */
const LNG = 2.369181;
const LAT = 48.856228;
const ALT = 0;

/* ─── Orbit tour stops around the building ─────────────── */
/* pitch: -15 to -25 = looking slightly down like iPhone Maps flyover */
/* range: 300-450m = far enough to see full building facades          */
const TOUR = [
  { heading: 0,   pitch: -18, range: 380 },
  { heading: 45,  pitch: -15, range: 350 },
  { heading: 90,  pitch: -20, range: 370 },
  { heading: 135, pitch: -15, range: 350 },
  { heading: 180, pitch: -18, range: 380 },
  { heading: 225, pitch: -15, range: 350 },
  { heading: 270, pitch: -20, range: 370 },
  { heading: 315, pitch: -15, range: 350 },
];

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Cesium: any;
  }
}

type Status = "idle" | "loading" | "ready" | "no-token" | "error";

export default function BuildingPresentation() {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const viewerRef = useRef<any>(null);
  const tourRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tourStepRef = useRef(0);
  const playingRef = useRef(false);

  const [status, setStatus] = useState<Status>("idle");
  const [playing, setPlaying] = useState(false);

  const TOKEN = process.env.NEXT_PUBLIC_CESIUM_TOKEN ?? "";

  /* ── fly to one tour stop using lookAt ─────────────── */
  function flyStep() {
    const viewer = viewerRef.current;
    const Cesium = window.Cesium;
    if (!viewer || !Cesium || !playingRef.current) return;

    const s = TOUR[tourStepRef.current % TOUR.length];
    tourStepRef.current += 1;

    /* flyToBoundingSphere gives us a proper "orbit around target" camera */
    const center = Cesium.Cartesian3.fromDegrees(LNG, LAT, 50);
    const sphere = new Cesium.BoundingSphere(center, 1);

    viewer.camera.flyToBoundingSphere(sphere, {
      offset: new Cesium.HeadingPitchRange(
        Cesium.Math.toRadians(s.heading),
        Cesium.Math.toRadians(s.pitch),
        s.range
      ),
      duration: 6,
      complete: () => {
        if (playingRef.current) {
          tourRef.current = setTimeout(flyStep, 400);
        }
      },
    });
  }

  function startTour() {
    if (tourRef.current) clearTimeout(tourRef.current);
    playingRef.current = true;
    setPlaying(true);
    tourStepRef.current = 0;
    flyStep();
  }

  function stopTour() {
    if (tourRef.current) clearTimeout(tourRef.current);
    playingRef.current = false;
    setPlaying(false);
  }

  function resetView() {
    stopTour();
    const viewer = viewerRef.current;
    const Cesium = window.Cesium;
    if (!viewer || !Cesium) return;
    const center = Cesium.Cartesian3.fromDegrees(LNG, LAT, 50);
    const sphere = new Cesium.BoundingSphere(center, 1);
    viewer.camera.flyToBoundingSphere(sphere, {
      offset: new Cesium.HeadingPitchRange(
        Cesium.Math.toRadians(0),
        Cesium.Math.toRadians(-18),
        380
      ),
      duration: 2,
    });
  }

  /* ── bootstrap Cesium via CDN ─────────────────────── */
  useEffect(() => {
    if (!TOKEN) { setStatus("no-token"); return; }
    if (!containerRef.current) return;

    setStatus("loading");
    let destroyed = false;

    /* inject CSS */
    if (!document.getElementById("cesium-css")) {
      const link = document.createElement("link");
      link.id = "cesium-css";
      link.rel = "stylesheet";
      link.href =
        "https://cesium.com/downloads/cesiumjs/releases/1.124/Build/Cesium/Widgets/widgets.css";
      document.head.appendChild(link);
    }

    /* inject JS */
    const loadCesium = () =>
      new Promise<void>((resolve, reject) => {
        if (window.Cesium) { resolve(); return; }
        const s = document.createElement("script");
        s.id = "cesium-js";
        s.src =
          "https://cesium.com/downloads/cesiumjs/releases/1.124/Build/Cesium/Cesium.js";
        s.onload = () => resolve();
        s.onerror = reject;
        document.head.appendChild(s);
      });

    loadCesium()
      .then(() => {
        if (destroyed || !containerRef.current) return;
        const Cesium = window.Cesium;
        Cesium.Ion.defaultAccessToken = TOKEN;

        const viewer = new Cesium.Viewer(containerRef.current, {
          globe: false,
          timeline: false,
          animation: false,
          baseLayerPicker: false,
          homeButton: false,
          sceneModePicker: false,
          navigationHelpButton: false,
          geocoder: false,
          fullscreenButton: false,
          infoBox: false,
          selectionIndicator: false,
          creditContainer: document.createElement("div"), // hide credit overlay
        });

        viewerRef.current = viewer;

        /* Load Google Photorealistic 3D Tiles */
        Cesium.createGooglePhotorealistic3DTileset()
          .then((tileset: unknown) => {
            if (destroyed) return;
            viewer.scene.primitives.add(tileset);

            /* Target point — building at street level, 50m center height */
            const center = Cesium.Cartesian3.fromDegrees(LNG, LAT, 50);
            const sphere = new Cesium.BoundingSphere(center, 1);

            /* Start far away looking down */
            viewer.camera.flyToBoundingSphere(sphere, {
              offset: new Cesium.HeadingPitchRange(
                Cesium.Math.toRadians(20),
                Cesium.Math.toRadians(-45),
                1200
              ),
              duration: 0,
            });

            /* Cinematic fly-in to street-level side view */
            setTimeout(() => {
              if (destroyed) return;
              viewer.camera.flyToBoundingSphere(sphere, {
                offset: new Cesium.HeadingPitchRange(
                  Cesium.Math.toRadians(20),
                  Cesium.Math.toRadians(-18),
                  380
                ),
                duration: 4,
                complete: () => {
                  if (!destroyed) {
                    setStatus("ready");
                    setTimeout(() => {
                      if (!destroyed) startTour();
                    }, 600);
                  }
                },
              });
            }, 300);
          })
          .catch(() => {
            if (!destroyed) setStatus("error");
          });
      })
      .catch(() => {
        if (!destroyed) setStatus("error");
      });

    return () => {
      destroyed = true;
      stopTour();
      if (viewerRef.current && !viewerRef.current.isDestroyed()) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [TOKEN]);

  /* ── render ───────────────────────────────────────── */
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100vh" }}>

      {/* Cesium canvas */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full bg-[#0d1b2a]" />

      {/* ── Loading ── */}
      <AnimatePresence>
        {(status === "idle" || status === "loading") && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            className="absolute inset-0 z-30 bg-[#0d1b2a] flex flex-col items-center justify-center gap-6"
          >
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-2 border-white/10 border-t-village-earth animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin size={24} className="text-village-earth" />
              </div>
            </div>
            <div className="text-center space-y-1">
              <p className="text-white font-serif text-xl font-semibold">
                Chargement de la vue 3D
              </p>
              <p className="text-white/40 text-sm">
                14-18 Rue Amelot · 75011 Paris
              </p>
            </div>
            {/* animated dots */}
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-village-earth/60"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── No token ── */}
      {status === "no-token" && (
        <div className="absolute inset-0 z-30 bg-[#0d1b2a] flex items-center justify-center">
          <div className="text-center px-8 max-w-lg">
            <div className="w-20 h-20 rounded-3xl bg-village-earth/20 flex items-center justify-center mx-auto mb-6 border border-village-earth/30">
              <MapPin size={36} className="text-village-earth" />
            </div>
            <h3 className="text-white font-serif text-2xl font-bold mb-2">
              Vue 3D photorealistic
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Ajoutez votre token Cesium ion gratuit pour voir le bâtiment en 3D réelle.
            </p>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 text-left">
              <p className="text-white/30 text-xs uppercase tracking-wider font-bold mb-2">
                .env.local
              </p>
              <code className="text-village-gold text-sm">
                NEXT_PUBLIC_CESIUM_TOKEN=eyJhb...
              </code>
            </div>
            <a
              href="https://ion.cesium.com/signin/createAccount"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-village-earth text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-village-earth/90 hover:scale-105 transition-all shadow-xl shadow-village-earth/20"
            >
              <ExternalLink size={15} />
              Créer compte gratuit — ion.cesium.com
            </a>
            <p className="text-white/25 text-xs mt-4">
              Gratuit · Sans carte bancaire · 1 000 sessions/mois
            </p>
          </div>
        </div>
      )}

      {/* ── Error ── */}
      {status === "error" && (
        <div className="absolute inset-0 z-30 bg-[#0d1b2a] flex items-center justify-center">
          <div className="text-center px-8 max-w-md">
            <p className="text-white font-serif text-xl mb-3">
              Impossible de charger les tuiles 3D
            </p>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Vérifiez que votre token Cesium ion est valide et que vous avez activé
              les &quot;Google Photorealistic 3D Tiles&quot; dans votre compte Cesium ion.
            </p>
            <a
              href="https://ion.cesium.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-village-gold text-sm font-semibold hover:underline"
            >
              <ExternalLink size={14} /> Ouvrir Cesium ion
            </a>
          </div>
        </div>
      )}

      {/* ── Gradients ── */}
      <div
        className="absolute top-0 inset-x-0 h-40 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to bottom,rgba(13,27,42,.9),transparent)" }}
      />
      <div
        className="absolute bottom-0 inset-x-0 h-52 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to top,rgba(13,27,42,.9),transparent)" }}
      />

      {/* ── Top label ── */}
      {status === "ready" && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute top-6 left-0 right-0 z-20"
        >
          <div className="container-custom flex items-center justify-between">
            <div>
              <span className="text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase block mb-1">
                Présentation 3D — Photorealistic
              </span>
              <h2 className="text-white font-serif text-2xl md:text-3xl font-bold">
                Notre résidence
              </h2>
              <p className="text-white/50 text-sm mt-0.5 flex items-center gap-1.5">
                <MapPin size={12} className="text-village-earth" />
                14-18 Rue Amelot · 75011 Paris
              </p>
            </div>

            {/* powered by badge */}
            <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white/30 text-xs">
              <span>Powered by</span>
              <span className="font-bold text-white/50">Cesium + Google 3D Tiles</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── Bottom controls ── */}
      {status === "ready" && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="absolute bottom-8 left-0 right-0 z-20"
        >
          <div className="container-custom flex items-end justify-between gap-4">
            {/* Info badge */}
            <div
              className="rounded-2xl px-5 py-4 border border-white/10 shadow-2xl"
              style={{ background: "rgba(13,27,42,0.75)", backdropFilter: "blur(20px)" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-village-earth animate-pulse" />
                <span className="text-white/40 text-[10px] font-bold tracking-widest uppercase">
                  Vue satellite 3D réelle
                </span>
              </div>
              <p className="text-white font-serif font-semibold text-lg leading-tight">Amelot 1</p>
              <p className="text-white/50 text-xs mt-0.5">14-18 Rue Amelot, 75011 Paris</p>
              <div className="mt-3 pt-3 border-t border-white/10 flex gap-6 text-center">
                <div>
                  <p className="text-village-gold font-bold font-serif">48.856°N</p>
                  <p className="text-white/30 text-[9px] uppercase tracking-wider">Latitude</p>
                </div>
                <div>
                  <p className="text-village-gold font-bold font-serif">2.369°E</p>
                  <p className="text-white/30 text-[9px] uppercase tracking-wider">Longitude</p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col items-end gap-3">
              <button
                onClick={() => (playing ? stopTour() : startTour())}
                className="flex items-center gap-2.5 bg-village-earth text-white px-6 py-3.5 rounded-full font-semibold text-sm hover:bg-village-earth/90 hover:scale-105 transition-all shadow-xl shadow-village-earth/30"
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
                {playing ? "Pause" : "Orbite auto"}
              </button>
              <button
                onClick={resetView}
                className="flex items-center gap-2 text-white/50 hover:text-white text-xs font-semibold uppercase tracking-wider transition-all"
                style={{
                  background: "rgba(13,27,42,0.6)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  padding: "10px 18px",
                  borderRadius: "999px",
                }}
              >
                <RotateCcw size={13} /> Réinitialiser
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
