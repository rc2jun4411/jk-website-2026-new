import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="nav">
      <ul>
        <li><Link href="/">WebSite</Link></li>
        <li><Link href="/">TOP</Link></li>
        <li><Link href="/contact">CONTACT</Link></li>
        <li><Link href="/projects">Projects</Link></li>
      </ul>
    </nav>
  );
}
