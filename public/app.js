const authView = document.getElementById('authView');
const appView = document.getElementById('appView');
const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');
const signupMsg = document.getElementById('signupMsg');
const loginMsg = document.getElementById('loginMsg');
const logoutBtn = document.getElementById('logoutBtn');
const profileMini = document.getElementById('profileMini');

const navButtons = Array.from(document.querySelectorAll('.nav-btn'));
const viewTitle = document.getElementById('viewTitle');
const viewSubtitle = document.getElementById('viewSubtitle');
const feedScope = document.getElementById('feedScope');

const feedView = document.getElementById('feedView');
const exploreView = document.getElementById('exploreView');
const encyclopediaView = document.getElementById('encyclopediaView');
const dmsView = document.getElementById('dmsView');
const notificationsView = document.getElementById('notificationsView');
const profileView = document.getElementById('profileView');

const postContent = document.getElementById('postContent');
const postImage = document.getElementById('postImage');
const postFile = document.getElementById('postFile');
const postBtn = document.getElementById('postBtn');
const feedList = document.getElementById('feedList');
const exploreList = document.getElementById('exploreList');
const peopleList = document.getElementById('peopleList');

const dmSelect = document.getElementById('dmSelect');
const dmMessages = document.getElementById('dmMessages');
const dmInput = document.getElementById('dmInput');
const dmSend = document.getElementById('dmSend');
const dmHint = document.getElementById('dmHint');

const notificationsList = document.getElementById('notificationsList');

const profileHero = document.getElementById('profileHero');
const profileCover = document.getElementById('profileCover');
const profileAvatar = document.getElementById('profileAvatar');
const profileName = document.getElementById('profileName');
const profileMeta = document.getElementById('profileMeta');
const profileBadges = document.getElementById('profileBadges');
const profileAboutText = document.getElementById('profileAboutText');
const profileFavorites = document.getElementById('profileFavorites');
const profileGear = document.getElementById('profileGear');
const profileBucket = document.getElementById('profileBucket');
const profileGallery = document.getElementById('profileGallery');

const profileBio = document.getElementById('profileBio');
const profileAbout = document.getElementById('profileAbout');
const profileAvatarUrl = document.getElementById('profileAvatarUrl');
const profileCoverUrl = document.getElementById('profileCoverUrl');
const profileThemeColor = document.getElementById('profileThemeColor');
const profileFavoriteSlug = document.getElementById('profileFavoriteSlug');
const profileFavoriteShark = document.getElementById('profileFavoriteShark');
const profileOceanRole = document.getElementById('profileOceanRole');
const profileDiveSpot = document.getElementById('profileDiveSpot');
const profileGearText = document.getElementById('profileGearText');
const profileBucketList = document.getElementById('profileBucketList');
const profileSave = document.getElementById('profileSave');
const inviteBtn = document.getElementById('inviteBtn');
const toast = document.getElementById('toast');

const encyclopediaSearch = document.getElementById('encyclopediaSearch');
const encyclopediaFilter = document.getElementById('encyclopediaFilter');
const encyclopediaGrid = document.getElementById('encyclopediaGrid');

const featuredCreatureCard = document.getElementById('featuredCreatureCard');
const featuredCreatureName = document.getElementById('featuredCreatureName');
const featuredCreatureSummary = document.getElementById('featuredCreatureSummary');
const featuredCreatureTags = document.getElementById('featuredCreatureTags');
const featuredCreatureImage = document.getElementById('featuredCreatureImage');
const featuredCreatureBtn = document.getElementById('featuredCreatureBtn');
const featuredCreatureCredit = document.getElementById('featuredCreatureCredit');

