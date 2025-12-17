const KEY = "mindmate_chat_titles";

export function loadTitles() {
  return JSON.parse(localStorage.getItem(KEY) || "{}");
}

export function saveTitles(titles: Record<number, string>) {
  localStorage.setItem(KEY, JSON.stringify(titles));
}

export function setTitle(sessionId: number, title: string) {
  const titles = loadTitles();
  titles[sessionId] = title;
  saveTitles(titles);
}

export function getTitle(sessionId: number) {
  const titles = loadTitles();
  return titles[sessionId] || `New Chat ${sessionId}`;
}
