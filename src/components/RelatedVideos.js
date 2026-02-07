import { formatViewCount, formatRelativeTime, formatDuration, escapeHtml } from '../utils/format.js';

// Related Videos Component
export function createRelatedVideos(videos) {
    const container = document.createElement('div');
    container.className = 'related-videos';
    container.id = 'related-videos';

    container.innerHTML = `<div class="related-videos-title">関連動画</div>`;

    if (!videos || videos.length === 0) {
        container.innerHTML += '<p style="color: var(--text-secondary);">関連動画が見つかりません</p>';
        return container;
    }

    videos.forEach(video => {
        container.appendChild(createRelatedVideoCard(video));
    });

    return container;
}

// Create a related video card
function createRelatedVideoCard(video) {
    const card = document.createElement('div');
    card.className = 'related-video-card';

    const snippet = video.snippet || {};
    const statistics = video.statistics || {};
    const contentDetails = video.contentDetails || {};

    const videoId = video.id?.videoId || video.id;
    const title = escapeHtml(snippet.title || 'Untitled');
    const channelTitle = escapeHtml(snippet.channelTitle || 'Unknown Channel');
    const thumbnail = snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url || '';
    const viewCount = formatViewCount(statistics.viewCount);
    const publishedAt = formatRelativeTime(snippet.publishedAt);
    const duration = formatDuration(contentDetails.duration);

    card.innerHTML = `
    <div class="related-thumbnail">
      <img src="${thumbnail}" alt="${title}" loading="lazy">
      ${duration ? `<span class="duration">${duration}</span>` : ''}
    </div>
    <div class="related-video-info">
      <h4 class="video-title">${title}</h4>
      <span class="channel-name">${channelTitle}</span>
      <div class="video-stats">
        <span>${viewCount}</span>
        <span>${publishedAt}</span>
      </div>
    </div>
  `;

    card.addEventListener('click', () => {
        window.location.hash = `/video/${videoId}`;
    });

    return card;
}

// Create skeleton for related videos
export function createRelatedVideosSkeleton() {
    const container = document.createElement('div');
    container.className = 'related-videos';
    container.id = 'related-videos';

    container.innerHTML = `<div class="related-videos-title">関連動画</div>`;

    for (let i = 0; i < 10; i++) {
        container.innerHTML += `
      <div class="related-video-card">
        <div class="related-thumbnail skeleton"></div>
        <div class="related-video-info">
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text short"></div>
        </div>
      </div>
    `;
    }

    return container;
}

// Update related videos
export function updateRelatedVideos(videos) {
    const container = document.getElementById('related-videos');
    if (!container) return;

    container.innerHTML = `<div class="related-videos-title">関連動画</div>`;

    if (!videos || videos.length === 0) {
        container.innerHTML += '<p style="color: var(--text-secondary);">関連動画が見つかりません</p>';
        return;
    }

    videos.forEach(video => {
        container.appendChild(createRelatedVideoCard(video));
    });
}
