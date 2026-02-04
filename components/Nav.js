import Link from "next/link";
import styles from "../styles/Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <Link href="/">Home</Link>
      <Link href="/about">About (SSG)</Link>
      <Link href="/ssr">SSR Page</Link>
      <Link href="/posts/1">Post 1</Link>
      <Link href="/posts/2">Post 2</Link>
      <Link href="/api/info">API</Link>
    </nav>
  );
}