const creatureModal = document.getElementById('creatureModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalTags = document.getElementById('modalTags');
const modalDetails = document.getElementById('modalDetails');
const modalFact = document.getElementById('modalFact');
const modalCredit = document.getElementById('modalCredit');

let token = localStorage.getItem('token');
let me = null;
let users = [];
let activeView = 'feed';
let activeDmUserId = null;
let encyclopediaCreatures = [];
let featuredCreature = null;
const encyclopediaImageCacheKey = 'encyclopediaImageCacheV1';
const encyclopediaCreditCacheKey = 'encyclopediaCreditCacheV1';
const encyclopediaImageCache = new Map(
  Object.entries(JSON.parse(localStorage.getItem(encyclopediaImageCacheKey) || '{}'))
);
const encyclopediaCreditCache = new Map(
  Object.entries(JSON.parse(localStorage.getItem(encyclopediaCreditCacheKey) || '{}'))
);

function setMessage(el, text) {
  el.textContent = text || '';
}

function setView(isAuthed) {
  if (isAuthed) {
    authView.classList.add('hidden');
    appView.classList.remove('hidden');
  } else {
    authView.classList.remove('hidden');
    appView.classList.add('hidden');
  }
}

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleString();
}

function initials(name) {
  return name.slice(0, 2).toUpperCase();
}

function dayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

async function loadEncyclopedia() {
  const res = await fetch('/encyclopedia/creatures.json');
  encyclopediaCreatures = await res.json();
  renderEncyclopedia();
  setFeaturedCreature();
  hydrateEncyclopediaImages();
}

function saveEncyclopediaCaches() {
  localStorage.setItem(encyclopediaImageCacheKey, JSON.stringify(Object.fromEntries(encyclopediaImageCache)));
  localStorage.setItem(encyclopediaCreditCacheKey, JSON.stringify(Object.fromEntries(encyclopediaCreditCache)));
}

function stripHtml(value) {
  if (!value) return '';
  const div = document.createElement('div');
  div.innerHTML = value;
  return div.textContent || div.innerText || '';
}

async function fetchWikipediaImage(title) {
  const key = title.toLowerCase();
  if (encyclopediaImageCache.has(key)) return encyclopediaImageCache.get(key);

  const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages|info&inprop=url&piprop=thumbnail&pithumbsize=900&titles=${encodeURIComponent(
    title
  )}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('wiki fetch failed');
    const data = await res.json();
    const pages = data?.query?.pages || {};
    const page = Object.values(pages)[0];
    const source = page?.thumbnail?.source || null;
    const pageUrl = page?.fullurl || null;
    if (!source) {
      encyclopediaImageCache.set(key, null);
      saveEncyclopediaCaches();
      return null;
    }
    const result = { url: source, credit: { source: 'Wikipedia', pageUrl } };
    encyclopediaImageCache.set(key, result);
    saveEncyclopediaCaches();
    return result;
  } catch {
    encyclopediaImageCache.set(key, null);
    saveEncyclopediaCaches();
    return null;
  }
}

async function fetchINatImage(title) {
  const iNatUrl = `https://www.inaturalist.org/observations.json?taxon_name=${encodeURIComponent(
    title
  )}&per_page=1&order_by=votes&order=desc&photo_license=cc0,cc-by,cc-by-sa`;
  try {
    const res = await fetch(iNatUrl);
    if (!res.ok) throw new Error('inat fetch failed');
    const data = await res.json();
    const results = Array.isArray(data) ? data : data?.results || [];
    const obs = results[0];
    const photo = obs?.photos?.[0];
    if (!photo?.url) return null;
    const imageUrl = photo.large_url || photo.url.replace('square', 'large');
    return {
      url: imageUrl,
      credit: {
        source: 'iNaturalist',
        pageUrl: obs?.id ? `https://www.inaturalist.org/observations/${obs.id}` : null,
        author: stripHtml(photo.attribution || ''),
        license: photo.license_code || ''
      }
    };
  } catch {
    return null;
  }
}

async function hydrateEncyclopediaImages() {
  for (const creature of encyclopediaCreatures) {
    if (creature.image) continue;
    const key = creature.name.toLowerCase();
    const cached = encyclopediaImageCache.get(key);
    if (cached?.url) {
      creature.image = cached.url;
      if (cached.credit) encyclopediaCreditCache.set(creature.id, cached.credit);
      updateEncyclopediaCard(creature);
      continue;
    }

    const wiki = await fetchWikipediaImage(creature.name);
    if (wiki?.url) {
      creature.image = wiki.url;
      if (wiki.credit) encyclopediaCreditCache.set(creature.id, wiki.credit);
      updateEncyclopediaCard(creature);
      continue;
    }

    const inat = await fetchINatImage(creature.name);
    if (inat?.url) {
      creature.image = inat.url;
      if (inat.credit) encyclopediaCreditCache.set(creature.id, inat.credit);
      encyclopediaImageCache.set(key, inat);
      saveEncyclopediaCaches();
      updateEncyclopediaCard(creature);
    }
  }
}

