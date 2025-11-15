// TAJ ZENITH App - Main JavaScript
// Version 1.0.0 - Smart Tourism & Civic Engagement for Agra

document.addEventListener('DOMContentLoaded', () => {
    // Feather icons replacement everywhere
    initializeApp();
    
    // Initialize Feather icons
    if (window.feather) {
        feather.replace();
        
        // Re-replace icons after dynamic content loads
        const observer = new MutationObserver(() => {
            feather.replace();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }
});

// ==================== DATA STRUCTURE ====================
const appData = {
    user: {
        name: "Ajay Pratap",
        email: "ajay@example.com",
        coinBalance: 1250,
        coinsEarnedMonth: 450,
        reportsSubmitted: 12,
        verifiedReports: 8,
        campaignsJoined: 5,
        badgesEarned: 7,
        memberSince: "October 2025"
    },
    monuments: [
        {
            id: 1,
            name: "Taj Mahal",
            distance: 1.2,
            rating: 4.9,
            reviews: 2847,
            hours: "6:00 AM - 6:00 PM",
            description: "The Taj Mahal is an ivory-white marble mausoleum on the bank of the Yamuna river. It is widely recognized as one of the most beautiful buildings in the world.",
            history: "Built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal. Construction took 22 years and was completed in 1653.",
            entryFee: "₹250 (Indian) / $15 (Foreign)",
            bestTime: "Early morning (6-8 AM) or sunset (5-6 PM)",
            crowdLevel: "Very High during 9 AM - 5 PM",
            photographyAllowed: true,
            image_url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=90"
        },
        {
            id: 2,
            name: "Agra Fort",
            distance: 2.5,
            rating: 4.7,
            reviews: 1924,
            hours: "6:00 AM - 6:00 PM",
            description: "Agra Fort is a UNESCO World Heritage Site that served as the main residence of the emperors of the Mughal Empire.",
            history: "Built by Emperor Akbar in 1565, this massive red sandstone fort spans over 94 acres.",
            entryFee: "₹250 (Indian) / $15 (Foreign)",
            bestTime: "Early morning or late afternoon",
            crowdLevel: "High during peak hours",
            photographyAllowed: true,
            image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=90"
        },
        {
            id: 3,
            name: "Fatehpur Sikri",
            distance: 37.5,
            rating: 4.5,
            reviews: 1456,
            hours: "6:00 AM - 6:00 PM",
            description: "Fatehpur Sikri is a historic city founded in the 16th century by Mughal Emperor Akbar. It is known for its stunning architecture.",
            history: "Served as the capital of the Mughal Empire from 1571 to 1585.",
            entryFee: "₹210 (Indian) / $12 (Foreign)",
            bestTime: "Morning, away from afternoon heat",
            crowdLevel: "Moderate",
            photographyAllowed: true,
            image_url: "https://images.unsplash.com/photo-1505753371935-745200d1a27d?w=800&q=90"
        },
        {
            id: 4,
            name: "Itmad-ud-Daulah",
            distance: 5.2,
            rating: 4.4,
            reviews: 987,
            hours: "6:00 AM - 6:00 PM",
            description: "A beautiful white marble mausoleum built by Mughal Emperor Jahangir's wife Nur Jahan for her father.",
            history: "Often called Baby Taj, it was built between 1622-1628.",
            entryFee: "₹110 (Indian) / $7 (Foreign)",
            bestTime: "Morning for best light",
            crowdLevel: "Low to Moderate",
            photographyAllowed: true,
            image_url: "https://images.unsplash.com/photo-1512507524410-8a7fb5fd6570?w=800&q=90"
        },
        {
            id: 5,
            name: "Mehtab Bagh",
            distance: 8.3,
            rating: 4.3,
            reviews: 654,
            hours: "6:00 AM - 6:00 PM",
            description: "A garden on the opposite bank of the Yamuna, offering stunning views of the Taj Mahal, especially at sunset.",
            history: "Originally built by Emperor Babur, reconstructed in the 1990s.",
            entryFee: "₹110 (Indian) / $7 (Foreign)",
            bestTime: "Sunset for the best experience",
            crowdLevel: "Moderate",
            photographyAllowed: true,
            image_url: "https://images.unsplash.com/photo-1489825912027-1535541b2f51?w=800&q=90"
        }
    ],
    reports: [
        {
            id: 1,
            category: "Litter",
            location: "Near Taj Mahal East Gate",
            description: "Large pile of plastic waste near the entrance",
            timestamp: "2 hours ago",
            status: "Pending",
            upvotes: 124,
            downvotes: 8,
            commentsCount: 12,
            thumbnail: "https://images.unsplash.com/photo-1533996122351-c88e3c9ce628?w=200&q=80"
        },
        {
            id: 2,
            category: "Vandalism",
            location: "Agra Fort Wall",
            description: "Graffiti on historic wall",
            timestamp: "5 hours ago",
            status: "Verified",
            upvotes: 89,
            downvotes: 3,
            commentsCount: 7,
            thumbnail: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=200&q=80"
        },
        {
            id: 3,
            category: "Infrastructure",
            location: "Sadar Bazaar Road",
            description: "Large pothole creating traffic hazard",
            timestamp: "1 day ago",
            status: "Verified",
            upvotes: 156,
            downvotes: 2,
            commentsCount: 19,
            thumbnail: "https://images.unsplash.com/photo-1581092163562-40ff08a5d5ca?w=200&q=80"
        },
        {
            id: 4,
            category: "Water Pollution",
            location: "Yamuna River Bank",
            description: "Plastic waste in river near monument",
            timestamp: "1 day ago",
            status: "Pending",
            upvotes: 67,
            downvotes: 5,
            commentsCount: 8,
            thumbnail: "https://images.unsplash.com/photo-1533996122351-c88e3c9ce628?w=200&q=80"
        }
    ],
    campaigns: [
        {
            id: 1,
            name: "Clean Taj Mahal Campaign",
            description: "Help keep Taj Mahal premises clean and beautiful",
            participants: 48,
            coinsReward: 100,
            endDate: "5 days",
            status: "Active",
            joined: false
        },
        {
            id: 2,
            name: "Heritage Photography Contest",
            description: "Capture the beauty of Agra's monuments",
            participants: 120,
            prizePool: 5000,
            endDate: "12 days",
            status: "Active",
            joined: false
        },
        {
            id: 3,
            name: "Zero Waste Agra",
            description: "Report waste issues, earn rewards",
            participants: 32,
            coinsReward: 50,
            endDate: "8 days",
            status: "Active",
            joined: true
        },
        {
            id: 4,
            name: "Water Conservation Drive",
            description: "Report water pollution or waste",
            participants: 67,
            coinsReward: 75,
            endDate: "3 days",
            status: "Active",
            joined: true
        }
    ],
    rewards: [
        {
            id: 1,
            name: "Restaurant Voucher",
            cost: 500,
            description: "₹500 voucher valid at 50+ restaurants in Agra",
            category: "Food",
            image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&q=80"
        },
        {
            id: 2,
            name: "Hotel Discount",
            cost: 1500,
            description: "20% off hotel stays at partner establishments",
            category: "Travel",
            image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80"
        },
        {
            id: 3,
            name: "Museum Pass",
            cost: 300,
            description: "Entry to 3 major museums of your choice",
            category: "Experience",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&q=80"
        },
        {
            id: 4,
            name: "Tour Guide Service",
            cost: 2000,
            description: "2-hour guided tour of monuments by expert guide",
            category: "Experience",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80"
        },
        {
            id: 5,
            name: "Local Artisan Gift",
            cost: 250,
            description: "Curated handicraft gift from local artisans",
            category: "Shopping",
            image: "https://images.unsplash.com/photo-1567521464027-f127ff144327?w=400&q=80"
        },
        {
            id: 6,
            name: "Festival Ticket",
            cost: 800,
            description: "Pass to upcoming Agra cultural festival",
            category: "Events",
            image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&q=80"
        }
    ],
    chatHistory: [
        {
            sender: "user",
            message: "Tell me about the Taj Mahal",
            timestamp: "10 minutes ago"
        },
        {
            sender: "bot",
            message: "The Taj Mahal is a symbol of love, built by Mughal Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal. It's one of the Seven Wonders of the World!",
            timestamp: "9 minutes ago"
        },
        {
            sender: "user",
            message: "Best time to visit?",
            timestamp: "8 minutes ago"
        },
        {
            sender: "bot",
            message: "Early morning (6-8 AM) is ideal to avoid crowds! The heatmap shows green zones then. Plus, the morning light is beautiful for photos!",
            timestamp: "7 minutes ago"
        },
        {
            sender: "user",
            message: "Any good restaurants nearby?",
            timestamp: "5 minutes ago"
        },
        {
            sender: "bot",
            message: "Found 12 restaurants within 2km! The Mughal Kitchen (4.8 stars) is highly recommended for authentic Mughlai cuisine. Want recommendations by cuisine type?",
            timestamp: "4 minutes ago"
        }
    ],
    transactions: [
        { action: "Report verified", coins: 50, description: "Litter report near Taj Mahal verified", timestamp: "2 hours ago" },
        { action: "Voucher redeemed", coins: -500, description: "Restaurant voucher redeemed", timestamp: "1 day ago" },
        { action: "Campaign joined", coins: 100, description: "Joined Clean Taj Mahal Campaign", timestamp: "3 days ago" },
        { action: "Daily login", coins: 10, description: "Daily login bonus", timestamp: "5 days ago" },
        { action: "Report verified", coins: 75, description: "Infrastructure report verified", timestamp: "1 week ago" }
    ],
    badges: [
        { name: "Clean Champion", description: "Submitted 10 verified reports", icon: "award" },
        { name: "Heritage Guardian", description: "Visited all 5 major monuments", icon: "shield" },
        { name: "Community Hero", description: "Participated in 5 campaigns", icon: "users" },
        { name: "Green Warrior", description: "Reported 50 environmental issues", icon: "leaf" },
        { name: "Early Bird", description: "Member since launch month", icon: "sunrise" },
        { name: "Tourist Explorer", description: "Visited Agra from another state", icon: "compass" },
        { name: "Social Butterfly", description: "Received 100+ upvotes on reports", icon: "heart" }
    ],
    quickSuggestions: [
        "Monument History",
        "Best Time to Visit",
        "Food Recommendations",
        "Travel Tips",
        "Local Culture",
        "Safety Tips"
    ]
};

// ==================== STATE MANAGEMENT ====================
let currentScreen = 'home';
let selectedMonument = null;
let selectedReport = null;
let selectedCampaign = null;
let reportFormData = {};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    renderScreen('home');
    setupNavigation();
    updateCoinDisplay();
}

// ==================== NAVIGATION ====================
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const screen = item.dataset.screen;
            setActiveNav(screen);
            renderScreen(screen);
        });
    });
}

