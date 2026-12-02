const player = document.querySelector('#rollout');
const title = document.querySelector('#task-name');
const clips = document.querySelectorAll('.filmstrip a');

for (const clip of clips) {
  clip.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    if (!clip.hasAttribute('aria-current')) {
      document.querySelector('.filmstrip [aria-current]').removeAttribute('aria-current');
      clip.setAttribute('aria-current', 'true');
      const task = clip.querySelector('span').textContent;
      player.poster = clip.querySelector('img').src;
      player.src = clip.href;
      player.setAttribute('aria-label', task + ' rollout');
      title.textContent = task;
    }
    // Native controls remain available if playback requires a second user gesture.
    player.play().catch(() => {});
  });
}
