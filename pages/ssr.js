import Head from "next/head";
import Nav from "../components/Nav";

export async function getServerSideProps() {
  return {
    props: {
      requestTime: new Date().toLocaleString(),
    },
  };
}

export default function SSR({ requestTime }) {
  return (
    <>
      <Head>
        <title>SSR Page | Next.js Intro</title>
        <meta name="description" content="SSR page using getServerSideProps" />
      </Head>

      <Nav />

      <main style={{ padding: "24px" }}>
        <h1>SSR Page</h1>
        <p>
          This page is generated using <strong>Server-Side Rendering (SSR)</strong>.
        </p>
        <p>
          Request time: <strong>{requestTime}</strong>
        </p>
      </main>
    </>
  );
}
