import { createVideoPlayer } from '../components/VideoPlayer.js';
import { createVideoInfo } from '../components/VideoInfo.js';
import { createRelatedVideosSkeleton, updateRelatedVideos } from '../components/RelatedVideos.js';
import { getVideoDetails, getChannelDetails, getRelatedVideos, getPopularVideos, isApiConfigured } from '../api/youtube.js';

// Sample video data for demo
const sampleVideoDetails = {
    id: 'dQw4w9WgXcQ',
    snippet: {
        title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
        channelTitle: 'Rick Astley',
        channelId: 'UCuAXFkgsw1L7xaCfnd5JJOw',
        publishedAt: '2009-10-25T06:57:33Z',
        description: `The official video for "Never Gonna Give You Up" by Rick Astley

"Never Gonna Give You Up" was a global smash on its release in July 1987, topping the charts in 25 countries including Rick's native UK and the US Billboard Hot 100. It also topped the charts in Australia, Germany, Ireland, Italy and many more.

Subscribe to the official Rick Astley YouTube channel: https://RickAstley.lnk.to/YTSubID

Follow Rick Astley:
Facebook: https://RickAstley.lnk.to/FBFollowID
Twitter: https://RickAstley.lnk.to/TwitterID
Instagram: https://RickAstley.lnk.to/InstagramID
Personal: https://www.rickastley.co.uk/
TikTok: https://RickAstley.lnk.to/TikTokID`,
        thumbnails: { medium: { url: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg' } }
    },
    statistics: {
        viewCount: '1500000000',
        likeCount: '16000000'
    },
    contentDetails: { duration: 'PT3M33S' }
};

const sampleChannel = {
    snippet: {
        title: 'Rick Astley',
        thumbnails: { default: { url: 'https://yt3.ggpht.com/ytc/AIdro_lGRc-05M2OoE1ejQdxeFhyP9o0XhFEWDHm_L-z8EpBuUNj=s88-c-k-c0x00ffffff-no-rj' } }
    },
    statistics: {
        subscriberCount: '14500000'
    }
};

const sampleRelatedVideos = [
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
];

export function createVideoPage(videoId) {
    const page = document.createElement('div');
    page.className = 'video-page';
    page.id = 'video-page';

    // Primary section (player + info)
    const primary = document.createElement('div');
    primary.className = 'video-primary';
    primary.id = 'video-primary';

    // Add player
    primary.appendChild(createVideoPlayer(videoId));

    // Add loading placeholder for video info
    const infoPlaceholder = document.createElement('div');
    infoPlaceholder.id = 'video-info-container';
    infoPlaceholder.innerHTML = `
    <div class="video-title-section">
      <div class="skeleton skeleton-text" style="width: 80%; height: 24px; margin-bottom: 16px;"></div>
      <div class="video-actions-row">
        <div class="channel-info">
          <div class="skeleton skeleton-avatar" style="width: 48px; height: 48px;"></div>
          <div style="flex: 1;">
            <div class="skeleton skeleton-text" style="width: 120px;"></div>
            <div class="skeleton skeleton-text short" style="width: 80px;"></div>
          </div>
        </div>
      </div>
    </div>
  `;
    primary.appendChild(infoPlaceholder);

    page.appendChild(primary);

    // Secondary section (related videos)
    const secondary = document.createElement('div');
    secondary.className = 'video-secondary';
    secondary.id = 'video-secondary';
    secondary.appendChild(createRelatedVideosSkeleton());

    page.appendChild(secondary);

    // Load video data
    loadVideoData(videoId);

    return page;
}

async function loadVideoData(videoId) {
    try {
        let video, channel, relatedVideos;

        if (!isApiConfigured()) {
            // Demo mode with sample data
            await new Promise(resolve => setTimeout(resolve, 500));

            video = { ...sampleVideoDetails, id: videoId };
            channel = sampleChannel;
            relatedVideos = sampleRelatedVideos;
        } else {
            // Fetch real data from API
            const [videoResponse, relatedResponse] = await Promise.all([
                getVideoDetails(videoId),
                getRelatedVideos(videoId, 15)
            ]);

            video = videoResponse.items?.[0];

            if (video) {
                const channelResponse = await getChannelDetails(video.snippet.channelId);
                channel = channelResponse.items?.[0];
            }

            relatedVideos = relatedResponse.items || [];

            // If no related videos, get popular videos as fallback
            if (relatedVideos.length === 0) {
                const popularResponse = await getPopularVideos(15);
                relatedVideos = popularResponse.items || [];
            }
        }

        // Update video info
        const infoContainer = document.getElementById('video-info-container');
        if (infoContainer && video) {
            const { createVideoInfo } = await import('../components/VideoInfo.js');
            infoContainer.innerHTML = '';
            infoContainer.appendChild(createVideoInfo(video, channel));
        }

        // Update related videos
        updateRelatedVideos(relatedVideos);

    } catch (error) {
        console.error('Error loading video data:', error);

        // Fallback to sample data
        const infoContainer = document.getElementById('video-info-container');
        if (infoContainer) {
            const { createVideoInfo } = await import('../components/VideoInfo.js');
            infoContainer.innerHTML = '';
            infoContainer.appendChild(createVideoInfo(sampleVideoDetails, sampleChannel));
        }
        updateRelatedVideos(sampleRelatedVideos);
    }
}
