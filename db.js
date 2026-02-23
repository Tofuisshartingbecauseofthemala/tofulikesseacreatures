import fs from 'fs';
import path from 'path';

const DB_PATH = path.resolve('sea_creatures.json');

const emptyData = {
  users: [],
  posts: [],
  post_likes: [],
  comments: [],
  follows: [],
  messages: [],
  notifications: []
};

function load() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(emptyData, null, 2));
    return JSON.parse(JSON.stringify(emptyData));
  }
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch {
    fs.writeFileSync(DB_PATH, JSON.stringify(emptyData, null, 2));
    return JSON.parse(JSON.stringify(emptyData));
  }
}

let data = load();

function save() {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function nextId(list) {
  return list.length ? Math.max(...list.map((item) => item.id)) + 1 : 1;
}

export function getUserByUsername(username) {
  return data.users.find((u) => u.username === username) || null;
}

export function getUserById(id) {
  return data.users.find((u) => u.id === id) || null;
}

export function listUsers() {
  return data.users.slice().sort((a, b) => a.username.localeCompare(b.username));
}

export function createUser({ username, password_hash, is_admin }) {
  const user = {
    id: nextId(data.users),
    username,
    password_hash,
    bio: '',
    avatar_url: '',
    cover_url: '',
    theme_color: '#1f8a7a',
    favorite_slug: '',
    favorite_shark: '',
    ocean_role: '',
    dive_spot: '',
    bucket_list: '',
    gear: '',
    about: '',
    is_admin: is_admin ? 1 : 0,
    created_at: new Date().toISOString()
  };
  data.users.push(user);
  save();
  return user;
}

export function updateUser(id, updates) {
  const user = getUserById(id);
  if (!user) return null;
  Object.assign(user, updates);
  save();
  return user;
}

export function createPost({ user_id, content, image_url }) {
  const post = {
    id: nextId(data.posts),
    user_id,
    content,
    image_url: image_url || '',
    created_at: new Date().toISOString(),
    deleted: 0
  };
  data.posts.push(post);
  save();
  return post;
}

export function listPosts() {
  return data.posts.filter((p) => !p.deleted).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export function getPostById(id) {
  return data.posts.find((p) => p.id === id) || null;
}

export function deletePost(id) {
  const post = getPostById(id);
  if (!post) return null;
  post.deleted = 1;
  save();
  return post;
}

export function toggleLike(user_id, post_id) {
  const idx = data.post_likes.findIndex((l) => l.user_id === user_id && l.post_id === post_id);
  if (idx !== -1) {
    data.post_likes.splice(idx, 1);
    save();
    return false;
  }
  data.post_likes.push({ user_id, post_id, created_at: new Date().toISOString() });
  save();
  return true;
}

export function countLikes(post_id) {
  return data.post_likes.filter((l) => l.post_id === post_id).length;
}

export function hasLiked(user_id, post_id) {
  return data.post_likes.some((l) => l.user_id === user_id && l.post_id === post_id);
}

export function listComments(post_id) {
  return data.comments
    .filter((c) => c.post_id === post_id)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

export function createComment({ post_id, user_id, content }) {
  const comment = {
    id: nextId(data.comments),
    post_id,
    user_id,
    content,
    created_at: new Date().toISOString()
  };
  data.comments.push(comment);
  save();
  return comment;
}

export function isFollowing(follower_id, following_id) {
  return data.follows.some((f) => f.follower_id === follower_id && f.following_id === following_id);
}

export function toggleFollow(follower_id, following_id) {
  const idx = data.follows.findIndex((f) => f.follower_id === follower_id && f.following_id === following_id);
  if (idx !== -1) {
    data.follows.splice(idx, 1);
    save();
    return false;
  }
  data.follows.push({ follower_id, following_id, created_at: new Date().toISOString() });
  save();
  return true;
}

export function listFollowingIds(follower_id) {
  return data.follows.filter((f) => f.follower_id === follower_id).map((f) => f.following_id);
}

export function createMessage({ from_id, to_id, content }) {
  const message = {
    id: nextId(data.messages),
    from_id,
    to_id,
    content,
    created_at: new Date().toISOString()
  };
  data.messages.push(message);
  save();
  return message;
}

export function listMessagesBetween(a, b) {
  return data.messages
    .filter((m) => (m.from_id === a && m.to_id === b) || (m.from_id === b && m.to_id === a))
    .sort((x, y) => new Date(x.created_at) - new Date(y.created_at));
}

export function createNotification({ user_id, actor_id, type, target_type = '', target_id = null }) {
  const note = {
    id: nextId(data.notifications),
    user_id,
    actor_id,
    type,
    target_type,
    target_id,
    created_at: new Date().toISOString(),
    read: 0
  };
  data.notifications.push(note);
  save();
  return note;
}

export function listNotifications(user_id) {
  return data.notifications
    .filter((n) => n.user_id === user_id)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export function markNotificationRead(id, user_id) {
  const note = data.notifications.find((n) => n.id === id && n.user_id === user_id);
  if (!note) return null;
  note.read = 1;
  save();
  return note;
}

export function isFirstUser() {
  return data.users.length === 0;
}

export function reload() {
  data = load();
}
