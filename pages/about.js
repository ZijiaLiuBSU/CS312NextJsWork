import Head from "next/head";
import Nav from "../components/Nav";

export async function getStaticProps() {
  return {
    props: {
      buildTime: new Date().toLocaleString(),
    },
  };
}

export default function About({ buildTime }) {
  return (
    <>
      <Head>
        <title>About | Next.js Intro</title>
        <meta name="description" content="About page using SSG" />
      </Head>

      <Nav />

      <main style={{ padding: "24px" }}>
        <h1>About Page (SSG)</h1>
        <p>
          This page is generated using <strong>Static Site Generation (SSG)</strong>.
        </p>
        <p>
          Build time: <strong>{buildTime}</strong>
        </p>
      </main>
    </>
  );
}
