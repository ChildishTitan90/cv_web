import { useEffect, useState } from 'react';
import { navigation } from '../data/profile.js';
import Icon from './Icon.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    let frame = 0;
    const updateActive = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd
        ? sections.at(-1)
        : sections.filter((section) => section.getBoundingClientRect().top <= Math.min(window.innerHeight * .35, 180)).at(-1);
      setActive(current?.id === 'sobre-mi' ? '' : (current?.id ?? ''));
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => { frame = 0; updateActive(); });
    };
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    updateActive();
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 760px)');
    const closeOnDesktop = (event) => { if (event.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#sobre-mi" onClick={closeMenu} aria-label="Víctor Hernández, inicio">
          <span className="brand-mark" aria-hidden="true">vh.</span>
          <span>Víctor Hernández</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="main-navigation" className={`main-navigation ${open ? 'is-open' : ''}`} aria-label="Navegación principal" onKeyDown={(event) => { if (event.key === 'Escape') { closeMenu(); event.currentTarget.previousElementSibling.focus(); } }}>
          {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={closeMenu}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
