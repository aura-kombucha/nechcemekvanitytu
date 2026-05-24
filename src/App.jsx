import { useState, useEffect } from "react";

const videos = [
  { id: "EBKQwJ1Q6Pg", title: "Rozjezd Bomby #01", desc: "První epizoda podcastového studia Antigravity.", thumb: "https://img.youtube.com/vi/EBKQwJ1Q6Pg/maxresdefault.jpg" },
  { id: "MLPdHcNQV0E", title: "Rozjezd Bomby #02", desc: "Druhá epizoda. Hosté, kteří mají co říct.", thumb: "https://img.youtube.com/vi/MLPdHcNQV0E/maxresdefault.jpg" },
  { id: "EBKQwJ1Q6Pg", title: "Rozjezd Bomby #03", desc: "Třetí epizoda. Kreativita a lidé z Liberce.", thumb: "https://img.youtube.com/vi/EBKQwJ1Q6Pg/maxresdefault.jpg" }
];

function VideoCard({ video, index }) {
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  return (
    <div className="video-card" style={{ opacity: 0, animation: `fadeUp 0.7s ease forwards`, animationDelay: `${0.1 + index * 0.15}s` }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="video-wrapper">
        {playing ? (
          <iframe src={`https://www.youtube.com/embed/${video.id}?autoplay=1`} title={video.title} style={{ width: "100%", height: "100%", position: "absolute" }} allowFullScreen />
        ) : (
          <div className="thumb-container" onClick={() => setPlaying(true)}>
            <img src={video.thumb} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease", transform: hovered ? "scale(1.05)" : "scale(1)", filter: hovered ? "brightness(0.5)" : "brightness(0.35)" }} />
            <button className="play-btn">▶</button>
          </div>
        )}
      </div>
      <div className="card-info">
        <h3>{video.title}</h3>
        <p>{video.desc}</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ background: '#050505', color: '#fff', minHeight: '100vh', padding: '40px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '4rem', fontFamily: 'sans-serif' }}>ANTIGRAVITY</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '40px' }}>
        {videos.map((v, i) => <VideoCard key={v.id} video={v} index={i} />)}
      </div>
    </div>
  );
}