function setActiveNav(screen) {
    currentScreen = screen;
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        if (item.dataset.screen === screen) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function updateCoinDisplay() {
    const coinElement = document.getElementById('headerCoins');
    coinElement.textContent = appData.user.coinBalance.toLocaleString();
    
    // Add pulse animation on update
    coinElement.parentElement.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        coinElement.parentElement.style.animation = '';
    }, 500);
}

// ==================== SCREEN RENDERING ====================
function renderScreen(screenName) {
    const mainContent = document.getElementById('mainContent');
    
    // Add fade out effect
    mainContent.style.opacity = '0';
    mainContent.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        switch(screenName) {
            case 'home':
                mainContent.innerHTML = renderHomeScreen();
                attachHomeEventListeners();
                break;
            case 'map':
                mainContent.innerHTML = renderMapScreen();
                attachMapEventListeners();
                break;
            case 'chat':
                mainContent.innerHTML = renderChatScreen();
                attachChatEventListeners();
                break;
            case 'reports':
                mainContent.innerHTML = renderReportsScreen();
                attachReportsEventListeners();
                break;
            case 'profile':
                mainContent.innerHTML = renderProfileScreen();
                attachProfileEventListeners();
                break;
        }
        
        // Add fade in effect
        setTimeout(() => {
            mainContent.style.transition = 'all 0.3s ease';
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
            
            // Re-initialize Feather icons for new content
            if (window.feather) {
                feather.replace();
            }
        }, 10);
    }, 150);
}

