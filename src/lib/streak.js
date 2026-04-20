const STREAK_KEY = "crack-track-streak";

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function getYesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function loadStreak() {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { count: 0, lastDate: null };
}

function saveStreak(data) {
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  } catch {}
}

export function getStreak() {
  const data = loadStreak();
  const today = getToday();
  const yesterday = getYesterday();

  // If last activity was before yesterday, streak is broken
  if (data.lastDate && data.lastDate !== today && data.lastDate !== yesterday) {
    return { count: 0, activeToday: false };
  }

  return {
    count: data.count,
    activeToday: data.lastDate === today,
  };
}

export function recordActivity() {
  const data = loadStreak();
  const today = getToday();
  const yesterday = getYesterday();

  if (data.lastDate === today) {
    // Already recorded today
    return data.count;
  }

  let newCount;
  if (data.lastDate === yesterday) {
    // Consecutive day
    newCount = data.count + 1;
  } else {
    // Streak broken or first time
    newCount = 1;
  }

  saveStreak({ count: newCount, lastDate: today });
  return newCount;
}
