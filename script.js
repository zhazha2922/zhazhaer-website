const wechatArticles = [
    {
        id: 1,
        title: '宝藏乐队之新裤子乐队',
        excerpt: '中国最具现场活力及创造性偶像摇滚乐队，带你走进新裤子的音乐世界。',
        date: '2024-04-26',
        reads: '1.2万',
        url: 'https://mp.weixin.qq.com/s/3385beA_efDwAyLy_VdtfQ',
        icon: '🎵'
    },
    {
        id: 2,
        title: '要知道，这个世界上曾经有一个最帅的人来过，他就是张国荣',
        excerpt: '缅怀张国荣，回顾他的经典电影和歌曲，致敬永远的哥哥。',
        date: '2024-04-01',
        reads: '2.1万',
        url: 'https://mp.weixin.qq.com/s/83_e8Rm-Pm9om9Fqymfhjg',
        icon: '🎬'
    },
    {
        id: 3,
        title: '王家卫式都市童话 - 《重庆森林》',
        excerpt: '解读王家卫经典电影《重庆森林》，感受都市爱情的时间性与空间性。',
        date: '2024-03-15',
        reads: '1.8万',
        url: 'https://mp.weixin.qq.com/s/3vmUvJPOIIQSrBzoG0rWwg',
        icon: '🎥'
    },
    {
        id: 4,
        title: '你在，这里是天堂，你不在，这里是海洋',
        excerpt: '一段关于爱情与思念的深情独白，探讨爱情的真谛。',
        date: '2024-06-15',
        reads: '1.5万',
        url: 'https://mp.weixin.qq.com/s/BtcZZP7uRKoUV7GRBs8oVA',
        icon: '💌'
    },
    {
        id: 5,
        title: '可遇之哀，可求之伤',
        excerpt: '人生中的相遇与离别，都是命运赐予的礼物。',
        date: '2024-06-14',
        reads: '1.3万',
        url: 'https://mp.weixin.qq.com/s/KfMbjnT8r7rQnOZ7FY-6Qg',
        icon: '💔'
    },
    {
        id: 6,
        title: '凤凰已去，百鸟何从',
        excerpt: '时代变迁中，我们如何寻找自己的方向。',
        date: '2024-06-13',
        reads: '1.8万',
        url: 'https://mp.weixin.qq.com/s/_ag24gn-j9JHBU2Qv9KIMA',
        icon: '🌟'
    },
    {
        id: 7,
        title: '如果额头终将刻上皱纹，不要让他刻在你的心上！',
        excerpt: '保持年轻心态，活出精彩人生。',
        date: '2024-06-12',
        reads: '2.1万',
        url: 'https://mp.weixin.qq.com/s/zmRsC7rgzKQoQo2QTcBC9A',
        icon: '✨'
    },
    {
        id: 8,
        title: '时代的缩影',
        excerpt: '记录时代变迁，感受岁月流转。',
        date: '2024-06-11',
        reads: '1.6万',
        url: 'https://mp.weixin.qq.com/s/f3BXspd-43DxNf8tsZM3Ug',
        icon: '🎨'
    },
    {
        id: 9,
        title: '终有月明时',
        excerpt: '黑暗过后，总有光明等待着我们。',
        date: '2024-06-10',
        reads: '1.4万',
        url: 'https://mp.weixin.qq.com/s/6ywSYvzQGJ3iSxCfo9IKTw',
        icon: '🌙'
    },
    {
        id: 10,
        title: '因为信赖，所以等待',
        excerpt: '信任是人际关系中最珍贵的财富。',
        date: '2024-06-09',
        reads: '1.9万',
        url: 'https://mp.weixin.qq.com/s/x6b7jsZcPsIfb0sRLd7hXw',
        icon: '🤝'
    },
    {
        id: 11,
        title: '论《朗读者》的成功',
        excerpt: '分析文化类节目如何打动人心。',
        date: '2024-06-08',
        reads: '2.3万',
        url: 'http://mp.weixin.qq.com/s?__biz=MzU4NTUxMjg0Mw==&mid=2247483827&idx=1&sn=d1fe6a3bee92d578c43eb154cac2b4e8&chksm=fd882357caffaa4144ecbd51b16d3142cb00f8c4bd0a9b6e45efdba0095807d395bbceaba5d1&scene=126&sessionid=1777992424&subscene=undefined&clicktime=1777992783&enterid=1777992783#rd',
        icon: '📚'
    },
    {
        id: 12,
        title: '我不是药神，我只是让人们活下去',
        excerpt: '电影《我不是药神》带给我们的思考。',
        date: '2024-06-07',
        reads: '1.7万',
        url: 'https://mp.weixin.qq.com/s/aLXz6SWJKYWUWmBgoM05Wg',
        icon: '🎬'
    },
    {
        id: 13,
        title: '中国式巨婴',
        excerpt: '探讨现代社会中的一种现象。',
        date: '2024-06-06',
        reads: '1.5万',
        url: 'https://mp.weixin.qq.com/s/5_NPyjT2jsW7Nt_bBmV0Sw',
        icon: '👶'
    },
    {
        id: 14,
        title: '好剧推荐《致命女人》',
        excerpt: '一部关于女性觉醒的精彩剧集。',
        date: '2024-06-05',
        reads: '1.2万',
        url: 'https://mp.weixin.qq.com/s/C6pJ5z5-H3w6iPF9waHsYQ',
        icon: '📺'
    },
    {
        id: 15,
        title: '在这不完美的世界里，我们更应该努力',
        excerpt: '接纳不完美，努力追求更好的自己。',
        date: '2024-06-04',
        reads: '1.6万',
        url: 'https://mp.weixin.qq.com/s/bsJOD9Fi58QvVpbS4v1L-Q',
        icon: '💪'
    }
];

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

