import React from 'react';
import { useState } from 'react';
import { videos } from '../data/videos';
import SectionHeading from '../components/SectionHeading';
import { VideoCard } from '../components/VideoSection';

export default function VideosPage() {
  const categories = [...new Set(videos.map(video => video.category || 'Other'))];
  const [activeCategory, setActiveCategory] = useState('All categories');
  const visibleVideos = activeCategory === 'All categories'
    ? videos
    : videos.filter(video => (video.category || 'Other') === activeCategory);

  return (
    <main className="videos-page">
      <SectionHeading
        kicker="THE VIDEO ARCHIVE"
        title={<>Every game. Every <span className="gradient-text">transmission.</span></>}
        detail="Browse gameplay by category, then find videos grouped under each game."
      />
      <div className="filter-row video-category-filters" role="group" aria-label="Filter videos by category">
        {['All categories', ...categories].map(category => (
          <button
            className={activeCategory === category ? 'filter-chip selected' : 'filter-chip'}
            key={category}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="video-grid video-library-grid">
        {visibleVideos.map((video, index) => (
          <VideoCard video={video} index={index} key={video.youtubeUrl} />
        ))}
      </div>
    </main>
  );
}