function setFeaturedCreature() {
  if (!encyclopediaCreatures.length) return;
  const index = dayOfYear() % encyclopediaCreatures.length;
  featuredCreature = encyclopediaCreatures[index];
  renderFeaturedCreature();
}

function renderFeaturedCreature() {
  if (!featuredCreature) return;
  featuredCreatureName.textContent = featuredCreature.name;
  featuredCreatureSummary.textContent = featuredCreature.summary || '';
  featuredCreatureTags.innerHTML = '';
  [featuredCreature.type === 'slug' ? 'Sea Slug' : 'Shark', featuredCreature.region, featuredCreature.habitat].forEach(
    (tag) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      featuredCreatureTags.appendChild(span);
    }
  );
  if (featuredCreature.image) {
    featuredCreatureImage.src = featuredCreature.image;
    featuredCreatureImage.alt = featuredCreature.name;
    featuredCreatureImage.style.display = 'block';
  } else {
    featuredCreatureImage.removeAttribute('src');
    featuredCreatureImage.style.display = 'none';
  }

  const credit = encyclopediaCreditCache.get(featuredCreature.id);
  if (featuredCreatureCredit) {
    if (credit?.pageUrl) {
      featuredCreatureCredit.innerHTML = `Image: <a href=\"${credit.pageUrl}\" target=\"_blank\" rel=\"noopener noreferrer\">${credit.source}</a>`;
    } else if (credit?.source) {
      featuredCreatureCredit.textContent = `Image: ${credit.source}`;
    } else {
      featuredCreatureCredit.textContent = '';
    }
  }
}

function matchesEncyclopediaSearch(creature, term) {
  if (!term) return true;
  const haystack = `${creature.name} ${creature.region} ${creature.habitat} ${creature.fact} ${creature.summary}`.toLowerCase();
  return haystack.includes(term);
}

function renderEncyclopedia() {
  if (!encyclopediaGrid) return;
  const term = encyclopediaSearch.value.trim().toLowerCase();
  const filter = encyclopediaFilter.value;
  const list = encyclopediaCreatures.filter((creature) => {
    const matchType = filter === 'all' || creature.type === filter;
    return matchType && matchesEncyclopediaSearch(creature, term);
  });

  encyclopediaGrid.innerHTML = '';
  if (!list.length) {
    encyclopediaGrid.innerHTML = '<div class="muted">No creatures found.</div>';
    return;
  }

  list.forEach((creature) => {
    const card = document.createElement('article');
    card.className = 'encyclopedia-card';
    card.dataset.id = creature.id;

    const img = document.createElement('img');
    if (creature.image) {
      img.src = creature.image;
      img.alt = creature.name;
    } else {
      img.alt = '';
    }

    card.innerHTML = `
      <div class="tag">${creature.type === 'slug' ? 'Sea Slug' : 'Shark'}</div>
      <h4>${creature.name}</h4>
      <p class="muted">${creature.summary || ''}</p>
    `;
    card.prepend(img);
    card.addEventListener('click', () => openModal(creature));
    encyclopediaGrid.appendChild(card);
  });
}

function updateEncyclopediaCard(creature) {
  const card = encyclopediaGrid?.querySelector(`[data-id="${creature.id}"]`);
  if (card) {
    const img = card.querySelector('img');
    if (img && creature.image) {
      img.src = creature.image;
      img.alt = creature.name;
    }
  }
  if (featuredCreature && featuredCreature.id === creature.id) {
    renderFeaturedCreature();
  }
  saveEncyclopediaCaches();
}

