const VIDEO_EXT = /\.(mp4|webm|ogv|mov|m4v)$/i;

/** Decide por extensión si un elemento de galería es video o imagen. */
export function isVideo(src = "") {
  return VIDEO_EXT.test(src);
}

/** Cuenta fotos y videos por separado para las insignias. */
export function countMedia(items = []) {
  const videos = items.filter((i) => isVideo(i.src)).length;
  return { photos: items.length - videos, videos, total: items.length };
}
