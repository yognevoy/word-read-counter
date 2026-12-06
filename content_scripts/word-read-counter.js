const WORDS_PER_MINUTE = 200;

browser.runtime.onMessage.addListener((message) => {
  if (message.action === "getStats") {
    return Promise.resolve(getStats());
  }
});

function getStats() {
  const selection = window.getSelection().toString().trim();
  const source = selection.length > 0 ? selection : document.body.innerText;
  const text = source.trim();

  const words = text.length > 0 ? text.split(/\s+/).length : 0;
  const characters = text.length;
  const readSeconds = words > 0 ? Math.max(1, Math.round((words / WORDS_PER_MINUTE) * 60)) : 0;

  return {
    words,
    characters,
    readSeconds,
    isSelection: selection.length > 0
  };
}
