import { Fragment } from "react";
import Head from "next/head";
import AllPosts from "../../components/posts/all-posts";
import { getAllPosts } from "../../lib/posts-util";

// const DUMMY_POSTS = [
//   {
//     slug: "getting-started-with-nextjs",
//     title: "Getting Started with NextJs",
//     image: "getting-started-nextjs.png",
//     excerpt:
//       "Next is a the React framework for production - it makes building fullstack React apps and ships with built-in SSR",
//     date: "2022-02-10",
//   },
//   {
//     slug: "getting-started-with-nextjs2",
//     title: "Getting Started with NextJs",
//     image: "getting-started-nextjs.png",
//     excerpt:
//       "Next is a the React framework for production - it makes building fullstack React apps and ships with built-in SSR",
//     date: "2022-02-10",
//   },
//   {
//     slug: "getting-started-with-nextjs3",
//     title: "Getting Started with NextJs",
//     image: "getting-started-nextjs.png",
//     excerpt:
//       "Next is a the React framework for production - it makes building fullstack React apps and ships with built-in SSR",
//     date: "2022-02-10",
//   },
//   {
//     slug: "getting-started-with-nextjs4",
//     title: "Getting Started with NextJs",
//     image: "getting-started-nextjs.png",
//     excerpt:
//       "Next is a the React framework for production - it makes building fullstack React apps and ships with built-in SSR",
//     date: "2022-02-10",
//   },
// ];

const AllPostsPage = (props) => {
  return (
    <Fragment>
      <Head>
        <title>All Posts</title>
        <meta
          name="description"
          content="A list of all programming-related posts!"
        />
      </Head>
      <AllPosts posts={props.posts} />
    </Fragment>
  );
};

export function getStaticProps() {
  const allPosts = getAllPosts();

  return {
    props: {
      posts: allPosts,
    },
  };
}

export default AllPostsPage;
