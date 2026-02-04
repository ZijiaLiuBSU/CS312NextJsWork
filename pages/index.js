import Head from "next/head";
import Image from "next/image";
import Nav from "../components/Nav";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Next.js Intro Activity</title>
        <meta
          name="description"
          content="Next.js intro activity pages router demo"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className={styles.page}>
        <Nav />

        <main className={styles.main}>
          <h1 className={styles.title}>Home Page</h1>
          <p className={styles.text}>
            This page uses the Next.js <b>Head</b>, <b>Image</b>, and{" "}
            <b>Link</b> components.
          </p>

          <div className={styles.imageBox}>
            <Image
              src="/campus.png"
              alt="Campus"
              width={700}
              height={450}
              priority
            />
          </div>

          <p className={styles.text}>
            Use the navigation links above to visit: SSG, SSR, dynamic routes,
            and the API route.
          </p>
        </main>
      </div>
    </>
  );
}
