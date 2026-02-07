import { createVideoGrid, updateVideoGrid } from '../components/VideoCard.js';
import { getPopularVideos, getVideosByCategory, searchVideos, isApiConfigured } from '../api/youtube.js';

// Category chip data
const categories = [
    { id: 'all', label: 'すべて' },
    { id: '10', label: '音楽' },
    { id: '20', label: 'ゲーム' },
    { id: '24', label: 'エンタメ' },
    { id: '17', label: 'スポーツ' },
    { id: '28', label: 'テクノロジー' },
    { id: '25', label: 'ニュース' },
    { id: '1', label: '映画' },
    { id: '22', label: 'ブログ' },
    { id: '26', label: 'ハウツー' },
];

// Sample data for demo mode
const sampleVideos = [
    {
        id: 'dQw4w9WgXcQ',
        snippet: {
            title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
            channelTitle: 'Rick Astley',
            publishedAt: '2009-10-25T06:57:33Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg' } }
        },
        statistics: { viewCount: '1500000000' },
        contentDetails: { duration: 'PT3M33S' }
    },
    {
        id: '9bZkp7q19f0',
        snippet: {
            title: 'PSY - GANGNAM STYLE(강남스타일) M/V',
            channelTitle: 'officialpsy',
            publishedAt: '2012-07-15T07:46:32Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/9bZkp7q19f0/mqdefault.jpg' } }
        },
        statistics: { viewCount: '4900000000' },
        contentDetails: { duration: 'PT4M13S' }
    },
    {
        id: 'kJQP7kiw5Fk',
        snippet: {
            title: 'Luis Fonsi - Despacito ft. Daddy Yankee',
            channelTitle: 'Luis Fonsi',
            publishedAt: '2017-01-12T05:00:01Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/kJQP7kiw5Fk/mqdefault.jpg' } }
        },
        statistics: { viewCount: '8200000000' },
        contentDetails: { duration: 'PT4M42S' }
    },
    {
        id: 'JGwWNGJdvx8',
        snippet: {
            title: 'Ed Sheeran - Shape of You (Official Music Video)',
            channelTitle: 'Ed Sheeran',
            publishedAt: '2017-01-30T05:00:01Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/JGwWNGJdvx8/mqdefault.jpg' } }
        },
        statistics: { viewCount: '6100000000' },
        contentDetails: { duration: 'PT4M24S' }
    },
    {
        id: 'RgKAFK5djSk',
        snippet: {
            title: 'Wiz Khalifa - See You Again ft. Charlie Puth',
            channelTitle: 'Wiz Khalifa',
            publishedAt: '2015-04-06T22:00:01Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/RgKAFK5djSk/mqdefault.jpg' } }
        },
        statistics: { viewCount: '5800000000' },
        contentDetails: { duration: 'PT3M58S' }
    },
    {
        id: 'fJ9rUzIMcZQ',
        snippet: {
            title: 'Queen – Bohemian Rhapsody (Official Video Remastered)',
            channelTitle: 'Queen Official',
            publishedAt: '2008-08-01T11:06:36Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/fJ9rUzIMcZQ/mqdefault.jpg' } }
        },
        statistics: { viewCount: '1600000000' },
        contentDetails: { duration: 'PT5M55S' }
    },
    {
        id: 'CevxZvSJLk8',
        snippet: {
            title: 'Katy Perry - Roar (Official)',
            channelTitle: 'Katy Perry',
            publishedAt: '2013-09-05T06:59:59Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/CevxZvSJLk8/mqdefault.jpg' } }
        },
        statistics: { viewCount: '3700000000' },
        contentDetails: { duration: 'PT4M30S' }
    },
    {
        id: 'OPf0YbXqDm0',
        snippet: {
            title: 'Mark Ronson - Uptown Funk (Official Video) ft. Bruno Mars',
            channelTitle: 'Mark Ronson',
            publishedAt: '2014-11-19T15:00:04Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/OPf0YbXqDm0/mqdefault.jpg' } }
        },
        statistics: { viewCount: '4800000000' },
        contentDetails: { duration: 'PT4M30S' }
    },
    {
        id: 'hT_nvWreIhg',
        snippet: {
            title: 'OneRepublic - Counting Stars (Official Music Video)',
            channelTitle: 'OneRepublic',
            publishedAt: '2013-05-31T04:00:02Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/hT_nvWreIhg/mqdefault.jpg' } }
        },
        statistics: { viewCount: '3600000000' },
        contentDetails: { duration: 'PT4M44S' }
    },
    {
        id: 'YQHsXMglC9A',
        snippet: {
            title: 'Adele - Hello (Official Music Video)',
            channelTitle: 'Adele',
            publishedAt: '2015-10-22T22:00:00Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/YQHsXMglC9A/mqdefault.jpg' } }
        },
        statistics: { viewCount: '3000000000' },
        contentDetails: { duration: 'PT6M7S' }
    },
    {
        id: 'pRpeEdMmmQ0',
        snippet: {
            title: 'Shakira - Waka Waka (This Time for Africa)',
            channelTitle: 'Shakira',
            publishedAt: '2010-06-04T22:34:37Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/pRpeEdMmmQ0/mqdefault.jpg' } }
        },
        statistics: { viewCount: '3400000000' },
        contentDetails: { duration: 'PT3M31S' }
    },
    {
        id: 'lp-EO5I60KA',
        snippet: {
            title: 'Eminem - Lose Yourself (Official Music Video)',
            channelTitle: 'Eminem',
            publishedAt: '2010-06-16T23:38:22Z',
            thumbnails: { medium: { url: 'https://i.ytimg.com/vi/lp-EO5I60KA/mqdefault.jpg' } }
        },
        statistics: { viewCount: '1200000000' },
        contentDetails: { duration: 'PT5M26S' }
    },
];

