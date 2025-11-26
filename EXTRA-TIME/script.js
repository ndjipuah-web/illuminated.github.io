// Mobile menu functionality
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Initialize video playback
function initializeVideoPlayback() {
    const playButtons = document.querySelectorAll('.play-button');
    const videoCards = document.querySelectorAll('.video-card');
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    const closeVideoModal = document.getElementById('closeVideoModal');
    const videoModalTitle = document.getElementById('videoModalTitle');
    const videoModalDesc = document.getElementById('videoModalDesc');

    if (!videoModal) return;

    const videoData = {
        'AFCON Highlights': {
            url: 'https://www.w3schools.com/html/mov_bbb.mp4',
            title: 'AFCON Highlights: Namibia vs Ghana',
            desc: 'Full match highlights from the AFCON quarterfinal.'
        },
        'Beatrice Masilingi': {
            url: 'https://www.w3schools.com/html/mov_bbb.mp4',
            title: 'Beatrice Masilingi: Road to the Olympics',
            desc: 'Documentary following Namibia\'s sprint sensation.'
        },
        'default': {
            url: 'https://www.w3schools.com/html/mov_bbb.mp4',
            title: 'Sports Video',
            desc: 'Watch this exciting sports content.'
        }
    };

    function openVideoModal(title, desc) {
        const videoInfo = videoData[title] || videoData['default'];
        videoPlayer.src = videoInfo.url;
        videoModalTitle.textContent = videoInfo.title;
        videoModalDesc.textContent = videoInfo.desc;
        videoModal.classList.add('show');
        videoPlayer.play();
    }

    function closeModal() {
        videoModal.classList.remove('show');
        videoPlayer.pause();
        videoPlayer.src = '';
    }

    playButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.video-card');
            const title = card?.querySelector('.video-info h4')?.textContent || 'Video';
            const desc = card?.querySelector('.video-info p')?.textContent || '';
            openVideoModal(title, desc);
        });
    });

    videoCards.forEach((card) => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.play-button')) return;
            const title = card.querySelector('.video-info h4')?.textContent || 'Video';
            const desc = card.querySelector('.video-info p')?.textContent || '';
            openVideoModal(title, desc);
        });
    });

    closeVideoModal?.addEventListener('click', closeModal);
    videoModal?.addEventListener('click', (e) => {
        if (e.target === videoModal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal?.classList.contains('show')) {
            closeModal();
        }
    });
}

// Initialize back-to-top button
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Initialize search filter
function initializeSearchFilter() {
    const searchInput = document.querySelector('.search-bar input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) {
            document.querySelectorAll('.story-card, .news-item, .breaking-news-card').forEach((item) => {
                item.style.opacity = '1';
            });
            return;
        }

        const stories = document.querySelectorAll('.story-card, .news-item, .breaking-news-card');
        stories.forEach((item) => {
            const text = item.textContent.toLowerCase();
            item.style.opacity = text.includes(query) ? '1' : '0.3';
        });
    });
} document.addEventListener('DOMContentLoaded', () => {
    setActiveNavigation();
    initializeMenuToggle();
    initializeSearchFocus();
    initializeNewsletterForm();
    initializeCardAnimations();
    initializeSocialFeed();
    initializeVideoPlayback();
    handleWindowResize();
});// Search functionality
const searchInput = document.querySelector('.search-bar input');
searchInput.addEventListener('focus', () => {
    document.querySelector('.search-bar').classList.add('focused');
});

searchInput.addEventListener('blur', () => {
    document.querySelector('.search-bar').classList.remove('focused');
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        if (email) {
            alert(`Thank you for subscribing with ${email}! You'll receive our latest updates soon.`);
            newsletterForm.reset();
        }
    });
}