async function uploadImage(file) {
  const form = new FormData();
  form.append('image', file);
  const res = await fetch('/api/uploads', {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Upload failed');
  return data.url;
}

async function bootstrap() {
  if (!token) return setView(false);
  try {
    const { user } = await api('/api/me');
    me = user;
    setView(true);
    renderProfileMini();
    await loadAll();
  } catch {
    token = null;
    localStorage.removeItem('token');
    setView(false);
  }
}

async function loadAll() {
  await loadUsers();
  await loadFeed();
  await loadExplore();
  await loadNotifications();
  await loadDMUsers();
  await loadEncyclopedia();
  renderProfile();
}

async function loadUsers() {
  const data = await api('/api/users');
  users = data.users.filter((user) => user.id !== me.id);
}

async function loadFeed() {
  const data = await api(`/api/feed?scope=${feedScope.value}`);
  renderPosts(feedList, data.posts, true);
}

async function loadExplore() {
  const data = await api('/api/feed?scope=all');
  renderPosts(exploreList, data.posts, false);
  renderPeople();
}

function renderProfileMini() {
  if (!me) return;
  profileMini.innerHTML = `
    <div class="avatar">${initials(me.username)}</div>
    <div>
      <div><strong>${me.username}</strong></div>
      <div class="muted">${me.is_admin ? 'Admin' : 'Member'}</div>
    </div>
  `;
}

function renderPosts(container, posts, canDelete) {
  container.innerHTML = '';
  if (!posts.length) {
    container.innerHTML = '<div class="muted">No posts yet.</div>';
    return;
  }
  posts.forEach((post) => {
    const card = document.createElement('article');
    card.className = 'post';
    const avatar = post.avatar_url ? `<img src="${post.avatar_url}" alt="" class="avatar" />` : `<div class="avatar">${initials(post.username)}</div>`;
    const image = post.image_url ? `<img src="${post.image_url}" class="post-image" alt="" />` : '';
    const deleteBtn = canDelete && (post.user_id === me.id || me.is_admin)
      ? `<button class="ghost" data-action="delete" data-id="${post.id}">Delete</button>`
      : '';

    card.innerHTML = `
      <div class="post-header">
        <div class="post-user">
          ${avatar}
          <div>
            <div><strong>${post.username}</strong></div>
            <div class="muted">${formatDate(post.created_at)}</div>
          </div>
        </div>
        ${deleteBtn}
      </div>
      <p>${post.content}</p>
      ${image}
      <div class="post-actions">
        <button class="ghost" data-action="like" data-id="${post.id}">${post.liked ? 'Unlike' : 'Like'} (${post.like_count})</button>
        <button class="ghost" data-action="comment" data-id="${post.id}">Comment (${post.comment_count})</button>
        <button class="ghost" data-action="comments" data-id="${post.id}">Show comments</button>
      </div>
      <div class="comments" data-comments-for="${post.id}"></div>
    `;

    card.addEventListener('click', async (event) => {
      const action = event.target?.dataset?.action;
      const postId = event.target?.dataset?.id;
      if (!action || !postId) return;
      if (action === 'like') {
        await api(`/api/posts/${postId}/like`, { method: 'POST' });
        await loadFeed();
        await loadExplore();
      }
      if (action === 'comment') {
        const content = prompt('Write a comment');
        if (!content) return;
        await api(`/api/posts/${postId}/comments`, {
          method: 'POST',
          body: JSON.stringify({ content })
        });
        await loadFeed();
        await loadExplore();
      }
      if (action === 'comments') {
        const commentsWrap = card.querySelector(`[data-comments-for="${postId}"]`);
        if (!commentsWrap) return;
        const data = await api(`/api/posts/${postId}/comments`);
        commentsWrap.innerHTML = data.comments
          .map(
            (c) => `
            <div class="muted"><strong>${c.username}</strong> ${c.content}</div>
          `
          )
          .join('') || '<div class="muted">No comments yet.</div>';
      }
      if (action === 'delete') {
        await api(`/api/posts/${postId}`, { method: 'DELETE' });
        await loadFeed();
        await loadExplore();
      }
    });

    container.appendChild(card);
  });
}

function renderPeople() {
  peopleList.innerHTML = '';
  if (!users.length) {
    peopleList.innerHTML = '<div class="muted">No other users yet.</div>';
    return;
  }
  users.forEach((user) => {
    const row = document.createElement('div');
    row.className = 'person';
    row.innerHTML = `
      <div class="post-user">
        <div class="avatar">${initials(user.username)}</div>
        <div>
          <div><strong>${user.username}</strong></div>
          <div class="muted">${user.bio || 'Sea lover'}</div>
        </div>
      </div>
      <button class="ghost" data-id="${user.id}">${user.is_following ? 'Unfollow' : 'Follow'}</button>
    `;
    row.querySelector('button').addEventListener('click', async () => {
      await api(`/api/users/${user.id}/follow`, { method: 'POST' });
      await loadUsers();
      renderPeople();
    });
    peopleList.appendChild(row);
  });
}

async function loadDMUsers() {
  dmSelect.innerHTML = '';
  if (!users.length) {
    dmHint.textContent = 'No one to message yet.';
    return;
  }
  dmHint.textContent = '';
  users.forEach((user) => {
    const option = document.createElement('option');
    option.value = user.id;
    option.textContent = user.username;
    dmSelect.appendChild(option);
  });
  if (!activeDmUserId) activeDmUserId = Number(dmSelect.value);
  dmSelect.value = activeDmUserId;
  await loadDMThread();
}

async function loadDMThread() {
  if (!activeDmUserId) return;
  const data = await api(`/api/dms?with=${activeDmUserId}`);
  dmMessages.innerHTML = '';
  data.messages.forEach((message) => {
    const bubble = document.createElement('div');
    bubble.className = `dm-bubble${message.from_id === me.id ? ' me' : ''}`;
    bubble.textContent = message.content;
    dmMessages.appendChild(bubble);
  });
  dmMessages.scrollTop = dmMessages.scrollHeight;
}

async function loadNotifications() {
  const data = await api('/api/notifications');
  notificationsList.innerHTML = '';
  if (!data.notifications.length) {
    notificationsList.innerHTML = '<div class="muted">No notifications yet.</div>';
    return;
  }
  data.notifications.forEach((note) => {
    const row = document.createElement('div');
    row.className = 'notification';
    row.innerHTML = `
      <div>
        <strong>${note.actor_name}</strong> ${note.type}ed your ${note.target_type || 'profile'}
        <div class="muted">${formatDate(note.created_at)}</div>
      </div>
      <button class="ghost" data-id="${note.id}">${note.read ? 'Read' : 'Mark read'}</button>
    `;
    row.querySelector('button').addEventListener('click', async () => {
      await api(`/api/notifications/${note.id}/read`, { method: 'POST' });
      await loadNotifications();
    });
    notificationsList.appendChild(row);
  });
}

function renderProfile() {
  if (!me) return;
  profileAvatar.textContent = initials(me.username);
  profileName.textContent = me.username;
  profileMeta.textContent = me.is_admin ? 'Admin' : 'Member';
  profileBio.value = me.bio || '';
  profileAbout.value = me.about || '';
  profileAvatarUrl.value = me.avatar_url || '';
  profileCoverUrl.value = me.cover_url || '';
  profileThemeColor.value = me.theme_color || '#1f8a7a';
  profileFavoriteSlug.value = me.favorite_slug || '';
  profileFavoriteShark.value = me.favorite_shark || '';
  profileOceanRole.value = me.ocean_role || '';
  profileDiveSpot.value = me.dive_spot || '';
  profileGearText.value = me.gear || '';
  profileBucketList.value = me.bucket_list || '';

  if (profileCover) {
    profileCover.style.backgroundImage = me.cover_url ? `url(${me.cover_url})` : '';
    profileCover.style.backgroundSize = 'cover';
    profileCover.style.backgroundPosition = 'center';
    if (!me.cover_url) {
      profileCover.style.backgroundImage = '';
      profileCover.style.background = `linear-gradient(120deg, ${me.theme_color || '#1f8a7a'}, #3cc7c4)`;
    }
  }

  if (profileHero) {
    profileHero.style.borderColor = me.theme_color || '#1f8a7a';
  }

  profileBadges.innerHTML = '';
  const badgeValues = [me.ocean_role, me.dive_spot].filter(Boolean);
  badgeValues.forEach((value) => {
    const badge = document.createElement('span');
    badge.className = 'tag';
    badge.textContent = value;
    profileBadges.appendChild(badge);
  });

  profileAboutText.textContent = me.about || me.bio || 'Tell the community about your ocean story.';
  profileFavorites.innerHTML = `
    <div>Sea slug: ${me.favorite_slug || '—'}</div>
    <div>Shark: ${me.favorite_shark || '—'}</div>
  `;
  profileGear.innerHTML = `
    <div>${me.gear || 'No gear notes yet.'}</div>
    <div class="muted">Dive spot: ${me.dive_spot || '—'}</div>
  `;
  profileBucket.textContent = me.bucket_list || 'Share your ocean bucket list.';

  renderGallery();
}

async function renderGallery() {
  if (!profileGallery) return;
  const data = await api('/api/feed?scope=all');
  const mine = data.posts.filter((post) => post.user_id === me.id && post.image_url);
  profileGallery.innerHTML = '';
  if (!mine.length) {
    profileGallery.innerHTML = '<div class="muted">No photos yet. Add one with a post!</div>';
    return;
  }
  mine.forEach((post) => {
    const img = document.createElement('img');
    img.src = post.image_url;
    img.alt = 'Post image';
    profileGallery.appendChild(img);
  });
}

function switchView(view) {
  activeView = view;
  navButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.view === view));
  feedView.classList.toggle('hidden', view !== 'feed');
  exploreView.classList.toggle('hidden', view !== 'explore');
  encyclopediaView.classList.toggle('hidden', view !== 'encyclopedia');
  dmsView.classList.toggle('hidden', view !== 'dms');
  notificationsView.classList.toggle('hidden', view !== 'notifications');
  profileView.classList.toggle('hidden', view !== 'profile');

  const titles = {
    feed: ['Feed', 'Share what you love about the ocean.'],
    explore: ['Explore', 'Find new people and posts.'],
    encyclopedia: ['Encyclopedia', 'Browse the sea slug & shark field guide.'],
    dms: ['DMs', 'Private messages with sea friends.'],
    notifications: ['Notifications', 'Likes, comments, and follows.'],
    profile: ['Profile', 'Update your bio and avatar.']
  };

  viewTitle.textContent = titles[view][0];
  viewSubtitle.textContent = titles[view][1];
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 1800);
}

