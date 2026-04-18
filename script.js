document.addEventListener('DOMContentLoaded', function() {
    // --- Sidebar Toggle Logic ---
    const sidebar = document.getElementById('sidebar');
    const openSidebarBtn = document.getElementById('openSidebar');
    const closeSidebarBtn = document.getElementById('closeSidebar');

    if (openSidebarBtn) {
        openSidebarBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
        });
    }

    if (closeSidebarBtn) {
        closeSidebarBtn.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !openSidebarBtn.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });

    // --- Netflix Mock Dataset & Rendering Simulation ---
    const netflixMovies = [
        { id: 's1', title: "Inception", type: "Movie", listed_in: "Action, Sci-Fi, Thriller", year: 2010, poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80", views: 2450, rating: 4.8 },
        { id: 's2', title: "Stranger Things", type: "TV Show", listed_in: "Drama, Sci-Fi, Horror", year: 2016, poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&q=80", views: 5600, rating: 4.7 },
        { id: 's3', title: "The Dark Knight", type: "Movie", listed_in: "Action, Drama, Thriller", year: 2008, poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80", views: 3200, rating: 4.9 },
        { id: 's4', title: "Black Mirror", type: "TV Show", listed_in: "Drama, Sci-Fi, Thriller", year: 2011, poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80", views: 1800, rating: 4.5 },
        { id: 's5', title: "Interstellar", type: "Movie", listed_in: "Adventure, Drama, Sci-Fi", year: 2014, poster: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80", views: 2100, rating: 4.8 },
        { id: 's6', title: "Money Heist", type: "TV Show", listed_in: "Action, Crime, Thriller", year: 2017, poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&q=80", views: 4200, rating: 4.6 },
        { id: 's7', title: "The Matrix", type: "Movie", listed_in: "Action, Sci-Fi", year: 1999, poster: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=400&q=80", views: 3800, rating: 4.7 },
        { id: 's8', title: "Breaking Bad", type: "TV Show", listed_in: "Crime, Drama, Thriller", year: 2008, poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&q=80", views: 6100, rating: 4.9 },
        { id: 's9', title: "Avengers: Endgame", type: "Movie", listed_in: "Action, Adventure, Sci-Fi", year: 2019, poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80", views: 5000, rating: 4.8 },
        { id: 's10', title: "The Witcher", type: "TV Show", listed_in: "Action, Adventure, Fantasy", year: 2019, poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&q=80", views: 2800, rating: 4.4 }
    ];

    function createMovieCard(movie, badgeContent = '', extraClass = '', showActions = true) {
        return `
            <div class="movie-card ${extraClass}">
                <div class="movie-poster">
                    <img src="${movie.poster}" alt="${movie.title}">
                    ${badgeContent ? `<div class="match-badge">${badgeContent}</div>` : ''}
                    ${showActions ? `
                    <div class="movie-actions">
                        <button class="btn-icon"><i class="fa-solid fa-plus"></i></button>
                        <button class="btn-icon play-btn"><i class="fa-solid fa-play"></i></button>
                    </div>` : ''}
                </div>
                <div class="movie-info">
                    <h4>${movie.title}</h4>
                    <div class="movie-meta">
                        <span>${movie.type}</span>
                        <span class="dot"></span>
                        <span>${movie.year}</span>
                    </div>
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${movie.listed_in}
                    </div>
                </div>
            </div>
        `;
    }

    function createStackedCard(movie, scoreLabel, scoreValue) {
        return `
            <div class="movie-card glass-panel" style="flex-direction: row; justify-content: flex-start; margin-bottom: 0;">
                <div class="movie-poster">
                    <img src="${movie.poster}" alt="${movie.title}" style="border-radius: 4px;">
                </div>
                <div class="movie-info" style="padding: 0;">
                    <h4 style="font-size: 1rem; margin-bottom: 4px;">${movie.title}</h4>
                    <div class="movie-meta" style="font-size: 0.75rem;">
                        ${movie.type} • ${movie.year}
                    </div>
                    <div class="movie-score">${scoreLabel}: ${scoreValue}</div>
                </div>
            </div>
        `;
    }

    function renderMLDashboard() {
        // Top Watched (Mocking user's history)
        const topWatched = netflixMovies.slice(0, 4);
        document.getElementById('top-watched-grid').innerHTML = topWatched.map(m => createMovieCard(m, '⭐ 5.0/5.0')).join('');

        // Hybrid Picks (Mocking KB + RL blending)
        const hybridPicks = netflixMovies.slice(4, 9);
        document.getElementById('hybrid-grid').innerHTML = hybridPicks.map(m => {
            const score = (Math.random() * 0.1 + 0.85).toFixed(2);
            return createMovieCard(m, `Score: ${score}`, 'hybrid-pick');
        }).join('');

        // Similar Users
        const similarUsers = [netflixMovies[9], netflixMovies[2], netflixMovies[6], netflixMovies[1]];
        document.getElementById('similar-users-grid').innerHTML = similarUsers.map((m, i) => {
            return createMovieCard(m, `User ${i+12} Rated ⭐ 4.5`);
        }).join('');

        // KB List
        const kbList = [netflixMovies[5], netflixMovies[3], netflixMovies[0]];
        document.getElementById('kb-list').innerHTML = kbList.map(m => {
            const sim = (Math.random() * 0.2 + 0.7).toFixed(2);
            return createStackedCard(m, 'Similarity Score', sim);
        }).join('');

        // RL List
        const rlList = [netflixMovies[8], netflixMovies[7], netflixMovies[4]];
        document.getElementById('rl-list').innerHTML = rlList.map(m => {
            const q = (Math.random() * 0.1 + 0.8).toFixed(4);
            return createStackedCard(m, 'Q-Value', q);
        }).join('');
    }

    // Search Logic
    const searchInput = document.getElementById('movie-search');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            const resultsContainer = document.getElementById('search-results');
            if (query.length < 2) {
                resultsContainer.innerHTML = '';
                return;
            }
            const results = netflixMovies.filter(m => m.title.toLowerCase().includes(query)).slice(0, 4);
            if (results.length > 0) {
                resultsContainer.innerHTML = results.map(m => {
                    const sim = (Math.random() * 0.3 + 0.6).toFixed(2);
                    return `
                    <div class="movie-card glass-panel">
                        <div class="movie-info" style="padding: 20px;">
                            <h4 style="font-size: 1.1rem; color: #fff;">${m.title}</h4>
                            <div class="movie-meta">${m.type} • ${m.year}</div>
                            <div class="movie-meta" style="margin-bottom: 10px;">${m.listed_in}</div>
                            <hr style="border-color: rgba(255,255,255,0.1); margin: 10px 0;">
                            <div class="movie-meta">👁️ Views: ${m.views}</div>
                            <div class="movie-meta">⭐ Avg Rating: ${m.rating}/5.0</div>
                            <div class="movie-score">Similarity: ${sim}</div>
                        </div>
                    </div>`;
                }).join('');
            } else {
                resultsContainer.innerHTML = '<p style="color: var(--warning);">No movies found.</p>';
            }
        });
    }

    // Re-render when filters change to simulate calculation
    ['user-filter', 'genre-filter', 'year-min', 'year-max'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', () => {
                document.getElementById('top-watched-grid').innerHTML = '<p style="color: var(--text-muted);">Recalculating...</p>';
                setTimeout(renderMLDashboard, 500);
            });
        }
    });

    if (document.getElementById('year-min')) {
        document.getElementById('year-min').addEventListener('input', function() {
            document.getElementById('year-min-val').textContent = this.value;
        });
        document.getElementById('year-max').addEventListener('input', function() {
            document.getElementById('year-max-val').textContent = this.value;
        });
    }

    renderMLDashboard();

    // --- Tab Switching Logic ---
    const sidebarMenuItems = document.querySelectorAll('#sidebar-menu li');
    const tabSections = document.querySelectorAll('.tab-section');

    sidebarMenuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all menu items
            sidebarMenuItems.forEach(li => li.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');

            // Hide all tab sections
            tabSections.forEach(section => section.classList.remove('active'));

            // Show the target section
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            // On mobile, close sidebar after clicking a link
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });

    // --- Chart.js Configuration ---
    
    // Global defaults for dark theme
    Chart.defaults.color = '#94a3b8'; // Slate 400
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.scale.grid.color = 'rgba(255, 255, 255, 0.05)';
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = '#f8fafc';
    Chart.defaults.plugins.tooltip.bodyColor = '#cbd5e1';
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;

    // 1. Viewing Activity Chart (Line Chart)
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        // Create gradient
        const ctx = revenueCtx.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(99, 102, 241, 0.5)'); // Indigo 500
        gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Hours Watched',
                    data: [25, 32, 28, 45, 40, 52, 60, 48, 55, 65, 42, 70],
                    borderColor: '#6366f1', // Indigo 500
                    backgroundColor: gradient,
                    borderWidth: 3,
                    pointBackgroundColor: '#0f172a',
                    pointBorderColor: '#6366f1',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.4 // Smooth curves
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + 'h';
                            }
                        },
                        border: { display: false }
                    },
                    x: {
                        border: { display: false },
                        grid: { display: false }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index',
                },
            }
        });
    }

    // 2. Favorite Genres Chart (Doughnut Chart)
    const trafficCtx = document.getElementById('trafficChart');
    if (trafficCtx) {
        new Chart(trafficCtx, {
            type: 'doughnut',
            data: {
                labels: ['Sci-Fi', 'Action', 'Drama', 'Comedy', 'Thriller'],
                datasets: [{
                    data: [35, 25, 15, 15, 10],
                    backgroundColor: [
                        '#6366f1', // Indigo
                        '#8b5cf6', // Violet
                        '#10b981', // Emerald
                        '#f59e0b', // Amber
                        '#ef4444'  // Red
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    }
                }
            }
        });
    }
});