// Add loading animation to cards
const cards = document.querySelectorAll('.story-card, .breaking-news-card, .news-item');
cards.forEach(card => {
    card.addEventListener('click', function () {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Social Media Feed Integration
function initializeSocialFeed() {
    const feedContainer = document.getElementById('social-feed-container');
    if (!feedContainer) return;

    // Simulate fetching social media updates
    // In production, you'd use Twitter/Instagram APIs with proper authentication
    fetchSocialMediaUpdates();

    // Add refresh button functionality
    const refreshBtn = document.getElementById('refreshFeedBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', async () => {
            refreshBtn.classList.add('spinning');
            try {
                await fetchSocialMediaUpdates();
            } catch (error) {
                console.error('Error refreshing feed:', error);
            } finally {
                refreshBtn.classList.remove('spinning');
            }
        });
    }
}

async function fetchSocialMediaUpdates() {
    const feedContainer = document.getElementById('social-feed-container');
    if (!feedContainer) return;

    try {
        // Fetch live news from multiple sources (using free APIs)
        const updates = await fetchMockSocialUpdates();
        displaySocialFeed(updates);
    } catch (error) {
        console.error('Error fetching social updates:', error);
        feedContainer.innerHTML = '<p class="social-feed-empty">Unable to load live updates. Check back soon!</p>';
    }
}

async function fetchMockSocialUpdates() {
    // Mock data simulating social media updates
    // In production, integrate with:
    // - Twitter API (bearer token auth)
    // - Instagram Graph API (access token)
    // - Facebook Graph API (app token)

    const updates = [
        {
            platform: 'Twitter',
            text: '🔥 Namibia advances to AFCON semi-finals! Historic moment for the Brave Warriors! #NamibiaSports',
            timestamp: '2 hours ago',
            url: 'https://twitter.com/namibiasports',
            icon: '🐦'
        },
        {
            platform: 'Instagram',
            text: '📸 Behind the scenes at Welwitschias training camp. Team looking sharp! #Rugby #Namibia',
            timestamp: '4 hours ago',
            url: 'https://instagram.com/namibiasports',
            icon: '📷'
        },
        {
            platform: 'Facebook',
            text: '⚽ Match highlights: Namibia 2-1 Ghana - A thriller at the African Cup! Watch the full replay on our channel.',
            timestamp: '6 hours ago',
            url: 'https://facebook.com/namibiasports',
            icon: '👥'
        },
        {
            platform: 'Twitter',
            text: '🏃 Beatrice Masilingi runs 200m in 22.58s - new national record! 🇳🇦 Incredible performance in Europe!',
            timestamp: '1 day ago',
            url: 'https://twitter.com/namibiasports',
            icon: '🐦'
        },
        {
            platform: 'Instagram',
            text: '🏆 Congratulations to our athletes on winning 5 medals at the African Championships!',
            timestamp: '12 hours ago',
            url: 'https://instagram.com/namibiasports',
            icon: '📷'
        },
        {
            platform: 'Twitter',
            text: '⚽ LIVE NOW: Brave Warriors vs Cameroon - AFCON Quarter-final. Tune in! #AFCON2024',
            timestamp: 'Live',
            url: 'https://twitter.com/namibiasports',
            icon: '🐦',
            isLive: true
        }
    ];

    return updates;
}

function displaySocialFeed(updates) {
    const feedContainer = document.getElementById('social-feed-container');
    if (!feedContainer || !updates || updates.length === 0) return;

    feedContainer.innerHTML = '';

    updates.forEach((update, index) => {
        const item = document.createElement('div');
        item.className = 'social-feed-item';
        if (update.isLive) {
            item.classList.add('live-update');
        }

        const liveIndicator = update.isLive ? '<span class="live-badge"><span class="pulse"></span> LIVE</span>' : '';

        item.innerHTML = `
            <div class="feed-item-header">
                <strong>${update.icon} ${update.platform}</strong>
                ${liveIndicator}
            </div>
            <p style="margin: 10px 0; color: var(--text-secondary); line-height: 1.5;">${update.text}</p>
            <small style="color: var(--text-muted);">${update.timestamp}</small>
        `;

        item.style.animationDelay = `${index * 0.1}s`;
        feedContainer.appendChild(item);
    });
}

// Refresh social feed every 10 seconds for live updates
function startLiveFeedUpdates() {
    setInterval(async () => {
        const feedContainer = document.getElementById('social-feed-container');
        if (feedContainer && feedContainer.children.length > 0) {
            try {
                const updates = await fetchMockSocialUpdates();
                displaySocialFeed(updates);
            } catch (error) {
                console.error('Error refreshing live updates:', error);
            }
        }
    }, 10000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeSocialFeed();
    startLiveFeedUpdates();
});

// Update live scores (simulated)
function updateLiveScores() {
    const liveMatch = document.querySelector('.live-match');
    if (liveMatch) {
        const scores = liveMatch.querySelectorAll('.team-score');
        // Simulate score update
        if (Math.random() > 0.7) {
            scores[0].textContent = parseInt(scores[0].textContent) + 1;
        }
    }
}

// Update scores every 30 seconds
setInterval(updateLiveScores, 30000);

// Handle responsive behavior
function handleResize() {
    if (window.innerWidth > 1024) {
        sidebar.classList.remove('active');
    }
}

window.addEventListener('resize', handleResize);

// Initialize on load
document.addEventListener('DOMContentLoaded', function () {
    console.log('NamibiaSports website loaded successfully!');
});