// ==================== HOME SCREEN ====================
function renderHomeScreen() {
    return `
        <div class="screen active" id="homeScreen">
            <div class="welcome-banner">
                <h2>Welcome back, ${appData.user.name}!</h2>
                <p>Explore Agra's heritage and make a difference today</p>
            </div>
            <div class="grid-4" style="margin-bottom: 2rem;">
                <div class="stat-card">
                    <i data-feather="award" class="stat-icon"></i>
                    <span class="stat-value">${appData.user.coinBalance.toLocaleString()}</span>
                    <span class="stat-label">Taj Coins</span>
                </div>
                <div class="stat-card">
                    <i data-feather="file-text" class="stat-icon"></i>
                    <span class="stat-value">${appData.user.reportsSubmitted}</span>
                    <span class="stat-label">Reports Submitted</span>
                </div>
                <div class="stat-card">
                    <i data-feather="users" class="stat-icon"></i>
                    <span class="stat-value">${appData.user.campaignsJoined}</span>
                    <span class="stat-label">Campaigns Joined</span>
                </div>
                <div class="stat-card">
                    <i data-feather="map" class="stat-icon"></i>
                    <span class="stat-value">5</span>
                    <span class="stat-label">Monuments Visited</span>
                </div>
            </div>
            <div class="section-header">
                <h3 class="section-title">Featured Monuments</h3>
                <button class="btn btn-small btn-secondary" onclick="renderScreen('map')">View All</button>
            </div>
            <div class="monuments-carousel">
                ${appData.monuments.map(monument => `
                    <div class="monument-card" data-id="${monument.id}">
                        <div class="monument-image">
                            <img src="${monument.image_url}" alt="${monument.name}" loading="lazy">
                            <span style="position: absolute; left:0; right:0; bottom:0; padding: 12px 16px; background:linear-gradient(to top, rgba(46,26,71,0.85), transparent); color:#fff; font-size:1.05rem; font-weight:700; letter-spacing:-0.01em;">${monument.name}</span>
                        </div>
                        <div class="monument-info">
                            <div class="monument-meta">
                                <span><i data-feather="map-pin" style="width:14px;height:14px;"></i> ${monument.distance} km</span>
                                <span class="monument-rating"><i data-feather="star" style="fill:#2E1A47;"></i> ${monument.rating}</span>
                            </div>
                            <div class="monument-hours">Open till 6 PM</div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="section-header" style="margin-top: 2rem;">
                <h3 class="section-title">Active Campaigns</h3>
            </div>
            ${appData.campaigns.slice(0, 2).map(campaign => `
                <div class="campaign-card" data-id="${campaign.id}">
                    <div class="campaign-header">
                        <div>
                            <div class="campaign-title">${campaign.name}</div>
                            <p style="color: var(--text-medium); margin-bottom: 0.5rem;">${campaign.description}</p>
                        </div>
                        <span class="campaign-badge ${campaign.joined ? 'badge-joined' : 'badge-active'}">
                            ${campaign.joined ? '<i data-feather="check-circle" style="width:14px;height:14px;margin-right:4px;"></i> Joined' : '<i data-feather="zap" style="width:14px;height:14px;margin-right:4px;"></i> Active'}
                        </span>
                    </div>
                    <div class="campaign-meta">
                        <span><i data-feather="users" style="width:14px;height:14px;"></i> ${campaign.participants} participants</span>
                        <span><i data-feather="award" style="width:14px;height:14px;"></i> +${campaign.coinsReward || campaign.prizePool} coins</span>
                        <span><i data-feather="clock" style="width:14px;height:14px;"></i> Ends in ${campaign.endDate}</span>
                    </div>
                    <button class="btn btn-primary btn-small ${campaign.joined ? 'btn-secondary' : ''}" onclick="${campaign.joined ? 'alert(\"Already joined!\")' : `joinCampaign(${campaign.id})`}">
                        ${campaign.joined ? 'View Campaign' : 'Join Campaign'}
                    </button>
                </div>
            `).join('')}

            <div class="section-header" style="margin-top: 2rem;">
                <h3 class="section-title">Recent Reports</h3>
                <button class="btn btn-small btn-secondary" onclick="renderScreen('reports')">View All</button>
            </div>
            ${appData.reports.slice(0, 3).map(report => renderReportCard(report)).join('')}

            <button class="btn btn-primary btn-full" style="margin-top: 2rem;" onclick="openReportForm()">
                <i data-feather="file-plus"></i> Report an Issue
            </button>
        </div>
    `;
}

function attachHomeEventListeners() {
    document.querySelectorAll('.monument-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            showMonumentDetail(id);
        });
    });
}

// ==================== MAP SCREEN ====================
function renderMapScreen() {
    return `
        <div class="screen active" id="mapScreen">
            <h2 class="section-title">Explore Monuments &amp; Locations</h2>
            
            <div class="map-container">
                <input type="text" class="map-search" placeholder="Search monuments, vendors, reports...">
                <div class="map-canvas">
                    <i data-feather="map" style="width:80px;height:80px;stroke:var(--primary-violet);opacity:0.3;"></i>
                </div>
                <div class="map-controls">
                    <button class="map-btn"><i data-feather="plus"></i></button>
                    <button class="map-btn"><i data-feather="minus"></i></button>
                    <button class="map-btn"><i data-feather="navigation"></i></button>
                </div>
                <div class="map-filters">
                    <button class="filter-btn active">Monuments</button>
                    <button class="filter-btn">Restaurants</button>
                    <button class="filter-btn">Hotels</button>
                    <button class="filter-btn">Reports</button>
                    <button class="filter-btn">Heatmap</button>
                </div>
            </div>

            <div class="section-header" style="margin-top: 2rem;">
                <h3 class="section-title">All Monuments</h3>
            </div>
            <div class="grid-3">
                ${appData.monuments.map(monument => `
                    <div class="card-white" data-id="${monument.id}" style="cursor: pointer;">
                        <div style="height: 150px; border-radius: 10px; margin-bottom: 1rem; overflow: hidden;">
                            <img src="${monument.image_url}" alt="${monument.name}" style="width:100%;height:100%;object-fit:cover;" loading="lazy">
                        </div>
                        <div class="monument-name">${monument.name}</div>
                        <div class="monument-meta">
                            <span><i data-feather="map-pin" style="width:14px;height:14px;"></i> ${monument.distance} km</span>
                            <span class="monument-rating"><i data-feather="star" style="width:14px;height:14px;fill:#D97706;stroke:none;"></i> ${monument.rating}</span>
                        </div>
                        <div style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-medium);">
                            ${monument.reviews} reviews
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function attachMapEventListeners() {
    document.querySelectorAll('[data-id]').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            showMonumentDetail(id);
        });
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            showToast(`Filter: ${btn.textContent}`);
        });
    });
}

// ==================== CHAT SCREEN ====================
function renderChatScreen() {
    return `
        <div class="screen active" id="chatScreen">
            <h2 class="section-title" style="display:flex;align-items:center;gap:0.75rem;">
                <i data-feather="message-circle" style="width:28px;height:28px;stroke:var(--primary-violet);"></i>
                Taj Guide - AI Assistant
            </h2>
            
            <div class="chat-container">
                <div class="chat-messages" id="chatMessages">
                    ${appData.chatHistory.map(msg => renderChatMessage(msg)).join('')}
                </div>
                
                <div class="chat-suggestions">
                    ${appData.quickSuggestions.map(suggestion => `
                        <div class="suggestion-chip" data-suggestion="${suggestion}">${suggestion}</div>
                    `).join('')}
                </div>
                
                <div class="chat-input-container">
                    <input type="text" class="chat-input" id="chatInput" placeholder="Ask anything...">
                    <button class="send-btn" id="sendBtn"><i data-feather="send" style="width:20px;height:20px;"></i></button>
                </div>
            </div>
        </div>
    `;
}

function renderChatMessage(msg) {
    return `
        <div class="chat-message ${msg.sender}">
            <div class="message-avatar avatar-${msg.sender}">
                <i data-feather="${msg.sender === 'user' ? 'user' : 'cpu'}" style="width:20px;height:20px;stroke:${msg.sender === 'user' ? 'var(--white)' : 'var(--primary-violet)'};"></i>
            </div>
            <div class="message-bubble bubble-${msg.sender}">
                ${msg.message}
            </div>
        </div>
    `;
}

function attachChatEventListeners() {
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const messagesContainer = document.getElementById('chatMessages');

    function sendMessage() {
        const message = input.value.trim();
        if (message) {
            // Add user message
            appData.chatHistory.push({
                sender: 'user',
                message: message,
                timestamp: 'Just now'
            });
            
            // Simulate bot response
            setTimeout(() => {
                const responses = [
                    "That's a great question! Let me help you with that.",
                    "Based on the current data, I'd recommend visiting early morning for the best experience!",
                    "I found several options for you! Would you like more details?",
                    "The Taj Mahal is absolutely stunning! Here's what you should know...",
                    "Great choice! The crowd levels are moderate right now. Perfect time to visit!"
                ];
                const botResponse = responses[Math.floor(Math.random() * responses.length)];
                
                appData.chatHistory.push({
                    sender: 'bot',
                    message: botResponse,
                    timestamp: 'Just now'
                });
                
                messagesContainer.innerHTML = appData.chatHistory.map(msg => renderChatMessage(msg)).join('');
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, 1000);
            
            input.value = '';
            messagesContainer.innerHTML = appData.chatHistory.map(msg => renderChatMessage(msg)).join('');
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    // Replace feather icons in chat
    if (window.feather) {
        feather.replace();
    }

    document.querySelectorAll('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            input.value = chip.dataset.suggestion;
            sendMessage();
        });
    });

    // Scroll to bottom
    setTimeout(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 100);
}

// ==================== REPORTS SCREEN ====================
function renderReportsScreen() {
    return `
        <div class="screen active" id="reportsScreen">
            <div class="tabs">
                <button class="tab active" data-tab="feed">Reports Feed</button>
                <button class="tab" data-tab="submit">Submit Report</button>
            </div>

            <div class="tab-content active" data-content="feed">
                <div class="section-header">
                    <h3 class="section-title">Community Reports</h3>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-small btn-secondary">All</button>
                        <button class="btn btn-small btn-secondary">Verified</button>
                        <button class="btn btn-small btn-secondary">Nearby</button>
                    </div>
                </div>
                ${appData.reports.map(report => renderReportCard(report)).join('')}
            </div>

            <div class="tab-content" data-content="submit">
                <h3 class="section-title">Report an Issue</h3>
                ${renderReportForm()}
            </div>
        </div>
    `;
}

function renderReportCard(report) {
    const categoryClass = report.category.toLowerCase().replace(/ /g, '-');
    return `
        <div class="report-card" data-id="${report.id}">
            <div class="report-thumbnail" style="${report.thumbnail ? `background-image: url('${report.thumbnail}'); background-size: cover; background-position: center;` : ''}">
                ${!report.thumbnail ? `<i data-feather="alert-triangle" style="width:32px;height:32px;stroke:var(--primary-violet);"></i>` : ''}
            </div>
            <div class="report-info">
                <span class="report-category category-${categoryClass}">${report.category}</span>
                <div class="report-description">${report.description}</div>
                <div class="report-meta">
                    <span><i data-feather="map-pin" style="width:14px;height:14px;"></i> ${report.location}</span>
                    <span><i data-feather="clock" style="width:14px;height:14px;"></i> ${report.timestamp}</span>
                    <span class="status-badge status-${report.status.toLowerCase()}"><i data-feather="${getStatusIcon(report.status)}" style="width:12px;height:12px;"></i> ${report.status}</span>
                </div>
                <div class="report-votes">
                    <button class="vote-btn" data-type="up" data-id="${report.id}"><i data-feather="thumbs-up" style="width:16px;height:16px;"></i> ${report.upvotes}</button>
                    <button class="vote-btn" data-type="down" data-id="${report.id}"><i data-feather="thumbs-down" style="width:16px;height:16px;"></i> ${report.downvotes}</button>
                    <span><i data-feather="message-circle" style="width:16px;height:16px;"></i> ${report.commentsCount}</span>
                </div>
            </div>
        </div>
    `;
}

function renderReportForm() {
    return `
        <div class="card-white">
            <div class="form-group">
                <label class="form-label">Category *</label>
                <div class="category-pills">
                    <div class="category-pill" data-category="Litter"><i data-feather="trash-2" style="width:16px;height:16px;margin-right:6px;"></i> Litter</div>
                    <div class="category-pill" data-category="Vandalism"><i data-feather="alert-triangle" style="width:16px;height:16px;margin-right:6px;"></i> Vandalism</div>
                    <div class="category-pill" data-category="Unsafe"><i data-feather="alert-octagon" style="width:16px;height:16px;margin-right:6px;"></i> Unsafe</div>
                    <div class="category-pill" data-category="Water Pollution"><i data-feather="droplet" style="width:16px;height:16px;margin-right:6px;"></i> Water</div>
                    <div class="category-pill" data-category="Traffic"><i data-feather="truck" style="width:16px;height:16px;margin-right:6px;"></i> Traffic</div>
                    <div class="category-pill" data-category="Infrastructure"><i data-feather="tool" style="width:16px;height:16px;margin-right:6px;"></i> Infrastructure</div>
                    <div class="category-pill" data-category="Other"><i data-feather="more-horizontal" style="width:16px;height:16px;margin-right:6px;"></i> Other</div>
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">Photo/Video</label>
                <div class="upload-area" id="uploadArea">
                    <i data-feather="camera" class="upload-icon" style="width:48px;height:48px;margin:0 auto 0.75rem;display:block;stroke:var(--primary-violet);"></i>
                    <p>Click to upload or drag &amp; drop</p>
                    <p style="font-size: 0.85rem; color: var(--text-light);">Upload photo of the issue</p>
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">Location</label>
                <div style="display: flex; gap: 1rem; align-items: center; padding: 1rem; background: var(--glass-bg); border-radius: 10px;">
                    <i data-feather="map-pin" style="width:32px;height:32px;stroke:var(--primary-violet);"></i>
                    <div>
                        <div style="font-weight: 600;">Taj Road, Agra</div>
                        <div style="font-size: 0.85rem; color: var(--text-medium);">Auto-detected location</div>
                    </div>
                </div>
            </div>

            <div class="form-group">
                <label class="form-label">Description (Optional)</label>
                <textarea class="form-input" id="reportDescription" placeholder="Describe the issue in detail..."></textarea>
            </div>

            <button class="btn btn-primary btn-full" onclick="submitReport()">Submit Report</button>
            <p style="text-align: center; margin-top: 1rem; color: var(--text-medium); font-size: 0.9rem;">
                💎 Earn 50-200 Taj Coins once verified!
            </p>
        </div>
    `;
}

function attachReportsEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`[data-content="${tabName}"]`).classList.add('active');
        });
    });

    // Report cards
    document.querySelectorAll('.report-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('vote-btn')) {
                const id = parseInt(card.dataset.id);
                showReportDetail(id);
            }
        });
    });

    // Vote buttons
    document.querySelectorAll('.vote-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const type = btn.dataset.type;
            const id = parseInt(btn.dataset.id);
            handleVote(id, type);
        });
    });

    // Category pills
    document.querySelectorAll('.category-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            reportFormData.category = pill.dataset.category;
        });
    });

    // Upload area
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('click', () => {
            showToast('Photo upload simulated');
            if (window.feather) feather.replace();
            uploadArea.innerHTML = `
                <i data-feather="check-circle" class="upload-icon" style="width:48px;height:48px;margin:0 auto 0.75rem;display:block;stroke:var(--success);"></i>
                <p>Photo uploaded successfully!</p>
            `;
            if (window.feather) feather.replace();
            reportFormData.photo = 'uploaded';
        });
    }
}

function submitReport() {
    if (!reportFormData.category) {
        showToast('⚠️ Please select a category first');
        return;
    }

    const description = document.getElementById('reportDescription').value;
    
    // No need for icon mapping, using Feather icons
    
    // Add new report
    const newReport = {
        id: appData.reports.length + 1,
        category: reportFormData.category,
        location: "Taj Road, Agra",
        description: description || `${reportFormData.category} issue reported`,
        timestamp: "Just now",
        status: "Pending",
        upvotes: 0,
        downvotes: 0,
        commentsCount: 0,
        categoryIcon: getCategoryIcon(reportFormData.category)
    };
    
    appData.reports.unshift(newReport);
    appData.user.reportsSubmitted++;
    
    showToast('✅ Report submitted successfully! Earn 50-200 coins once verified');
    
    // Reset form
    reportFormData = {};
    
    // Switch to feed tab after delay
    setTimeout(() => {
        renderScreen('reports');
        setTimeout(() => {
            document.querySelector('[data-tab="feed"]').click();
            if (window.feather) feather.replace();
        }, 100);
    }, 1500);
}

function handleVote(id, type) {
    const report = appData.reports.find(r => r.id === id);
    if (report) {
        if (type === 'up') {
            report.upvotes++;
            showToast('✓ Upvoted! Thank you for your feedback!');
        } else {
            report.downvotes++;
            showToast('Downvoted. Feedback recorded.');
        }
        renderScreen('reports');
    }
}

function openReportForm() {
    renderScreen('reports');
    setTimeout(() => {
        document.querySelector('[data-tab="submit"]').click();
        if (window.feather) feather.replace();
    }, 100);
}

// ==================== PROFILE SCREEN ====================
function renderProfileScreen() {
    return `
        <div class="screen active" id="profileScreen">
            <div class="profile-header">
                <div class="profile-avatar"><i data-feather="user" style="width:40px;height:40px;stroke:var(--primary-violet);"></i></div>
                <div class="profile-name">${appData.user.name}</div>
                <div class="profile-email">${appData.user.email}</div>
                <div class="profile-since">Member since ${appData.user.memberSince}</div>
            </div>

            <div class="grid-4" style="margin-bottom: 2rem;">
                <div class="stat-card">
                    <i data-feather="file-text" class="stat-icon"></i>
                    <span class="stat-value">${appData.user.reportsSubmitted}</span>
                    <span class="stat-label">Reports Submitted</span>
                </div>
                <div class="stat-card">
                    <i data-feather="check-circle" class="stat-icon"></i>
                    <span class="stat-value">${appData.user.verifiedReports}</span>
                    <span class="stat-label">Verified Reports</span>
                </div>
                <div class="stat-card">
                    <i data-feather="award" class="stat-icon"></i>
                    <span class="stat-value">${appData.user.coinBalance}</span>
                    <span class="stat-label">Taj Coins Earned</span>
                </div>
                <div class="stat-card">
                    <i data-feather="shield" class="stat-icon"></i>
                    <span class="stat-value">${appData.user.badgesEarned}</span>
                    <span class="stat-label">Badges Earned</span>
                </div>
            </div>

            <div class="tabs">
                <button class="tab active" data-tab="rewards">Rewards</button>
                <button class="tab" data-tab="transactions">Transactions</button>
                <button class="tab" data-tab="badges">Badges</button>
                <button class="tab" data-tab="settings">Settings</button>
            </div>

            <div class="tab-content active" data-content="rewards">
                <div class="section-header">
                    <h3 class="section-title">Redeem Rewards</h3>
                    <div style="font-weight: 700; color: var(--primary-violet); font-size: 1.25rem; display: flex; align-items: center; gap: 0.5rem;">
                        <i data-feather="award" style="width:24px;height:24px;"></i> ${appData.user.coinBalance} Coins Available
                    </div>
                </div>
                <div class="rewards-grid">
                    ${appData.rewards.map(reward => `
                        <div class="reward-card">
                            <div class="reward-image" style="${reward.image ? `background-image: url('${reward.image}'); background-size: cover; background-position: center;` : ''}">
                                ${!reward.image ? '<i data-feather="gift" style="width:64px;height:64px;stroke:var(--primary-violet);"></i>' : ''}
                            </div>
                            <div class="reward-info">
                                <div class="reward-name">${reward.name}</div>
                                <span class="reward-cost"><i data-feather="award" style="width:18px;height:18px;"></i> ${reward.cost} Coins</span>
                                <div class="reward-description">${reward.description}</div>
                                <button class="btn btn-primary btn-small btn-full" onclick="redeemReward(${reward.id}, ${reward.cost}, '${reward.name}')" ${appData.user.coinBalance < reward.cost ? 'disabled' : ''}>
                                    ${appData.user.coinBalance < reward.cost ? 'Insufficient Coins' : 'Redeem'}
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="tab-content" data-content="transactions">
                <h3 class="section-title">Transaction History</h3>
                <div class="transaction-list">
                    ${appData.transactions.map(txn => `
                        <div class="transaction-item">
                            <div class="transaction-info">
                                <div class="transaction-icon ${txn.coins > 0 ? 'icon-positive' : 'icon-negative'}">
                                    <i data-feather="${txn.coins > 0 ? 'plus-circle' : 'minus-circle'}" style="width:20px;height:20px;"></i>
                                </div>
                                <div class="transaction-details">
                                    <h4>${txn.description}</h4>
                                    <div class="transaction-time">${txn.timestamp}</div>
                                </div>
                            </div>
                            <div class="transaction-amount ${txn.coins > 0 ? 'amount-positive' : 'amount-negative'}">
                                ${txn.coins > 0 ? '+' : ''}${txn.coins}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="tab-content" data-content="badges">
                <h3 class="section-title">Your Badges</h3>
                <div class="badge-grid">
                    ${appData.badges.map(badge => `
                        <div class="badge-item">
                            <i data-feather="${badge.icon}" style="width:48px;height:48px;margin:0 auto 0.5rem;display:block;stroke:var(--primary-violet);"></i>
                            <div class="badge-name" style="font-weight:600;">${badge.name}</div>
                            <p style="font-size: 0.75rem; color: var(--text-medium); margin-top: 0.5rem;">${badge.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="tab-content" data-content="settings">
                <h3 class="section-title">Settings</h3>
                <div class="card-white">
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <button class="btn btn-secondary btn-full"><i data-feather="edit-2" style="width:18px;height:18px;"></i> Edit Profile</button>
                        <button class="btn btn-secondary btn-full"><i data-feather="lock" style="width:18px;height:18px;"></i> Change Password</button>
                        <button class="btn btn-secondary btn-full"><i data-feather="bell" style="width:18px;height:18px;"></i> Notification Settings</button>
                        <button class="btn btn-secondary btn-full"><i data-feather="globe" style="width:18px;height:18px;"></i> Language: English</button>
                        <button class="btn btn-secondary btn-full"><i data-feather="shield" style="width:18px;height:18px;"></i> Privacy Policy</button>
                        <button class="btn btn-secondary btn-full"><i data-feather="file-text" style="width:18px;height:18px;"></i> Terms of Service</button>
                        <button class="btn btn-secondary btn-full" style="color: var(--error); border-color: var(--error);"><i data-feather="log-out" style="width:18px;height:18px;"></i> Logout</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function attachProfileEventListeners() {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`[data-content="${tabName}"]`).classList.add('active');
        });
    });
}

function redeemReward(id, cost, name) {
    if (appData.user.coinBalance >= cost) {
        appData.user.coinBalance -= cost;
        updateCoinDisplay();
        
        // Add transaction
        appData.transactions.unshift({
            action: "Reward redeemed",
            coins: -cost,
            description: `${name} redeemed`,
            timestamp: "Just now"
        });
        
        const code = 'TAJ-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        showModal(`
            <div style="text-align: center;">
                <i data-feather="gift" style="width:80px;height:80px;margin:0 auto 1rem;display:block;stroke:var(--success);"></i>
                <h2 style="color: var(--success); margin-bottom: 1rem;"><i data-feather="check-circle" style="width:28px;height:28px;"></i> Reward Redeemed Successfully!</h2>
                <p style="font-size: 1.1rem; margin-bottom: 1.5rem; font-weight: 600;">${name}</p>
                <div style="background: var(--gradient-primary); padding: 2rem; border-radius: 20px; text-align: center; margin: 1.5rem 0; color: white;">
                    <div style="font-size: 0.9rem; opacity: 0.9; margin-bottom: 0.75rem;">Your Redemption Code</div>
                    <div style="font-size: 1.75rem; font-weight: 800; font-family: 'Courier New', monospace; letter-spacing: 2px;">${code}</div>
                </div>
                <p style="color: var(--text-medium); margin-bottom: 1rem;"><i data-feather="info" style="width:18px;height:18px;"></i> Present this code at participating vendors</p>
                <p style="color: var(--text-light); font-size: 0.9rem;">Code expires in 30 days</p>
                <button class="btn btn-primary btn-full" style="margin-top: 1.5rem;" onclick="closeModal(); showToast('Redemption code saved!')">Got it!</button>
            </div>
        `);
        
        setTimeout(() => {
            renderScreen('profile');
            if (window.feather) feather.replace();
        }, 500);
    } else {
        showToast('Insufficient coins. Earn more by reporting issues!');
    }
}

// ==================== MODALS ====================
function showMonumentDetail(id) {
    const monument = appData.monuments.find(m => m.id === id);
    if (!monument) return;

    showModal(`
        <div style="text-align: center; margin-bottom: 1.5rem;">
            <img src="${monument.image_url}" alt="${monument.name}" style="width:100%;height:200px;object-fit:cover;border-radius:12px;margin-bottom:1rem;">
            <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">${monument.name}</h2>
            <div style="display: flex; justify-content: center; gap: 1.5rem; color: var(--text-medium);">
                <span>⭐ ${monument.rating} (${monument.reviews} reviews)</span>
                <span>📍 ${monument.distance} km away</span>
            </div>
        </div>

        <div class="tabs">
            <button class="tab active" data-tab="overview">Overview</button>
            <button class="tab" data-tab="history">History</button>
            <button class="tab" data-tab="visit">Visiting Info</button>
        </div>

        <div class="tab-content active" data-content="overview" style="margin-top: 1.5rem;">
            <p style="line-height: 1.7; margin-bottom: 1rem;">${monument.description}</p>
            <div style="background: var(--glass-bg); padding: 1rem; border-radius: 10px; margin: 1rem 0;">
                <div style="display: grid; gap: 0.75rem;">
                    <div><strong><i data-feather="clock" style="width:16px;height:16px;"></i> Hours:</strong> ${monument.hours}</div>
                    <div><strong><i data-feather="dollar-sign" style="width:16px;height:16px;"></i> Entry Fee:</strong> ${monument.entryFee}</div>
                    <div><strong><i data-feather="sun" style="width:16px;height:16px;"></i> Best Time:</strong> ${monument.bestTime}</div>
                    <div><strong><i data-feather="users" style="width:16px;height:16px;"></i> Crowd Level:</strong> ${monument.crowdLevel}</div>
                </div>
            </div>
        </div>

        <div class="tab-content" data-content="history" style="margin-top: 1.5rem;">
            <p style="line-height: 1.7;">${monument.history}</p>
        </div>

        <div class="tab-content" data-content="visit" style="margin-top: 1.5rem;">
            <div style="background: var(--glass-bg); padding: 1rem; border-radius: 10px;">
                <h4 style="margin-bottom: 1rem;">Visitor Tips:</h4>
                <ul style="padding-left: 1.5rem; line-height: 2;">
                    <li>Arrive early to avoid crowds</li>
                    <li>Bring sunscreen and water</li>
                    <li>Photography is ${monument.photographyAllowed ? 'allowed ✓' : 'not allowed ✗'}</li>
                    <li>Allow 2-3 hours for your visit</li>
                    <li>Wear comfortable walking shoes</li>
                </ul>
            </div>
        </div>

        <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
            <button class="btn btn-primary" style="flex: 1;" onclick="showToast('Directions opened')"><i data-feather="navigation" style="width:18px;height:18px;"></i> Get Directions</button>
            <button class="btn btn-secondary" onclick="closeModal(); renderScreen('chat');"><i data-feather="message-circle" style="width:18px;height:18px;"></i> Ask AI Guide</button>
        </div>
    `);

    // Setup tab switching in modal
    setTimeout(() => {
        document.querySelectorAll('.modal .tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.dataset.tab;
                document.querySelectorAll('.modal .tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.modal .tab-content').forEach(c => c.classList.remove('active'));
                tab.classList.add('active');
                document.querySelector(`.modal [data-content="${tabName}"]`).classList.add('active');
            });
        });
    }, 100);
}

function showReportDetail(id) {
    const report = appData.reports.find(r => r.id === id);
    if (!report) return;

    showModal(`
        <div style="text-align: center; margin-bottom: 1.5rem;">
            ${report.thumbnail ? `<img src="${report.thumbnail}" style="width:100%;height:150px;object-fit:cover;border-radius:12px;margin-bottom:1rem;">` : `<i data-feather="${getCategoryIcon(report.category)}" style="width:64px;height:64px;margin:0 auto 1rem;display:block;stroke:var(--primary-violet);"></i>`}
            <span class="report-category category-${report.category.toLowerCase()}" style="font-size: 1rem;">${report.category}</span>
            <h2 style="font-size: 1.5rem; margin: 1rem 0;">${report.description}</h2>
        </div>

        <div style="background: var(--glass-bg); padding: 1.5rem; border-radius: 15px; margin-bottom: 1.5rem;">
            <div style="display: grid; gap: 1rem;">
                <div><strong><i data-feather="map-pin" style="width:16px;height:16px;"></i> Location:</strong> ${report.location}</div>
                <div><strong><i data-feather="clock" style="width:16px;height:16px;"></i> Reported:</strong> ${report.timestamp}</div>
                <div><strong>Status:</strong> <span class="status-badge status-${report.status.toLowerCase()}">${report.status}</span></div>
            </div>
        </div>

        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
            <button class="btn btn-secondary" style="flex: 1;" onclick="handleVote(${report.id}, 'up'); closeModal();"><i data-feather="thumbs-up" style="width:18px;height:18px;"></i> Upvote (${report.upvotes})</button>
            <button class="btn btn-secondary" style="flex: 1;" onclick="handleVote(${report.id}, 'down'); closeModal();"><i data-feather="thumbs-down" style="width:18px;height:18px;"></i> Downvote (${report.downvotes})</button>
        </div>

        <div style="margin-bottom: 1rem;">
            <h4 style="margin-bottom: 1rem;"><i data-feather="message-circle" style="width:20px;height:20px;"></i> Comments (${report.commentsCount})</h4>
            <textarea class="form-input" placeholder="Add a comment..."></textarea>
            <button class="btn btn-primary btn-full" style="margin-top: 0.5rem;" onclick="showToast('Comment added!')"><i data-feather="send" style="width:18px;height:18px;"></i> Post Comment</button>
        </div>
    `);
}

function showModal(content) {
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modalContent');
    modalContent.innerHTML = `
        <button class="modal-close" onclick="closeModal()"><i data-feather="x" style="width:20px;height:20px;"></i></button>
        ${content}
    `;
    modal.classList.add('active');
    
    // Re-initialize Feather icons in modal
    setTimeout(() => {
        if (window.feather) {
            feather.replace();
        }
    }, 50);
    
    document.getElementById('modalOverlay').addEventListener('click', closeModal);
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

// ==================== UTILITY FUNCTIONS ====================
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Add smooth animations for tab transitions
function smoothTransition(element) {
    element.style.animation = 'fadeIn 0.3s ease';
    setTimeout(() => {
        element.style.animation = '';
    }, 300);
}

function joinCampaign(id) {
    const campaign = appData.campaigns.find(c => c.id === id);
    if (campaign && !campaign.joined) {
        campaign.joined = true;
        campaign.participants++;
        appData.user.campaignsJoined++;
        appData.user.coinBalance += (campaign.coinsReward || 100);
        updateCoinDisplay();
        
        appData.transactions.unshift({
            action: "Campaign joined",
            coins: (campaign.coinsReward || 100),
            description: `Joined ${campaign.name}`,
            timestamp: "Just now"
        });
        
        showToast(`✓ Joined ${campaign.name}! +${campaign.coinsReward || 100} coins`);
        
        // Refresh screen to show updated state
        setTimeout(() => {
            renderScreen(currentScreen);
            if (window.feather) feather.replace();
        }, 1500);
    } else if (campaign && campaign.joined) {
        showToast('You have already joined this campaign!');
    }
}

// Helper functions for icons
function getCategoryIcon(category) {
    const icons = {
        'Litter': 'trash-2',
        'Vandalism': 'alert-triangle',
        'Unsafe': 'alert-octagon',
        'Water Pollution': 'droplet',
        'Traffic': 'truck',
        'Infrastructure': 'tool',
        'Other': 'more-horizontal'
    };
    return icons[category] || 'alert-circle';
}

function getStatusIcon(status) {
    const icons = {
        'Pending': 'clock',
        'Verified': 'check-circle',
        'Resolved': 'check'
    };
    return icons[status] || 'info';
}

// Set initial active nav
setActiveNav('home');