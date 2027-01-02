import type { ComponentProps } from 'react';

/** Photos for which the site ships both an AVIF and a WebP copy. */
export function WebPhoto({ src, ...props }: ComponentProps<'img'>) {
  const image = <img src={src} decoding="async" {...props} />;
  if (!src?.startsWith('/assets/web/') || !src.endsWith('.webp')) return image;
  return (
    <picture className="block">
      <source type="image/avif" srcSet={src.replace(/\.webp$/, '.avif')} />
      {image}
    </picture>
  );
}