export function createHomePage() {
    const page = document.createElement('div');
    page.className = 'home-page';

    // Category chips
    const chipsContainer = document.createElement('div');
    chipsContainer.className = 'category-chips';
    chipsContainer.innerHTML = categories.map((cat, index) =>
        `<button class="chip${index === 0 ? ' active' : ''}" data-category="${cat.id}">${cat.label}</button>`
    ).join('');

    page.appendChild(chipsContainer);

    // Video grid
    page.appendChild(createVideoGrid(12));

    // Load videos
    loadVideos('all');

    // Category click handlers
    chipsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('chip')) {
            document.querySelectorAll('.chip').forEach(chip => chip.classList.remove('active'));
            e.target.classList.add('active');
            loadVideos(e.target.dataset.category);
        }
    });

    return page;
}

async function loadVideos(categoryId) {
    const grid = document.getElementById('video-grid');
    if (!grid) return;

    // Show loading state
    grid.innerHTML = '';
    for (let i = 0; i < 12; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'video-card';
        skeleton.innerHTML = `
      <div class="skeleton skeleton-thumbnail"></div>
      <div class="video-info">
        <div class="skeleton skeleton-avatar"></div>
        <div class="video-details">
          <div class="skeleton skeleton-text"></div>
          <div class="skeleton skeleton-text short"></div>
        </div>
      </div>
    `;
        grid.appendChild(skeleton);
    }

    try {
        let videos;

        if (!isApiConfigured()) {
            // Use sample data if API is not configured
            await new Promise(resolve => setTimeout(resolve, 500)); // Simulate loading
            videos = sampleVideos;
        } else {
            if (categoryId === 'all') {
                const response = await getPopularVideos(24);
                videos = response.items || [];
            } else {
                const response = await getVideosByCategory(categoryId, 24);
                videos = response.items || [];
            }
        }

        updateVideoGrid(videos);
    } catch (error) {
        console.error('Error loading videos:', error);
        // Fallback to sample data
        updateVideoGrid(sampleVideos);
    }
}

export async function loadSearchResults(query) {
    const grid = document.getElementById('video-grid');
    if (!grid) return;

    try {
        if (!isApiConfigured()) {
            // Filter sample data by query
            const filtered = sampleVideos.filter(v =>
                v.snippet.title.toLowerCase().includes(query.toLowerCase()) ||
                v.snippet.channelTitle.toLowerCase().includes(query.toLowerCase())
            );
            updateVideoGrid(filtered.length ? filtered : sampleVideos);
            return;
        }

        const response = await searchVideos(query, 24);
        const videos = response.items || [];
        updateVideoGrid(videos);
    } catch (error) {
        console.error('Error searching videos:', error);
        updateVideoGrid(sampleVideos);
    }
}
