// What content/youtube.js works out from an address, a set of downloads or a
// title. Pure functions in a classic script (content scripts can't be
// modules): it leaves `MeTubePageModel` on globalThis, and the tests load it.

(() => {
  const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
  // Marks this extension puts in front of a title: "↓ 42 % · ", "✓ ".
  const TITLE_MARK_RE = /^(?:↓ [^·]{1,8} · |✓ )/;

  /** Video ID of a YouTube watch or Shorts address (absolute or relative), else null. */
  function videoIdOf(href, base = 'https://www.youtube.com/') {
    let url;
    try {
      url = new URL(href, base);
    } catch {
      return null;
    }
    if (!/(^|\.)youtube\.com$/.test(url.hostname)) return null;
    const [first, second] = url.pathname.split('/').filter(Boolean);
    const id = first === 'watch' ? url.searchParams.get('v') : first === 'shorts' ? second : null;
    return id && VIDEO_ID_RE.test(id) ? id : null;
  }

  /** The video being watched on this page: /watch only, where the player works. */
  function watchedId(href) {
    const id = videoIdOf(href);
    return id && new URL(href).pathname === '/watch' ? id : null;
  }

  /** Big enough to be a video's picture, not an avatar or a line of text. */
  function isThumbnail({ width, height }) {
    return width >= 120 && height >= 66;
  }

  /**
   * What a button shows for a video: what just happened here first (sending,
   * sent, refused), then where MeTube says it stands.
   */
  function phaseOf(video, local) {
    if (local) return { phase: local.phase, error: local.error ?? '' };
    if (video?.state === 'active' || video?.state === 'pending') return { phase: 'active', percent: video.percent };
    return { phase: video?.state === 'finished' ? 'finished' : 'idle' };
  }

  /**
   * The mark for the tab's title: the watched video's progress, else the
   * average of what was started from this tab.
   * @param {object[]} running  videos in progress ({percent})
   * @returns {{percent: number|null}|null}
   */
  function titleProgress(watched, running) {
    const isRunning = (video) => video?.state === 'active' || video?.state === 'pending';
    if (isRunning(watched)) return { percent: watched.percent };
    const known = running.filter(isRunning);
    if (!known.length) return null;
    const percents = known.map((video) => video.percent).filter((percent) => percent !== null);
    if (!percents.length) return { percent: null };
    // A download whose size isn't known yet counts as not begun.
    return { percent: percents.reduce((sum, percent) => sum + percent, 0) / known.length };
  }

  /** The page's own title, without a mark left by this extension. */
  function withoutMark(title) {
    return String(title).replace(TITLE_MARK_RE, '');
  }

  globalThis.MeTubePageModel = { videoIdOf, watchedId, isThumbnail, phaseOf, titleProgress, withoutMark };
})();
