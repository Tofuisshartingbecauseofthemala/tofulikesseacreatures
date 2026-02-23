import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import {
  getUserByUsername,
  getUserById,
  listUsers,
  createUser,
  updateUser,
  createPost,
  listPosts,
  getPostById,
  deletePost,
  toggleLike,
  countLikes,
  hasLiked,
  listComments,
  createComment,
  isFollowing,
  toggleFollow,
  listFollowingIds,
  createMessage,
  listMessagesBetween,
  createNotification,
  listNotifications,
  markNotificationRead,
  isFirstUser
} from './db.js';

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'tofu-sea-secret';

app.use(express.json());
app.use(express.static('public'));

const uploadDir = path.resolve('public/uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    const unique = `${Date.now()}_${Math.round(Math.random() * 1e9)}_${safe}`;
    cb(null, unique);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) return cb(new Error('Only image uploads allowed'));
    cb(null, true);
  }
});

function signToken(user) {
  return jwt.sign({ id: user.id, username: user.username, is_admin: !!user.is_admin }, JWT_SECRET, {
    expiresIn: '7d'
  });
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

app.post('/api/auth/signup', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  if (password.length < 4) return res.status(400).json({ error: 'Password must be at least 4 characters' });
  if (getUserByUsername(username)) return res.status(400).json({ error: 'Username already taken' });

  const user = createUser({
    username,
    password_hash: bcrypt.hashSync(password, 10),
    is_admin: isFirstUser()
  });

  if (user.is_admin) {
    seedStarterPosts(user);
  }

  const token = signToken(user);
  res.json({ token, user: sanitizeUser(user) });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  const user = getUserByUsername(username);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }
  const token = signToken(user);
  res.json({ token, user: sanitizeUser(user) });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ ok: true });
});

app.post('/api/uploads', authMiddleware, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ url: `/uploads/${req.file.filename}` });
});

app.get('/api/me', authMiddleware, (req, res) => {
  const user = getUserById(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user: sanitizeUser(user) });
});

app.patch('/api/me', authMiddleware, (req, res) => {
  const {
    bio = '',
    avatar_url = '',
    cover_url = '',
    theme_color = '#1f8a7a',
    favorite_slug = '',
    favorite_shark = '',
    ocean_role = '',
    dive_spot = '',
    bucket_list = '',
    gear = '',
    about = ''
  } = req.body || {};
  const user = updateUser(req.user.id, {
    bio,
    avatar_url,
    cover_url,
    theme_color,
    favorite_slug,
    favorite_shark,
    ocean_role,
    dive_spot,
    bucket_list,
    gear,
    about
  });
  res.json({ user: sanitizeUser(user) });
});

app.get('/api/users', authMiddleware, (req, res) => {
  const users = listUsers().map((user) => ({
    ...sanitizeUser(user),
    is_following: isFollowing(req.user.id, user.id)
  }));
  res.json({ users });
});

app.post('/api/users/:id/follow', authMiddleware, (req, res) => {
  const targetId = Number(req.params.id);
  if (targetId === req.user.id) return res.status(400).json({ error: 'Cannot follow yourself' });
  const following = toggleFollow(req.user.id, targetId);
  if (following) {
    createNotification({ user_id: targetId, actor_id: req.user.id, type: 'follow', target_type: 'user', target_id: targetId });
  }
  res.json({ following });
});

app.get('/api/feed', authMiddleware, (req, res) => {
  const scope = req.query.scope || 'all';
  const following = scope === 'following' ? new Set(listFollowingIds(req.user.id).concat(req.user.id)) : null;

  const posts = listPosts()
    .filter((post) => (following ? following.has(post.user_id) : true))
    .map((post) => enrichPost(post, req.user.id));

  res.json({ posts });
});

app.post('/api/posts', authMiddleware, (req, res) => {
  const { content, image_url = '' } = req.body || {};
  if (!content) return res.status(400).json({ error: 'Post content required' });
  const post = createPost({ user_id: req.user.id, content, image_url });
  res.json({ post: enrichPost(post, req.user.id) });
});

app.delete('/api/posts/:id', authMiddleware, (req, res) => {
  const postId = Number(req.params.id);
  const post = getPostById(postId);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  if (post.user_id !== req.user.id && !req.user.is_admin) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  deletePost(postId);
  res.json({ ok: true });
});

