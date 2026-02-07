// Format view count
export function formatViewCount(count) {
    if (!count) return '0回視聴';

    const num = parseInt(count);
    if (num >= 100000000) {
        return `${(num / 100000000).toFixed(1).replace(/\.0$/, '')}億回視聴`;
    }
    if (num >= 10000) {
        return `${(num / 10000).toFixed(1).replace(/\.0$/, '')}万回視聴`;
    }
    if (num >= 1000) {
        return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}千回視聴`;
    }
    return `${num.toLocaleString()}回視聴`;
}

// Format subscriber count
export function formatSubscriberCount(count) {
    if (!count) return '0人';

    const num = parseInt(count);
    if (num >= 100000000) {
        return `チャンネル登録者数 ${(num / 100000000).toFixed(1).replace(/\.0$/, '')}億人`;
    }
    if (num >= 10000) {
        return `チャンネル登録者数 ${(num / 10000).toFixed(1).replace(/\.0$/, '')}万人`;
    }
    if (num >= 1000) {
        return `チャンネル登録者数 ${(num / 1000).toFixed(1).replace(/\.0$/, '')}千人`;
    }
    return `チャンネル登録者数 ${num.toLocaleString()}人`;
}

// Format like count
export function formatLikeCount(count) {
    if (!count) return '0';

    const num = parseInt(count);
    if (num >= 100000000) {
        return `${(num / 100000000).toFixed(1).replace(/\.0$/, '')}億`;
    }
    if (num >= 10000) {
        return `${(num / 10000).toFixed(1).replace(/\.0$/, '')}万`;
    }
    if (num >= 1000) {
        return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    }
    return num.toLocaleString();
}

// Format relative time
export function formatRelativeTime(dateString) {
    if (!dateString) return '';

    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (years > 0) return `${years}年前`;
    if (months > 0) return `${months}か月前`;
    if (weeks > 0) return `${weeks}週間前`;
    if (days > 0) return `${days}日前`;
    if (hours > 0) return `${hours}時間前`;
    if (minutes > 0) return `${minutes}分前`;
    return 'たった今';
}

// Format duration (ISO 8601 to readable)
export function formatDuration(isoDuration) {
    if (!isoDuration) return '';

    const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return '';

    const hours = parseInt(match[1]) || 0;
    const minutes = parseInt(match[2]) || 0;
    const seconds = parseInt(match[3]) || 0;

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Format date
export function formatDate(dateString) {
    if (!dateString) return '';

    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Escape HTML
export function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Truncate text
export function truncateText(text, maxLength) {
    if (!text || text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
}
