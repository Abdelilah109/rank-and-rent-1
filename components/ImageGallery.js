import React from 'react';

// Professional plumbing images with proper URLs
const PLUMBING_IMAGES = {
  casablanca: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  rabat: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  marrakech: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  fes: "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  tanger: "https://images.unsplash.com/photo-1566073771259-6a8506099975?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  agadir: "https://images.unsplash.com/photo-1571019613454-1ba2d42d2d85?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  meknes: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  oujda: "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  kenitra: "https://images.unsplash.com/photo-1566073771259-6a8506099975?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  tetouan: "https://images.unsplash.com/photo-1571019613454-1ba2d42d2d85?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  safi: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  default: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
};

// Blog images
const BLOG_IMAGES = {
  "plomberie-maarif": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "depannage-anfa": "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "chauffe-eau-casablanca": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "reparation-fuite-casablanca": "https://images.unsplash.com/photo-1581092796581-5c684c8a5c5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
};

// Video URLs
const PLUMBING_VIDEOS = {
  hero: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  tutorial: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
};

export function CityImage({ city, alt, className }) {
  const imageUrl = PLUMBING_IMAGES[city.toLowerCase()] || PLUMBING_IMAGES.default;
  
  return (
    <img
      src={imageUrl}
      alt={alt || `Plomberie ${city}`}
      className={className}
      loading="lazy"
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
    />
  );
}

export function VideoPlayer({ src, poster, className, autoPlay = false, muted = false, loop = false }) {
  return (
    <video
      className={className}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline
      poster={poster}
      controls={!autoPlay}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}

export function HeroVideo() {
  return (
    <VideoPlayer
      src={PLUMBING_VIDEOS.hero}
      poster="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
      className="w-full h-full object-cover"
      autoPlay={true}
      muted={true}
      loop={true}
    />
  );
}