function openModal(creature) {
  if (!creatureModal) return;
  modalTitle.textContent = creature.name;
  modalSummary.textContent = creature.summary || '';
  modalTags.innerHTML = '';
  [creature.type === 'slug' ? 'Sea Slug' : 'Shark', creature.region, creature.habitat].forEach((tag) => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tag;
    modalTags.appendChild(span);
  });
  modalDetails.innerHTML = `
    <div class="detail-row"><span>Habitat</span><span>${creature.habitat || ''}</span></div>
    <div class="detail-row"><span>Size</span><span>${creature.size || ''}</span></div>
    <div class="detail-row"><span>Diet</span><span>${creature.diet || ''}</span></div>
    <div class="detail-row"><span>Status</span><span>${creature.conservation || ''}</span></div>
  `;
  modalFact.textContent = creature.fact ? `Fun fact: ${creature.fact}` : '';

  if (creature.image) {
    modalImage.src = creature.image;
    modalImage.alt = creature.name;
    modalImage.style.display = 'block';
  } else {
    modalImage.removeAttribute('src');
    modalImage.style.display = 'none';
  }

  const credit = encyclopediaCreditCache.get(creature.id);
  if (modalCredit) {
    if (credit?.pageUrl) {
      modalCredit.innerHTML = `Image: <a href=\"${credit.pageUrl}\" target=\"_blank\" rel=\"noopener noreferrer\">${credit.source}</a> ${credit.author ? `· ${credit.author}` : ''} ${credit.license ? `· ${credit.license}` : ''}`;
    } else if (credit?.source) {
      modalCredit.textContent = `Image: ${credit.source} ${credit.author ? `· ${credit.author}` : ''} ${credit.license ? `· ${credit.license}` : ''}`;
    } else {
      modalCredit.textContent = '';
    }
  }

  creatureModal.classList.remove('hidden');
}

