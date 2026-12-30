import React, { useState, useEffect, useRef } from "react";
import Header from "./Header";
import Footer from "./Footer";
import useScrollReveal from "../hooks/useScrollReveal";
import VGImg from "../images/vg.png";
import benStudioImg from "../images/ben_studio.png";
import benWebsiteImg from "../images/ben_website.png";
import flickFlowImg from "../images/flick_flow.jpg";
import JenniImg from "../images/jenni.jpg";
import NKImg from "../images/NK.png";
import clockedOutImg from "../images/clockedout.png";

// --- Design Project Card (List View) ---
const ProjectCard = ({
  title,
  location,
  services,
  year,
  link,
  isHovered,
  onHover,
  onLeave,
}) => {
  const handleClick = (e) => {
    e.preventDefault();
    if (link.startsWith("http")) {
      window.open(link, "_blank", "noopener,noreferrer");
    } else if (window.navigateWithSplash) {
      window.navigateWithSplash(link, title);
    }
  };

  return (
    <a
      href={link}
      onClick={handleClick}
      className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 items-center border-t border-gray-300 py-8 md:py-12 cursor-pointer transition-all duration-300 hover:border-[#1E90FF] hover:scale-[1.01]"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="md:col-span-1">
        <h3
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold transition-all duration-300 ${
            isHovered ? "text-[#1E90FF]" : "text-gray-900"
          }`}
        >
          {title}
        </h3>
      </div>
      <div className="md:col-span-1">
        <p
          className={`text-sm sm:text-base md:text-lg transition-colors duration-300 ${
            isHovered ? "text-[#1E90FF]" : "text-gray-600"
          }`}
        >
          {location}
        </p>
      </div>
      <div className="md:col-span-1">
        <p
          className={`text-sm sm:text-base md:text-lg transition-colors duration-300 ${
            isHovered ? "text-[#1E90FF]" : "text-gray-600"
          }`}
        >
          {services}
        </p>
      </div>
      <div className="md:col-span-1 md:text-right">
        <p
          className={`text-sm sm:text-base md:text-lg transition-colors duration-300 ${
            isHovered ? "text-[#1E90FF]" : "text-gray-600"
          }`}
        >
          {year}
        </p>
      </div>
    </a>
  );
};

// --- Design Project Grid Card ---
const ProjectGridCard = ({
  title,
  services,
  year,
  link,
  image,
  isHovered,
  onHover,
  onLeave,
}) => {
  const handleClick = (e) => {
    e.preventDefault();
    if (link.startsWith("http")) {
      window.open(link, "_blank", "noopener,noreferrer");
    } else if (window.navigateWithSplash) {
      window.navigateWithSplash(link, title);
    }
  };

  return (
    <a
      href={link}
      onClick={handleClick}
      className="block cursor-pointer group"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="relative w-full aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden mb-6">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="pt-4">
        <h3
          className={`text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 transition-colors duration-300 ${
            isHovered ? "text-[#1E90FF]" : "text-gray-900"
          }`}
        >
          {title}
        </h3>
        <div className="border-t border-gray-300 pt-4">
          <div className="flex justify-between items-center">
            <p
              className={`text-sm sm:text-base transition-colors duration-300 ${
                isHovered ? "text-[#1E90FF]" : "text-gray-600"
              }`}
            >
              {services}
            </p>
            <p
              className={`text-sm sm:text-base transition-colors duration-300 ${
                isHovered ? "text-[#1E90FF]" : "text-gray-600"
              }`}
            >
              {year}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
};

// --- YouTube Video Card Component ---
const VideoCard = ({ video, index }) => {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`;

  return (
    <div
      className="animate-on-scroll"
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div
        data-clickable
        className="relative w-full aspect-video rounded-2xl overflow-hidden bg-gray-900 cursor-pointer group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setPlaying(true)}
      >
        {playing ? (
          <iframe
            src={embedUrl}
            title={video.band}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={thumbnailUrl}
              alt={video.band}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className={`absolute inset-0 bg-black transition-opacity duration-300 ${
                hovered ? "opacity-30" : "opacity-20"
              }`}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
                  hovered ? "bg-[#1E90FF] scale-110" : "bg-white/20"
                }`}
              >
                <svg
                  className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="pt-6 border-b border-gray-300 pb-6">
        <div className="flex justify-between items-end gap-2">
          <div>
            <h3
              className={`text-2xl sm:text-3xl md:text-4xl font-semibold transition-colors duration-300 ${
                hovered ? "text-[#1E90FF]" : "text-gray-900"
              }`}
            >
              {video.band}
            </h3>
            {video.song && (
              <p className="text-gray-500 text-sm sm:text-base mt-1">
                {video.song}
              </p>
            )}
          </div>
          <p className="text-gray-400 text-sm flex-shrink-0">{video.time}</p>
        </div>
      </div>
    </div>
  );
};

// --- Filter Button Component ---
const FilterButton = ({ text, count, isActive, onClick }) => {
  const [xy, setXY] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const rafId = useRef(null);

  const handleMouseMove = (e) => {
    if (ref.current) {
      if (rafId.current) cancelAnimationFrame(rafId);
      rafId.current = requestAnimationFrame(() => {
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        setXY({ x: (x / rect.width) * 8, y: (y / rect.height) * 8 });
      });
    }
  };

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setXY({ x: 0, y: 0 });
        setIsHovered(false);
      }}
      className={`relative px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 overflow-hidden focus:outline-none focus:ring-0 focus-visible:ring-0 ${
        isActive
          ? "bg-black text-white"
          : "bg-white text-gray-700 border border-gray-300"
      }`}
      style={{
        transform: `translate(${xy.x}px, ${xy.y}px)`,
        transition: "transform 0.1s ease-out",
      }}
    >
      <div
        className="absolute inset-0 bg-[#1E90FF] transition-all duration-700 ease-out"
        style={{
          transform:
            isHovered && !isActive ? "translateY(0%)" : "translateY(100%)",
        }}
      />
      <span className="relative z-10">
        {text} <span className="text-xs">({count})</span>
      </span>
    </button>
  );
};

// --- View Toggle Button ---
const ViewToggle = ({ view, onToggle }) => {
  const [listXY, setListXY] = useState({ x: 0, y: 0 });
  const [gridXY, setGridXY] = useState({ x: 0, y: 0 });
  const [listHovered, setListHovered] = useState(false);
  const [gridHovered, setGridHovered] = useState(false);
  const listRef = useRef(null);
  const gridRef = useRef(null);
  const rafId = useRef(null);

  const handleListMouseMove = (e) => {
    if (listRef.current) {
      if (rafId.current) cancelAnimationFrame(rafId);
      rafId.current = requestAnimationFrame(() => {
        const rect = listRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        setListXY({ x: (x / rect.width) * 8, y: (y / rect.height) * 8 });
      });
    }
  };

  const handleGridMouseMove = (e) => {
    if (gridRef.current) {
      if (rafId.current) cancelAnimationFrame(rafId);
      rafId.current = requestAnimationFrame(() => {
        const rect = gridRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        setGridXY({ x: (x / rect.width) * 8, y: (y / rect.height) * 8 });
      });
    }
  };

  return (
    <div className="flex gap-2">
      <button
        ref={listRef}
        onClick={() => onToggle("list")}
        onMouseMove={handleListMouseMove}
        onMouseEnter={() => setListHovered(true)}
        onMouseLeave={() => {
          setListXY({ x: 0, y: 0 });
          setListHovered(false);
        }}
        className={`relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-300 overflow-hidden focus:outline-none focus:ring-0 focus-visible:ring-0 ${
          view === "list"
            ? "bg-black text-white"
            : "bg-white text-gray-700 border border-gray-300"
        }`}
        style={{
          transform: `translate(${listXY.x}px, ${listXY.y}px)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <div
          className="absolute inset-0 bg-[#1E90FF] transition-all duration-700 ease-out"
          style={{
            transform:
              listHovered && view !== "list"
                ? "translateY(0%)"
                : "translateY(100%)",
          }}
        />
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 relative z-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </button>
      <button
        ref={gridRef}
        onClick={() => onToggle("grid")}
        onMouseMove={handleGridMouseMove}
        onMouseEnter={() => setGridHovered(true)}
        onMouseLeave={() => {
          setGridXY({ x: 0, y: 0 });
          setGridHovered(false);
        }}
        className={`relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-300 overflow-hidden focus:outline-none focus:ring-0 focus-visible:ring-0 ${
          view === "grid"
            ? "bg-black text-white"
            : "bg-white text-gray-700 border border-gray-300"
        }`}
        style={{
          transform: `translate(${gridXY.x}px, ${gridXY.y}px)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <div
          className="absolute inset-0 bg-[#1E90FF] transition-all duration-700 ease-out"
          style={{
            transform:
              gridHovered && view !== "grid"
                ? "translateY(0%)"
                : "translateY(100%)",
          }}
        />
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 relative z-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
      </button>
    </div>
  );
};

const Work = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [view, setView] = useState("list");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useScrollReveal();

  useEffect(() => {
    let rafId;
    const handleMouseMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const designProjects = [
    {
      id: 0,
      title: "Virtuo Growth",
      location: "United States",
      services: "Design & Development",
      year: "2026",
      category: "design",
      link: "https://www.virtuogrowth.com/",
      image: VGImg,
    },
    {
      id: 1,
      title: "Ben Studio",
      location: "United States",
      services: "Design & Development",
      year: "2025",
      category: "design",
      link: "/ben-studio",
      image: benStudioImg,
    },
    {
      id: 2,
      title: "Ben Website",
      location: "United States",
      services: "Design & Development",
      year: "2025",
      category: "design",
      link: "/ben-website",
      image: benWebsiteImg,
    },
    {
      id: 3,
      title: "FlickFlow",
      location: "South Korea",
      services: "Design & Development",
      year: "2023",
      category: "design",
      link: "https://teerath24.github.io/FlickFlow/",
      image: flickFlowImg,
    },
    {
      id: 4,
      title: "JenniAI",
      location: "South Korea",
      services: "Design",
      year: "2023",
      category: "design",
      link: "https://www.figma.com/proto/fNMQL9vlVANKRd3JlyDVX1/Jenni?page-id=26%3A441&node-id=107-883&starting-point-node-id=107%3A883&mode=design&t=pRrqVW4XP6KT509U-1",
      image: JenniImg,
    },
    {
      id: 5,
      title: "PSCORE",
      location: "South Korea",
      services: "Design",
      year: "2023",
      category: "design",
      link: "https://www.figma.com/proto/LPJ1hOQCvGtd3mchw3lwFa/PSCORE?page-id=61%3A139&node-id=143-378&starting-point-node-id=143%3A378&mode=design&t=18cBmsynNFBt3FjZ-1",
      image: NKImg,
    },
  ];

  const videoProjects = [
    {
      id: 108,
      youtubeId: "L8LptBg7zCc",
      band: "D-LOG COLOR GRADING",
      song: "DJI Osmo Pocket 4 10-Bit D-Log Before & After | DaVinci Resolve",
      time: "1:41", // update if your final cut length differs
      category: "video",
    },
    {
      id: 107,
      youtubeId: "FHy47HIlit4",
      band: "DA NANG VILLA",
      song: "Modern 3-Story Villa in Da Nang | Real Estate Video Showcase",
      time: "0:46",
      category: "video",
    },
    {
      id: 100,
      youtubeId: "npuUYpq2Sew",
      band: "SEOUL",
      song: "I Went Back to Seoul to See the People I Missed",
      time: "11:10",
      category: "video",
    },
    {
      id: 101,
      youtubeId: "RzDWJeEl8-g",
      band: "MONTREAL",
      song: "How French Is Montreal?",
      time: "12:53",
      category: "video",
    },
    {
      id: 102,
      youtubeId: "gWJpJ3KstTA",
      band: "NEW YORK CITY",
      song: "My First Time in New York City Was Unforgettable",
      time: "13:20",
      category: "video",
    },
    {
      id: 103,
      youtubeId: "W042glN63pE",
      band: "MANILA",
      song: "I Stayed at 3 Five-Star Hotels in Manila – Which One Wins?",
      time: "13:31",
      category: "video",
    },
    {
      id: 104,
      youtubeId: "zlVTNveri5A",
      band: "PHILADELPHIA",
      song: "Why Is Everyone Sleepin on Philadelphia?",
      time: "07:57",
      category: "video",
    },
    {
      id: 105,
      youtubeId: "RMS3RHASDE8",
      band: "5 STAR HOTEL",
      song: "Living in a 5 Star Hotel in Vietnam",
      time: "19:03",
      category: "video",
    },
    {
      id: 106,
      youtubeId: "xpywNV_1w_I",
      band: "PlanetShakers",
      song: "Come Right Now",
      time: "3:27",
      category: "video",
    },
  ];

  const filterCounts = {
    all: designProjects.length + videoProjects.length,
    design: designProjects.length,
    video: videoProjects.length,
  };

  const currentProject = designProjects.find((p) => p.id === hoveredProject);

  return (
    <div className="min-h-screen bg-[#070709] pt-16 md:pt-20 pb-12 px-3 sm:px-6 md:px-10 flex flex-col items-center justify-center text-black">
      <Header />

      {/* 🎞️ MAIN FILM CANOPY CONTAINER */}
      <div className="relative w-full max-w-[1600px] rounded-[2.5rem] bg-[#0f0f13] border border-white/15 overflow-hidden shadow-[0_0_90px_rgba(0,0,0,0.95)] flex flex-col md:flex-row items-stretch">
        {/* 🎬 FULL HEIGHT SPROCKET HOLE STRIP */}
        <div className="relative w-full md:w-28 bg-[#0a0a0d] border-b md:border-b-0 md:border-r border-white/20 flex md:flex-col items-center justify-between p-4 md:py-8 z-30 flex-shrink-0">
          <span className="hidden md:block font-mono text-[11px] font-semibold tracking-[0.35em] text-gray-400 transform -rotate-90 whitespace-nowrap my-auto opacity-80">
            KODAK 7219 · ISO 400
          </span>
          <div className="w-full h-20 md:h-full flex md:flex-col items-center justify-around overflow-hidden py-2">
            <div className="flex md:flex-col gap-8 items-center animate-[sprocketScroll_25s_linear_infinite]">
              {[...Array(24)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-6 md:w-11 md:h-14 bg-[#050507] rounded-xl border-2 border-white/30 shadow-[inset_0_0_10px_rgba(0,0,0,1),0_0_12px_rgba(255,255,255,0.08)] flex-shrink-0"
                />
              ))}
            </div>
          </div>
        </div>

        {/* 🎞️ RIGHT MAIN FILM FRAME VIEWPORT */}
        <div className="relative flex-1 bg-[#f5f5f5] overflow-hidden rounded-[2rem] m-2 md:m-3 border border-red-950/20 shadow-[inset_0_0_60px_rgba(180,30,30,0.15)] flex flex-col">
          <div className="absolute inset-0 pointer-events-none z-20 shadow-[inset_0_0_80px_rgba(40,10,10,0.4)] rounded-[2rem]" />
          <div className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay opacity-25 bg-[radial-gradient(circle_at_center,rgba(255,100,100,0.15)_0%,rgba(0,0,0,0.6)_100%)]" />

          {/* 🚀 PAGE CONTENT WRAPPER */}
          <div className="relative z-10 overflow-y-auto flex-1">
            {/* Top Camera Status HUD Bar */}
            <div className="bg-black/90 text-white font-mono text-xs px-6 py-4 sm:px-10 flex justify-between items-center border-b border-white/10 tracking-widest uppercase">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                <span className="text-red-500 font-bold">REC</span>
                <span className="text-gray-400 font-mono hidden sm:inline">
                  PORTFOLIO_COMPLETE.MP4
                </span>
              </div>
              <div className="flex gap-4 sm:gap-8 text-gray-400 text-[11px] sm:text-xs">
                <span className="text-gray-400">ISO 400</span>
                <span className="font-semibold text-[#1E90FF]">24.00 FPS</span>
                <span className="hidden md:inline text-gray-400">WB 5600K</span>
                <span className="hidden lg:inline text-gray-400">
                  PRORES 422 HQ
                </span>
              </div>
            </div>

            {/* Main Content */}
            <div className="py-12 sm:py-16 md:py-20">
              <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-20">
                {/* Hero Section */}
                <div className="mb-16 animate-on-scroll">
                  <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light leading-tight mb-8 md:mb-12">
                    Elevating ideas into
                    <br />
                    digital realities
                  </h1>

                  {/* Filter and View Controls */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8">
                    <div className="flex flex-wrap gap-3">
                      <FilterButton
                        text="All Work"
                        count={filterCounts.all}
                        isActive={activeFilter === "all"}
                        onClick={() => setActiveFilter("all")}
                      />
                      <FilterButton
                        text="Video Editing"
                        count={filterCounts.video}
                        isActive={activeFilter === "video"}
                        onClick={() => setActiveFilter("video")}
                      />
                      <FilterButton
                        text="Design & Dev"
                        count={filterCounts.design}
                        isActive={activeFilter === "design"}
                        onClick={() => setActiveFilter("design")}
                      />
                    </div>

                    <ViewToggle view={view} onToggle={setView} />
                  </div>

                  {/* Column Headers for Design List View */}
                  {view === "list" && activeFilter !== "video" && (
                    <div className="hidden md:grid md:grid-cols-4 gap-8 border-b border-gray-300 pb-4 mb-2 animate-on-scroll">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">
                        CLIENT
                      </p>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">
                        LOCATION
                      </p>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">
                        SERVICES
                      </p>
                      <p className="text-xs text-gray-500 uppercase tracking-wider text-right">
                        YEAR
                      </p>
                    </div>
                  )}
                </div>

                {/* --- VIDEO EDITING SECTION --- */}
                {(activeFilter === "all" || activeFilter === "video") && (
                  <div className="mb-24">
                    {activeFilter === "all" && (
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-12">
                        {/* Responsive Header Row with Thumbnail Image */}
                        <div className="flex items-center gap-4 w-full md:flex-1">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-gray-200 flex-shrink-0 shadow-md">
                            <img
                              src={clockedOutImg}
                              alt="Clocked Out"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="hidden md:block flex-1 h-px bg-gray-300" />
                        </div>
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-400 uppercase tracking-wider sm:tracking-widest leading-snug">
                          Video Editing
                        </h2>
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
                      {videoProjects.map((video, i) => (
                        <VideoCard key={video.id} video={video} index={i} />
                      ))}
                    </div>
                  </div>
                )}

                {/* --- DESIGN PROJECTS SECTION --- */}
                {(activeFilter === "all" || activeFilter === "design") && (
                  <div>
                    {activeFilter === "all" && (
                      <h2 className="text-2xl sm:text-3xl font-light text-gray-400 uppercase tracking-widest mb-8">
                        Design & Development
                      </h2>
                    )}
                    {view === "list" ? (
                      <div className="animate-on-scroll">
                        {designProjects.map((project) => (
                          <ProjectCard
                            key={project.id}
                            title={project.title}
                            location={project.location}
                            services={project.services}
                            year={project.year}
                            link={project.link}
                            isHovered={hoveredProject === project.id}
                            onHover={() => setHoveredProject(project.id)}
                            onLeave={() => setHoveredProject(null)}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 animate-on-scroll">
                        {designProjects.map((project) => (
                          <ProjectGridCard
                            key={project.id}
                            title={project.title}
                            services={project.services}
                            year={project.year}
                            link={project.link}
                            image={project.image}
                            isHovered={hoveredProject === project.id}
                            onHover={() => setHoveredProject(project.id)}
                            onLeave={() => setHoveredProject(null)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <Footer />

            {/* Film Footer Camera HUD Bar */}
            <div className="bg-black text-gray-400 font-mono text-xs px-6 py-4 flex flex-col sm:flex-row justify-between items-center border-t border-white/10 gap-2">
              <span>FRAME: 01924</span>
              <div className="flex items-center gap-4">
                <span>AUDIO: 48KHZ STEREO</span>
                <span className="text-emerald-400 font-semibold">SYNC: OK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Preview on Hover - Only in List View & Design Filter */}
      {view === "list" && activeFilter !== "video" && currentProject && (
        <div
          className="fixed top-0 left-0 w-full h-full z-[9999]"
          style={{ pointerEvents: "none" }}
        >
          <div
            className="absolute will-change-transform"
            style={{
              left: `${mousePosition.x + 20}px`,
              top: `${mousePosition.y + 20}px`,
            }}
          >
            <div className="relative w-64 h-48 sm:w-80 sm:h-64 md:w-96 md:h-72 overflow-hidden rounded-lg shadow-2xl bg-black">
              <img
                src={currentProject.image}
                alt={currentProject.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* View Button Circle - Only in Grid View & Design Filter */}
      {view === "grid" &&
        activeFilter !== "video" &&
        hoveredProject !== null && (
          <div
            className="fixed top-0 left-0 w-full h-full z-[9999]"
            style={{ pointerEvents: "none" }}
          >
            <div
              className="absolute will-change-transform"
              style={{
                left: `${mousePosition.x}px`,
                top: `${mousePosition.y}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full bg-[#1E90FF] flex items-center justify-center shadow-2xl">
                <span className="text-white text-lg sm:text-xl md:text-2xl font-medium">
                  View
                </span>
              </div>
            </div>
          </div>
        )}

      {/* Keyframes for Sprocket Movement */}
      <style>{`
        @keyframes sprocketScroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Work;
