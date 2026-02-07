import { formatViewCount, formatRelativeTime, formatDuration, escapeHtml } from '../utils/format.js';

// Create a video card
export function createVideoCard(video) {
    const card = document.createElement('div');
    card.className = 'video-card';

    const snippet = video.snippet || {};
    const statistics = video.statistics || {};
    const contentDetails = video.contentDetails || {};

    const videoId = video.id?.videoId || video.id;
    const title = escapeHtml(snippet.title || 'Untitled');
    const channelTitle = escapeHtml(snippet.channelTitle || 'Unknown Channel');
    const thumbnail = snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || '';
    const channelThumbnail = snippet.thumbnails?.default?.url || '';
    const viewCount = formatViewCount(statistics.viewCount);
    const publishedAt = formatRelativeTime(snippet.publishedAt);
    const duration = formatDuration(contentDetails.duration);

    card.innerHTML = `
    <div class="thumbnail-container">
      <img class="thumbnail" src="${thumbnail}" alt="${title}" loading="lazy">
      ${duration ? `<span class="duration">${duration}</span>` : ''}
    </div>
    <div class="video-info">
      <div class="channel-avatar">
        ${channelThumbnail ? `<img src="${channelThumbnail}" alt="${channelTitle}">` : ''}
      </div>
      <div class="video-details">
        <h3 class="video-title">${title}</h3>
        <div class="video-meta">
          <span class="channel-name">${channelTitle}</span>
          <div class="video-stats">
            <span>${viewCount}</span>
            <span>${publishedAt}</span>
          </div>
        </div>
      </div>
    </div>
  `;

    card.addEventListener('click', () => {
        window.location.hash = `/video/${videoId}`;
    });

    return card;
}

// Create skeleton loader card
export function createSkeletonCard() {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.innerHTML = `
    <div class="skeleton skeleton-thumbnail"></div>
    <div class="video-info">
      <div class="skeleton skeleton-avatar"></div>
      <div class="video-details">
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text short"></div>
      </div>
    </div>
  `;
    return card;
}

// Create video grid with skeleton loaders
export function createVideoGrid(count = 12) {
    const grid = document.createElement('div');
    grid.className = 'video-grid';
    grid.id = 'video-grid';

    for (let i = 0; i < count; i++) {
        grid.appendChild(createSkeletonCard());
    }

    return grid;
}

// Update video grid with actual videos
export function updateVideoGrid(videos) {
    const grid = document.getElementById('video-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (!videos || videos.length === 0) {
        grid.innerHTML = `
      <div class="error-message">
        <h2>動画が見つかりません</h2>
        <p>後でもう一度お試しください</p>
      </div>
    `;
        return;
    }

    videos.forEach(video => {
        grid.appendChild(createVideoCard(video));
    });
}