function closeModal() {
  creatureModal?.classList.add('hidden');
}

signupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  setMessage(signupMsg, '');
  const form = new FormData(signupForm);
  try {
    const data = await api('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({
        username: form.get('username'),
        password: form.get('password')
      })
    });
    token = data.token;
    localStorage.setItem('token', token);
    me = data.user;
    setView(true);
    renderProfileMini();
    await loadAll();
  } catch (err) {
    setMessage(signupMsg, err.message);
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  setMessage(loginMsg, '');
  const form = new FormData(loginForm);
  try {
    const data = await api('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        username: form.get('username'),
        password: form.get('password')
      })
    });
    token = data.token;
    localStorage.setItem('token', token);
    me = data.user;
    setView(true);
    renderProfileMini();
    await loadAll();
  } catch (err) {
    setMessage(loginMsg, err.message);
  }
});

logoutBtn.addEventListener('click', async () => {
  try {
    await api('/api/auth/logout', { method: 'POST' });
  } catch {}
  token = null;
  localStorage.removeItem('token');
  setView(false);
});

postBtn.addEventListener('click', async () => {
  const content = postContent.value.trim();
  if (!content) return;
  let imageUrl = postImage.value.trim();
  if (postFile?.files?.length) {
    try {
      imageUrl = await uploadImage(postFile.files[0]);
    } catch (err) {
      showToast(err.message || 'Upload failed');
      return;
    }
  }
  await api('/api/posts', {
    method: 'POST',
    body: JSON.stringify({ content, image_url: imageUrl })
  });
  postContent.value = '';
  postImage.value = '';
  if (postFile) postFile.value = '';
  await loadFeed();
  await loadExplore();
});

