import React from 'react';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ArrowRightAltRoundedIcon from '@mui/icons-material/ArrowRightAltRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { videos } from '../data/videos';
import SectionHeading from './SectionHeading';

export function VideoCard({ video, index }) {
  return (
    <a className={`video-card video-${index + 1}`} href={video.youtubeUrl} target="_blank" rel="noreferrer">
      <div className="image-wrap">
        <img src={video.image} alt={`${video.title} thumbnail`} loading="lazy" />
        {video.image.startsWith('/videos/images/') && <span className="placeholder-tag">THUMBNAIL / REPLACE ME</span>}
        <span className="play-badge"><PlayArrowRoundedIcon /></span>
        <span className="card-index">{video.game}</span>
      </div>
      <div className="video-info">
        <div><span className="video-game">{video.category} / {video.game}</span><h3>{video.title}</h3></div>
        <ArrowOutwardRoundedIcon className="video-arrow" />
      </div>
    </a>
  );
}

export default function VideoSection() {
  const homepageVideos = videos.filter(video => video.homepage === 1);

  return (
    <section className="section videos-section" id="videos">
      <SectionHeading kicker="FRESH FROM THE MOON" title={<>Latest <span className="gradient-text">transmissions.</span></>} detail="A few recent stops on the long way around." />
      <div className="video-grid">{homepageVideos.map((video, index) => <VideoCard video={video} index={index} key={video.youtubeUrl} />)}</div>
      <div className="video-foot">
        <span><i /> NEW WORLDS, EVERY SO OFTEN</span>
        <a href="/videos">ALL VIDEOS <ArrowRightAltRoundedIcon /></a>
      </div>
    </section>
  );
}

