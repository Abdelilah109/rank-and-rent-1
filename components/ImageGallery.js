import React from 'react';

// Professional plumbing images with proper URLs
const PLUMBING_IMAGES = {
  casablanca: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop",
  rabat: "https://images.unsplash.com/photo-1566073771259-6a8506099975?w=800&h=600&fit=crop",
  marrakech: "https://images.unsplash.com/photo-1571019613454-1ba2d42d2d85?w=800&h=600&fit=crop",
  fes: "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?w=800&h=600&fit=crop",
  tanger: "https://images.unsplash.com/photo-1566073771259-6a8506099975?w=800&h=600&fit=crop",
  agadir: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
  meknes: "https://images.unsplash.com/photo-1571019613454-1ba2d42d2d85?w=800&h=600&fit=crop",
  oujda: "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?w=800&h=600&fit=crop",
  kenitra: "https://images.unsplash.com/photo-1566073771259-6a8506099975?w=800&h=600&fit=crop",
  tetouan: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
  safi: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop",
  maarif: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop",
  anfa: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
  default: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop"
};

// Blog images with specific topics
const BLOG_IMAGES = {
  "plomberie-maarif": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&h=800&fit=crop",
  "depannage-anfa": "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&h=800&fit=crop",
  "chauffe-eau-casablanca": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=800&fit=crop",
  "reparation-fuite-casablanca": "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?w=1200&h=800&fit=crop"
};

// Video URLs - using reliable sources
const PLUMBING_VIDEOS = {
  hero: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  tutorial: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  fallback: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
};

export function CityImage({ city, alt, className }) {
  const imageUrl = PLUMBING_IMAGES[city.toLowerCase()] || PLUMBING_IMAGES.default;
  
  return (
    <img
      src={imageUrl}
      alt={alt || `Plomberie ${city}`}
      className={className}
      loading="lazy"
      onError={(e) => {
        console.log('Image failed to load:', imageUrl);
        e.target.src = PLUMBING_IMAGES.default;
      }}
    />
  );
}

export function BlogImage({ slug, alt, className }) {
  const imageUrl = BLOG_IMAGES[slug] || PLUMBING_IMAGES.default;
  
  return (
    <img
      src={imageUrl}
      alt={alt || `Blog ${slug}`}
      className={className}
      loading="lazy"
      onError={(e) => {
        console.log('Blog image failed to load:', imageUrl);
        e.target.src = PLUMBING_IMAGES.default;
      }}
    />
  );
}

export function VideoPlayer({ src, poster, className, autoPlay = false, muted = false, loop = false }) {
  const videoSrc = src || PLUMBING_VIDEOS.fallback;
  const posterSrc = poster || "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop";
  
  return (
    <video
      className={className}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline
      poster={posterSrc}
      controls={!autoPlay}
      preload="metadata"
      onError={(e) => {
        console.log('Video failed to load:', videoSrc);
      }}
    >
      <source src={videoSrc} type="video/mp4" />
      <source src={videoSrc} type="video/webm" />
      Your browser does not support the video tag.
    </video>
  );
}

export function HeroVideo() {
  return (
    <VideoPlayer
      src={PLUMBING_VIDEOS.hero}
      poster="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1920&h=1080&fit=crop"
      className="w-full h-full object-cover"
      autoPlay={true}
      muted={true}
      loop={true}
    />
  );
}
