import { Fragment } from "react";
import Head from "next/head";

import Hero from "../components/home-page/hero";
import FeaturedPosts from "../components/home-page/featured-posts";
import { getFeaturedPosts } from "../lib/posts-util";
import { revalidatePath } from "next/cache";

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

const HomePage = (props) => {
  return (
    <Fragment>
      <Head>
        <title>Aparup's Blog</title>
        <meta
          name="description"
          content="I post about programming and web development"
        />
      </Head>
      <Hero />
      <FeaturedPosts posts={props.posts} />
    </Fragment>
  );
};

export function getStaticProps() {
  //Purpose of this function is to fetch data at build time and pre-render the page with that data. It runs only on the server side during the build process, and its result is used to generate static HTML for the page.
  //Advantages of getStaticProps:
  //1. Improved Performance: Since the page is pre-rendered at build time, it can be served as static HTML, resulting in faster load times and better performance.
  //2. SEO Benefits: Pre-rendering allows search engines to crawl and index the content of the page more effectively, improving SEO.
  //3. Reduced Server Load: By generating static pages at build time, you can reduce the load on your server, as the pages are served as static files.
  const featuredPosts = getFeaturedPosts();
  return {
    props: {
      posts: featuredPosts,
    },
    // revalidate: 1800, // In seconds, this means that the page will be re-generated at most once every 30 minutes. This allows you to keep the content up-to-date without needing to rebuild the entire application.
  };
}

//In development mode, getStaticProps runs on every request, allowing you to see changes immediately without needing to rebuild the entire application. In production mode, getStaticProps runs only at build time, and the generated static pages are served for all requests until you rebuild the application.

export default HomePage;
