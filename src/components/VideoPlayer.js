// Video Player Component (YouTube IFrame)
export function createVideoPlayer(videoId) {
    const container = document.createElement('div');
    container.className = 'video-player-container';

    // Use YouTube embed with enhanced parameters
    container.innerHTML = `
    <iframe 
      src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1" 
      title="YouTube video player" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      allowfullscreen>
    </iframe>
  `;

    return container;
}

// Update video player
export function updateVideoPlayer(videoId) {
    const container = document.querySelector('.video-player-container');
    if (container) {
        container.innerHTML = `
      <iframe 
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1" 
        title="YouTube video player" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen>
      </iframe>
    `;
    }
}
