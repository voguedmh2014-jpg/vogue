/**
 * Resolves when an image's pixels are ready to paint (loaded and decoded).
 * Falls back on error or a timeout so a reveal can never stay hidden forever.
 */
export function whenImageReady(img: HTMLImageElement | null): Promise<void> {
  if (!img) return Promise.resolve();

  const timeoutMs = 3000;
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      img.removeEventListener('load', finish);
      img.removeEventListener('error', finish);
      window.clearTimeout(timer);
      resolve();
    };

    const timer = window.setTimeout(finish, timeoutMs);
    img.addEventListener('load', finish, { once: true });
    img.addEventListener('error', finish, { once: true });

    if (typeof img.decode === 'function') {
      void img
        .decode()
        .catch(() => undefined)
        .then(finish);
    } else if (img.complete) {
      finish();
    }
  });
}

/** Resolves when every image inside an element is ready to paint. */
export function whenContentsReady(el: HTMLElement): Promise<void> {
  const images = Array.from(el.querySelectorAll('img'));
  return Promise.all(images.map(whenImageReady)).then(() => undefined);
}
