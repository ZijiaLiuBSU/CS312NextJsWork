import Head from "next/head";
import { useRouter } from "next/router";
import Nav from "../../components/Nav";

export async function getStaticPaths() {
  return {
    paths: [
      { params: { id: "1" } },
      { params: { id: "2" } },
    ],
    fallback: false,
  };
}

export async function getStaticProps(context) {
  const { id } = context.params;

  const posts = {
    "1": {
      title: "Post 1",
      body: "This is the content for Post 1. This page is generated with a dynamic route.",
    },
    "2": {
      title: "Post 2",
      body: "This is the content for Post 2. This page is generated with a dynamic route.",
    },
  };

  return {
    props: {
      id,
      post: posts[id],
      buildTime: new Date().toLocaleString(),
    },
  };
}

export default function PostPage({ id, post, buildTime }) {
  const router = useRouter();

  if (router.isFallback) {
    return (
      <main style={{ padding: "24px" }}>
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <>
      <Head>
        <title>{post.title} | Next.js Intro</title>
        <meta name="description" content="Dynamic route page" />
      </Head>

      <Nav />

      <main style={{ padding: "24px" }}>
        <h1>{post.title}</h1>
        <p>
          Dynamic route ID: <strong>{id}</strong>
        </p>
        <p>{post.body}</p>
        <p>
          Build time: <strong>{buildTime}</strong>
        </p>
      </main>
    </>
  );
}
