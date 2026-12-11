export default function decorate(block) {
  const link = block.querySelector('a');

  if (!link) return;

  const url = new URL(link.href);
  let videoId = '';

  if (url.hostname.includes('youtube.com')) {
    videoId = url.searchParams.get('v');

    if (!videoId && url.pathname.startsWith('/shorts/')) {
      const [, , shortsId] = url.pathname.split('/');
      videoId = shortsId;
    }
  } else if (url.hostname === 'youtu.be') {
    videoId = url.pathname.slice(1);
  }

  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return;

  const iframe = document.createElement('iframe');

  iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
  iframe.title = 'YouTube video player';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';

  block.replaceChildren(iframe);
}
