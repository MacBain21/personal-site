import Link from 'next/link';

export function Monogram() {
  return (
    <Link
      href="/"
      className="font-serif text-2xl font-bold text-charcoal hover:text-accent-500 transition-colors duration-300"
      aria-label="Devin MacBain Home"
    >
      DM
    </Link>
  );
}
