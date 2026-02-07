// YouTube Data API configuration
const API_KEY = 'YOUR_API_KEY'; // Replace with your YouTube Data API key
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

// Cache for API responses
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache(url, cacheKey) {
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return cached.data;
    }

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    cache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
}

// Get popular videos
export async function getPopularVideos(maxResults = 24, pageToken = '') {
    const url = `${BASE_URL}/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=JP&maxResults=${maxResults}&pageToken=${pageToken}&key=${API_KEY}`;
    return fetchWithCache(url, `popular_${maxResults}_${pageToken}`);
}

// Get video details
export async function getVideoDetails(videoId) {
    const url = `${BASE_URL}/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`;
    return fetchWithCache(url, `video_${videoId}`);
}

// Get channel details
export async function getChannelDetails(channelId) {
    const url = `${BASE_URL}/channels?part=snippet,statistics&id=${channelId}&key=${API_KEY}`;
    return fetchWithCache(url, `channel_${channelId}`);
}

// Get related videos
export async function getRelatedVideos(videoId, maxResults = 15) {
    // Using search endpoint for related videos
    const url = `${BASE_URL}/search?part=snippet&type=video&relatedToVideoId=${videoId}&maxResults=${maxResults}&key=${API_KEY}`;
    try {
        return await fetchWithCache(url, `related_${videoId}`);
    } catch (error) {
        // Fallback to popular videos if related fails
        return getPopularVideos(maxResults);
    }
}

// Search videos
export async function searchVideos(query, maxResults = 24, pageToken = '') {
    const url = `${BASE_URL}/search?part=snippet&type=video&q=${encodeURIComponent(query)}&maxResults=${maxResults}&pageToken=${pageToken}&key=${API_KEY}`;
    return fetchWithCache(url, `search_${query}_${maxResults}_${pageToken}`);
}

// Get videos by category
export async function getVideosByCategory(categoryId, maxResults = 24) {
    const url = `${BASE_URL}/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=JP&videoCategoryId=${categoryId}&maxResults=${maxResults}&key=${API_KEY}`;
    return fetchWithCache(url, `category_${categoryId}_${maxResults}`);
}

// Check if API key is configured
export function isApiConfigured() {
    return API_KEY !== 'YOUR_API_KEY' && API_KEY.length > 0;
}

// Export API key for reference
export function getApiKeyStatus() {
    return isApiConfigured() ? 'configured' : 'not_configured';
}