document.addEventListener('DOMContentLoaded', function() {
    const videoGrid = document.getElementById('videoGrid');
    const friendsGrid = document.getElementById('friendsGrid');
    const wechatArticlesGrid = document.getElementById('wechatArticlesGrid');
    const videoModal = document.getElementById('videoModal');
    const modalVideoContainer = document.getElementById('modalVideoContainer');
    const modalTitle = document.getElementById('modalTitle');
    const modalViews = document.getElementById('modalViews');
    const modalLikes = document.getElementById('modalLikes');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    function renderVideos() {
        const isCollectionPage = window.location.pathname.includes('videos-collection');
        const displayVideos = isCollectionPage ? videosData : videosData.slice(0, 3);
        videoGrid.innerHTML = displayVideos.map(video => `
            <div class="video-card" data-id="${video.id}">
                <div class="video-thumbnail">
                    ${video.coverImage ? `<img src="${video.coverImage}" alt="${video.title}" class="video-cover">` : '<div class="placeholder-thumb">▶</div>'}
                    <span class="video-platform-badge ${video.platform.toLowerCase()}">${video.platform}</span>
                    <span class="video-duration">${video.duration}</span>
                    <div class="play-button">▶</div>
                </div>
                <div class="video-info">
                    <h3 class="video-title">${video.title}</h3>
                    <div class="video-stats">
                        <span class="video-stat">▶ ${video.views}</span>
                        <span class="video-stat">♥ ${video.likes}</span>
                    </div>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.video-card').forEach(card => {
            card.addEventListener('click', () => {
                const videoId = parseInt(card.dataset.id);
                const video = videosData.find(v => v.id === videoId);
                if (video && video.type === 'bilibili') {
                    window.open(`https://www.bilibili.com/video/${video.videoId}/`, '_blank');
                } else {
                    openModal(videoId);
                }
            });
        });
    }

    function renderFriends() {
        if (friendsGrid) {
            friendsGrid.innerHTML = friendsData.map(friend => `
                <div class="friend-card">
                    <a href="${friend.url}" target="_blank">${friend.name}</a>
                </div>
            `).join('');
        }
    }

    function renderWechatArticles() {
        if (!wechatArticlesGrid) return;
        
        const shuffledArticles = shuffleArray(wechatArticles);
        const randomArticles = shuffledArticles.slice(0, 3);
        
        wechatArticlesGrid.innerHTML = randomArticles.map(article => `
            <article class="article-card">
                <div class="article-thumbnail">
                    <div class="placeholder-thumb">${article.icon}</div>
                </div>
                <div class="article-info">
                    <h3 class="article-title">
                        <a href="${article.url}" target="_blank" class="wechat-link">${article.title}</a>
                    </h3>
                    <p class="article-excerpt">${article.excerpt}</p>
                    <div class="article-meta">
                        <span class="article-date">${article.date}</span>
                        <span class="article-reads">阅读 ${article.reads}</span>
                    </div>
                    <div class="wechat-tip">
                        <span class="wechat-icon">💬</span>
                        <span>点击标题在微信中打开</span>
                    </div>
                </div>
            </article>
        `).join('');
    }

    function openModal(videoId) {
        const video = videosData.find(v => v.id === videoId);
        if (!video) return;

        modalTitle.textContent = video.title;
        modalViews.textContent = video.views;
        modalLikes.textContent = video.likes;

        if (video.type === 'bilibili') {
            modalVideoContainer.innerHTML = `
                <iframe 
                    src="https://player.bilibili.com/player.html?bvid=${video.videoId}&page=1" 
                    allowfullscreen>
                </iframe>
            `;
        } else if (video.type === 'local') {
            modalVideoContainer.innerHTML = `
                <video controls autoplay>
                    <source src="${video.videoUrl}" type="video/mp4">
                </video>
            `;
        }

        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        videoModal.classList.remove('active');
        document.body.style.overflow = '';
        modalVideoContainer.innerHTML = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    renderVideos();
    renderFriends();
    renderWechatArticles();
});