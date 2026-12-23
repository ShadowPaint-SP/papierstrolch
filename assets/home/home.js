(() => {
  const reels = document.querySelector('.reels');
  // Keep the syllables short enough for three equally wide reels.
  const words = WORD_SOURCE.trim().split(/\s+/).filter(word => /^[^-]{1,3}-[^-]{1,3}-[^-]{1,3}$/.test(word));
  let previous = words.indexOf('To-ma-te');

  document.querySelector('.machine button').addEventListener('click', () => {
    const offset = 1 + Math.floor(Math.random() * (words.length - 1));
    previous = (previous + offset) % words.length;
    const syllables = words[previous].split('-').map(part => {
      const span = document.createElement('span');
      span.className = 'spinning';
      span.textContent = part;
      return span;
    });
    reels.replaceChildren(...syllables);
  });
})();
