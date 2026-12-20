import { Ship } from './HeroSection'

export function Nav(){
 return <header className="marquee">
  <a href="#top" className="logo"><Ship/>AV ARCADE</a>
  <nav><a href="#about">About</a><a href="#work">Projects</a><a href="#stack">Stack</a><a href="#credentials">Credentials</a><a href="#contact">Contact</a></nav>
  <a className="github" href="https://github.com/beep-anjero">GitHub ↗</a>
 </header>
}
