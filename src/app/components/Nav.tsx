import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Ship } from './HeroSection';

export function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="marquee" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <a href="#top" className="logo" onClick={() => setOpen(false)}><Ship />AV ARCADE</a>
      <a className="github" href="https://github.com/beep-anjero">GitHub &#8599;</a>
      <button className="menu-toggle" ref={toggle} aria-label="Section menu"
        aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="sections" aria-label="Mobile sections" hidden={!open} onClick={() => setOpen(false)}>
        <a href="#about">About</a>
        <a href="#work">Projects</a>
        <a href="#stack">Stack</a>
        <a href="#credentials">Credentials</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