app.post('/api/posts/:id/like', authMiddleware, (req, res) => {
  const postId = Number(req.params.id);
  const liked = toggleLike(req.user.id, postId);
  const post = getPostById(postId);
  if (liked && post && post.user_id !== req.user.id) {
    createNotification({ user_id: post.user_id, actor_id: req.user.id, type: 'like', target_type: 'post', target_id: postId });
  }
  res.json({ liked });
});

app.get('/api/posts/:id/comments', authMiddleware, (req, res) => {
  const postId = Number(req.params.id);
  const comments = listComments(postId).map((comment) => ({
    ...comment,
    username: getUserById(comment.user_id)?.username || 'Unknown',
    avatar_url: getUserById(comment.user_id)?.avatar_url || ''
  }));
  res.json({ comments });
});

app.post('/api/posts/:id/comments', authMiddleware, (req, res) => {
  const postId = Number(req.params.id);
  const { content } = req.body || {};
  if (!content) return res.status(400).json({ error: 'Comment required' });
  const comment = createComment({ post_id: postId, user_id: req.user.id, content });
  const post = getPostById(postId);
  if (post && post.user_id !== req.user.id) {
    createNotification({ user_id: post.user_id, actor_id: req.user.id, type: 'comment', target_type: 'post', target_id: postId });
  }
  res.json({ comment: { ...comment, username: req.user.username, avatar_url: getUserById(req.user.id)?.avatar_url || '' } });
});

app.get('/api/notifications', authMiddleware, (req, res) => {
  const notifications = listNotifications(req.user.id).map((note) => ({
    ...note,
    actor_name: getUserById(note.actor_id)?.username || 'Someone'
  }));
  res.json({ notifications });
});

app.post('/api/notifications/:id/read', authMiddleware, (req, res) => {
  const notificationId = Number(req.params.id);
  markNotificationRead(notificationId, req.user.id);
  res.json({ ok: true });
});

app.get('/api/dms', authMiddleware, (req, res) => {
  const withId = Number(req.query.with);
  if (!withId) return res.status(400).json({ error: 'Missing with param' });
  const messages = listMessagesBetween(req.user.id, withId).map((message) => ({
    ...message,
    from_name: getUserById(message.from_id)?.username || 'Unknown',
    to_name: getUserById(message.to_id)?.username || 'Unknown'
  }));
  res.json({ messages });
});

app.post('/api/dms', authMiddleware, (req, res) => {
  const { toId, content } = req.body || {};
  if (!toId || !content) return res.status(400).json({ error: 'toId and content required' });
  const message = createMessage({ from_id: req.user.id, to_id: Number(toId), content });
  createNotification({ user_id: Number(toId), actor_id: req.user.id, type: 'dm', target_type: 'dm', target_id: message.id });
  res.json({ message });
});

function enrichPost(post, viewerId) {
  const user = getUserById(post.user_id);
  return {
    ...post,
    username: user?.username || 'Unknown',
    avatar_url: user?.avatar_url || '',
    like_count: countLikes(post.id),
    comment_count: listComments(post.id).length,
    liked: hasLiked(viewerId, post.id)
  };
}

function sanitizeUser(user) {
  return {
    id: user.id,
    username: user.username,
    bio: user.bio,
    avatar_url: user.avatar_url,
    cover_url: user.cover_url || '',
    theme_color: user.theme_color || '#1f8a7a',
    favorite_slug: user.favorite_slug || '',
    favorite_shark: user.favorite_shark || '',
    ocean_role: user.ocean_role || '',
    dive_spot: user.dive_spot || '',
    bucket_list: user.bucket_list || '',
    gear: user.gear || '',
    about: user.about || '',
    is_admin: !!user.is_admin,
    created_at: user.created_at
  };
}

function seedStarterPosts(user) {
  if (listPosts().length) return;
  createPost({
    user_id: user.id,
    content: 'Welcome to Sea Lovers! Share your favorite nudibranch, shark, or ocean fact.',
    image_url: ''
  });
  createPost({
    user_id: user.id,
    content: 'Tip: Post an image URL to show off your latest dive photos.',
    image_url: ''
  });
  createPost({
    user_id: user.id,
    content: 'Introduce yourself in the feed and follow other ocean friends!',
    image_url: ''
  });
}

app.listen(PORT, () => {
  console.log(`Sea lovers social running on http://localhost:${PORT}`);
});
