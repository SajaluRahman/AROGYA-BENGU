/* ============================================================
   storage.js – Centralized localStorage abstraction for Arogya
   ============================================================ */

const Storage = (() => {
  /* ---------- Helpers ---------- */
  const _get = (key) => {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : null;
    } catch { return null; }
  };
  const _set = (key, val) => localStorage.setItem(key, JSON.stringify(val));
  const _remove = (key) => localStorage.removeItem(key);

  /* ---------- Current User Profile ---------- */
  const getProfile = () => _get('arogya_profile');
  const saveProfile = (profile) => _set('arogya_profile', profile);
  const clearProfile = () => _remove('arogya_profile');

  const requireProfile = () => {
    const profile = getProfile();
    if (!profile) {
      window.location.href = 'onboarding.html';
      return null;
    }
    return profile;
  };

  /* ---------- Chat History ---------- */
  const getChatHistory = () => _get('arogya_chat') || [];
  const saveChatHistory = (msgs) => _set('arogya_chat', msgs);
  const clearChatHistory = () => _remove('arogya_chat');

  /* ---------- Weight History ---------- */
  const getWeightHistory = () => _get('arogya_weight') || [];
  const addWeight = (entry) => {
    const history = getWeightHistory();
    history.push(entry);
    _set('arogya_weight', history);
  };

  /* ---------- Meal Plan ---------- */
  const getMealPlan = () => _get('arogya_meal_plan');
  const saveMealPlan = (plan) => _set('arogya_meal_plan', plan);

  /* ---------- Export / Delete ---------- */
  const exportAll = () => {
    return {
      profile: getProfile(),
      chat: getChatHistory(),
      weight: getWeightHistory(),
      mealPlan: getMealPlan(),
      exportedAt: new Date().toISOString()
    };
  };

  const deleteAccount = () => {
    clearProfile();
    clearChatHistory();
    _remove('arogya_weight');
    _remove('arogya_meal_plan');
  };

  /* ---------- Public API ---------- */
  return {
    getProfile, saveProfile, clearProfile, requireProfile,
    getChatHistory, saveChatHistory, clearChatHistory,
    getWeightHistory, addWeight,
    getMealPlan, saveMealPlan,
    exportAll, deleteAccount
  };
})();

