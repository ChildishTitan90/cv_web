import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../data/profile.js';
import Icon from './Icon.jsx';

const AUTO_ADVANCE_MS = 6000;

export default function ProjectGallery({ images, title }) {
  const galleryRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const hasMultiple = images.length > 1;
  const currentIndex = images.length ? current % images.length : 0;
  const isRotating = hasMultiple && isPlaying && inView && pageVisible && !hovered && !focused;

  useEffect(() => {
    if (!hasMultiple) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncVisibility = () => setPageVisible(document.visibilityState === 'visible');
    const respectReducedMotion = (event) => { if (event.matches) setIsPlaying(false); };
    setIsPlaying(!preference.matches);
    syncVisibility();

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .3 });
    if (galleryRef.current) observer.observe(galleryRef.current);
    preference.addEventListener('change', respectReducedMotion);
    document.addEventListener('visibilitychange', syncVisibility);

    return () => {
      observer.disconnect();
      preference.removeEventListener('change', respectReducedMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, [hasMultiple]);

  useEffect(() => {
    if (!hasMultiple || !inView) return;
    const nextImage = new window.Image();
    nextImage.src = assetUrl(images[(currentIndex + 1) % images.length].src);
  }, [images, currentIndex, hasMultiple, inView]);

  useEffect(() => {
    if (!isRotating) return;
    const timer = window.setTimeout(() => {
      setCurrent((index) => (index + 1) % images.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [isRotating, currentIndex, images.length]);

  if (!images.length) return null;
  const image = images[currentIndex];
  const move = (step) => setCurrent((index) => (index + step + images.length) % images.length);

  return (
    <div
      ref={galleryRef}
      className="project-gallery"
      role="group"
      aria-label={`Capturas: ${title}`}
      data-autoplay={isRotating ? 'running' : 'paused'}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (hasMultiple && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <figure>
        <a
          className="gallery-image-link"
          href={assetUrl(image.src)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ampliar: ${image.caption} (abre otra pestaña)`}
        >
          <img src={assetUrl(image.src)} alt={image.alt} width="1902" height="1070" loading="lazy" decoding="async" />
          <span className="image-action"><Icon name="external" />Ampliar captura</span>
        </a>
        <figcaption aria-live={isRotating ? 'off' : 'polite'} aria-atomic="true">
          {image.caption}<span>{currentIndex + 1} / {images.length}</span>
        </figcaption>
      </figure>
      {hasMultiple && <div className="gallery-controls">
        <button type="button" className="icon-button" onClick={() => move(-1)} aria-label={`Captura anterior de ${title}`}><Icon name="chevronLeft" /></button>
        <div className="gallery-tabs">
          {images.map((item, index) => <button key={item.src} type="button" aria-pressed={index === currentIndex} aria-label={`Mostrar ${item.caption.toLowerCase()} de ${title}`} onClick={() => setCurrent(index)}><span aria-hidden="true" /></button>)}
        </div>
        <button type="button" className="icon-button" onClick={() => move(1)} aria-label={`Captura siguiente de ${title}`}><Icon name="chevronRight" /></button>
        <button
          type="button"
          className="gallery-playback"
          aria-label={`${isPlaying ? 'Pausar' : 'Activar'} avance automático de ${title}`}
          onClick={() => setIsPlaying((playing) => !playing)}
        >
          <Icon name={isPlaying ? 'pause' : 'play'} />
          {isPlaying ? 'Pausar' : 'Reproducir'}
        </button>
      </div>}
    </div>
  );
}
