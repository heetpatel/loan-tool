import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="sub">This page does not exist. Try one of these instead.</p>
      <div className="sec btns" style={{ justifyContent: 'flex-start' }}>
        <Link className="btn" href="/find">Find your loan match</Link>
        <Link className="btn g" href="/">Home</Link>
      </div>
    </>
  );
}
