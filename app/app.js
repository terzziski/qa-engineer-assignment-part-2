const app = document.querySelector('#app');

const movies = [
  { id: 'casablanca', title: 'Casablanca', date: 'May 22, 2021', popularity: '1256 views', description: 'A classic recommendation selected for the user.', icon: '🎬' },
  { id: 'yokohama', title: 'Yokohama', date: 'May 21, 2021', popularity: '984 views', description: 'Short documentary from the recommended carousel.', icon: '🌆' },
  { id: 'bogota', title: 'Bogotá', date: 'May 20, 2021', popularity: '832 views', description: 'Popular travel movie with high engagement.', icon: '🏙️' },
  { id: 'pretoria', title: 'Pretoria', date: 'May 19, 2021', popularity: '701 views', description: 'Recommended business and culture content.', icon: '🌍' }
];

function isLoggedIn() {
  return localStorage.getItem('loggedIn') === 'true';
}

function navigate(route) {
  window.history.pushState({}, '', route);
  render();
}

window.addEventListener('popstate', render);

function renderLogin() {
  app.innerHTML = `
    <section class="app-shell" data-testid="login-screen">
      <div class="logo-box" data-testid="logo">LOGO</div>
      <div class="card">
        <h1>Welcome!</h1>
        <p>Join to my organization SAML</p>
        <button data-testid="microsoft-login-button">Microsoft</button>
        <button data-testid="google-login-button">Google</button>
        <hr />
        <p>Access using your Email & password</p>
        <input data-testid="email-input" type="email" placeholder="Email" />
        <input data-testid="password-input" type="password" placeholder="Password" />
        <button class="primary" data-testid="email-login-button">Email access</button>
        <p class="error" data-testid="login-error"></p>
        <p class="info" data-testid="admin-info">Don’t have an invitation, contact your administrator</p>
      </div>
    </section>
  `;

  document.querySelector('[data-testid="microsoft-login-button"]').addEventListener('click', () => {
    document.querySelector('[data-testid="login-error"]').textContent = 'Microsoft SSO demo provider selected.';
  });
  document.querySelector('[data-testid="google-login-button"]').addEventListener('click', () => {
    document.querySelector('[data-testid="login-error"]').textContent = 'Google SSO demo provider selected.';
  });
  document.querySelector('[data-testid="email-login-button"]').addEventListener('click', () => {
    const email = document.querySelector('[data-testid="email-input"]').value.trim();
    const password = document.querySelector('[data-testid="password-input"]').value.trim();
    const error = document.querySelector('[data-testid="login-error"]');

    if (!email || !password) {
      error.textContent = 'Email and password are required.';
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      error.textContent = 'Please enter a valid email address.';
      return;
    }
    if (email !== 'qa@example.com' || password !== 'Password123') {
      error.textContent = 'Invalid email or password.';
      return;
    }
    localStorage.setItem('loggedIn', 'true');
    navigate('/discover');
  });
}

function renderDiscover() {
  if (!isLoggedIn()) return navigate('/login');
  app.innerHTML = `
    <section class="app-shell" data-testid="discover-screen">
      <div class="header">
        <div><strong>Discover</strong><br/><small>2Coders Studio</small></div>
        <div class="avatar">DS</div>
      </div>
      <div class="stories" aria-label="Story carousel">
        ${['Your story','Mykonos','Japan','India','Spain'].map(name => `<div class="story"><div class="story-circle"></div>${name}</div>`).join('')}
      </div>
      <h2>Recommended for you</h2>
      <div class="carousel" data-testid="recommended-carousel">
        ${movies.map(movie => `
          <button class="movie-card" data-testid="movie-card-${movie.id}" data-movie-id="${movie.id}">
            <div class="poster" data-testid="poster-${movie.id}">${movie.icon}</div>
            <div class="movie-body">
              <strong data-testid="title-${movie.id}">${movie.title}</strong>
              <div class="meta"><span data-testid="release-date-${movie.id}">${movie.date}</span> • <span data-testid="popularity-${movie.id}">${movie.popularity}</span></div>
              <p class="description" data-testid="description-${movie.id}">${movie.description}</p>
            </div>
          </button>`).join('')}
      </div>
      <h2>Continue watching</h2>
      <div class="carousel"><div class="movie-card"><div class="poster">💻</div><div class="movie-body">Onboarding partners best keys</div></div></div>
      <nav class="bottom-nav"><span>Discover</span><span>Community</span><span>Video</span><span>Search</span><span>Favorites</span></nav>
    </section>
  `;

  document.querySelectorAll('[data-movie-id]').forEach(card => {
    card.addEventListener('click', () => navigate(`/video?id=${card.dataset.movieId}`));
  });
}

function renderVideo() {
  if (!isLoggedIn()) return navigate('/login');
  const params = new URLSearchParams(window.location.search);
  const movie = movies.find(m => m.id === params.get('id')) || movies[0];
  app.innerHTML = `
    <section class="app-shell" data-testid="video-screen">
      <div class="header"><div><strong>Video</strong><br/><small>2Coders Studio</small></div><div class="avatar">DS</div></div>
      <h1 data-testid="video-title">${movie.title}</h1>
      <div class="video-player" data-testid="video-player">▶</div>
      <p data-testid="playback-status">Playing ${movie.title}</p>
      <div class="up-next" data-testid="up-next-list">
        <h3>Up next</h3>
        ${movies.map((m, index) => `<div class="up-next-item"><span>${index + 1}</span><span>${m.icon}</span><span>${m.title}</span></div>`).join('')}
      </div>
      <nav class="bottom-nav"><span>Discover</span><span>Community</span><span>Video</span><span>Search</span><span>Favorites</span></nav>
    </section>
  `;
}

function render() {
  const path = window.location.pathname;
  if (path === '/' || path === '/login') return renderLogin();
  if (path === '/discover') return renderDiscover();
  if (path === '/video') return renderVideo();
  return renderLogin();
}

render();