feedScope.addEventListener('change', loadFeed);

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

inviteBtn.addEventListener('click', async () => {
  const link = window.location.origin;
  try {
    await navigator.clipboard.writeText(link);
    showToast('Invite link copied!');
  } catch {
    showToast(`Share this link: ${link}`);
  }
});

featuredCreatureBtn?.addEventListener('click', () => {
  if (!featuredCreature) return;
  switchView('encyclopedia');
  openModal(featuredCreature);
});

encyclopediaSearch?.addEventListener('input', renderEncyclopedia);
encyclopediaFilter?.addEventListener('change', renderEncyclopedia);

creatureModal?.addEventListener('click', (event) => {
  if (event.target === creatureModal) closeModal();
});
modalClose?.addEventListener('click', closeModal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

profileSave.addEventListener('click', async () => {
  const bio = profileBio.value.trim();
  const avatar_url = profileAvatarUrl.value.trim();
  const cover_url = profileCoverUrl.value.trim();
  const theme_color = profileThemeColor.value || '#1f8a7a';
  const favorite_slug = profileFavoriteSlug.value.trim();
  const favorite_shark = profileFavoriteShark.value.trim();
  const ocean_role = profileOceanRole.value.trim();
  const dive_spot = profileDiveSpot.value.trim();
  const gear = profileGearText.value.trim();
  const bucket_list = profileBucketList.value.trim();
  const about = profileAbout.value.trim();
  const data = await api('/api/me', {
    method: 'PATCH',
    body: JSON.stringify({
      bio,
      avatar_url,
      cover_url,
      theme_color,
      favorite_slug,
      favorite_shark,
      ocean_role,
      dive_spot,
      gear,
      bucket_list,
      about
    })
  });
  me = data.user;
  renderProfileMini();
  renderProfile();
  await loadExplore();
});

dmSelect.addEventListener('change', async () => {
  activeDmUserId = Number(dmSelect.value);
  await loadDMThread();
});

dmSend.addEventListener('click', async () => {
  const content = dmInput.value.trim();
  if (!content || !activeDmUserId) return;
  await api('/api/dms', { method: 'POST', body: JSON.stringify({ toId: activeDmUserId, content }) });
  dmInput.value = '';
  await loadDMThread();
});

bootstrap();
switchView('feed');
