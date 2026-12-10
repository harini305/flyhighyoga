import Link from 'next/link';

export const metadata = { title: 'Page not found — Fly High Yoga' };

export default function NotFound() {
  return (
    <main className="nf">
      <div>
        <span className="logo" style={{ height: 40, margin: '0 auto 28px', color: 'var(--white)' }} />
        <h1>This page flew away</h1>
        <p>The page you were looking for is not here any more. Everything FlyHighYoga now lives on one page.</p>
        <Link href="/" prefetch={false} className="btn btn--lime">Back to FlyHighYoga</Link>
      </div>
    </main>
  );
}
