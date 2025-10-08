import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">RL Fit Pro</div>
        <div className="links">
          <Link href="/dashboard">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}
