import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NF() { return <section className="s"><div className="wrap"><h1>Page not found</h1><Link className="btn" href="/">Back to home</Link></div></section>; }
