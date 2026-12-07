/* ============================================================
   storage.js – MongoDB REST API storage for Arogya
   No localStorage or device storage is used.
   ============================================================ */

const Storage = (() => {
  // Replace with your live Render URL after deploying backend/ (e.g. 'https://arogya-api.onrender.com/api')
  const RENDER_API_URL = 'https://your-arogya-backend.onrender.com/api';
  const isLocal = typeof window !== 'undefined' && window.location &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:');
  const API_BASE = isLocal ? 'http://localhost:5000/api' : RENDER_API_URL;

  // In-memory cache for the current page session (populated from MongoDB)
  let _cache = {
    profile: null,
    weightHistory: [],
    chatHistory: [],
    mealPlan: null
  };

  const _request = async (method, endpoint, body) => {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      throw new Error(json.error || `API request failed (${res.status})`);
    }
    return json;
  };

  /* ---------- Load all data from MongoDB ---------- */
  const init = async () => {
    try {
      const json = await _request('GET', '/data');
      if (json.data) {
        _cache.profile = json.data.profile || null;
        _cache.weightHistory = Array.isArray(json.data.weightHistory) ? json.data.weightHistory : [];
        _cache.chatHistory = Array.isArray(json.data.chatHistory) ? json.data.chatHistory : [];
        _cache.mealPlan = json.data.mealPlan || null;
      } else {
        _cache = { profile: null, weightHistory: [], chatHistory: [], mealPlan: null };
      }
      return _cache;
    } catch (err) {
      console.error('[Arogya] Failed to load data from MongoDB:', err.message);
      return _cache;
    }
  };

  /* ---------- Profile ---------- */
  const getProfile = () => _cache.profile;

  const saveProfile = async (profile) => {
    _cache.profile = profile;
    await _request('PUT', '/profile', profile);
  };

  const clearProfile = () => {
    _cache.profile = null;
  };

  const requireProfile = async () => {
    await init();
    if (!_cache.profile) {
      window.location.href = 'onboarding.html';
      return null;
    }
    return _cache.profile;
  };

  /* ---------- Chat History ---------- */
  const getChatHistory = () => _cache.chatHistory || [];

  const saveChatHistory = async (msgs) => {
    _cache.chatHistory = msgs;
    await _request('PUT', '/chat', { messages: msgs });
  };

  const clearChatHistory = async () => {
    _cache.chatHistory = [];
    await _request('DELETE', '/chat');
  };

  /* ---------- Weight History ---------- */
  const getWeightHistory = () => _cache.weightHistory || [];

  const addWeight = async (entry) => {
    _cache.weightHistory.push(entry);
    await _request('POST', '/weight', entry);
  };

  /* ---------- Meal Plan ---------- */
  const getMealPlan = () => _cache.mealPlan;

  const saveMealPlan = async (plan) => {
    _cache.mealPlan = plan;
    await _request('PUT', '/meals', plan);
  };

  /* ---------- Export / Delete ---------- */
  const exportAll = () => ({
    profile: _cache.profile,
    chat: _cache.chatHistory,
    weight: _cache.weightHistory,
    mealPlan: _cache.mealPlan,
    exportedAt: new Date().toISOString()
  });

  const deleteAccount = async () => {
    _cache = { profile: null, weightHistory: [], chatHistory: [], mealPlan: null };
    await _request('DELETE', '/data');
  };

  return {
    init,
    getProfile, saveProfile, clearProfile, requireProfile,
    getChatHistory, saveChatHistory, clearChatHistory,
    getWeightHistory, addWeight,
    getMealPlan, saveMealPlan,
    exportAll, deleteAccount
  };
})();
