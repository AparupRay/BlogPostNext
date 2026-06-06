import { Fragment } from "react";
import Head from "next/head";

import PostContent from "../../components/posts/post-detail/post-content";
import { getPostData, getPostsFiles } from "../../lib/posts-util";

const PostDetailPage = (props) => {
  return (
    <Fragment>
      <Head>
        <title>{props.post.title}</title>
        <meta name="description" content={props.post.excerpt} />
      </Head>
      <PostContent post={props.post} />
    </Fragment>
  );
};

export function getStaticProps(context) {
  // This function is used to fetch data for a specific page at build time. It runs on the server side and allows you to fetch data that is necessary for rendering the page. In this case, it will fetch the data for a specific blog post based on the slug provided in the URL.
  const { params } = context; // This function receives a context object as an argument, which contains various properties related to the request and the environment. In this case, we are specifically interested in the params property, which holds the dynamic route parameters (e.g., slug) for the page being generated.
  const { slug } = params;

  const postData = getPostData(slug);

  return {
    props: {
      post: postData,
    },
    revalidate: 600, // In seconds, this means that the page will be re-generated at most once every 10 minutes. This allows you to keep the content up-to-date without needing to rebuild the entire application.
  };
}

export function getStaticPaths() {
  // This function is used to specify which dynamic routes should be pre-rendered at build time. In this case, it would typically return an array of paths for all the blog posts based on their slugs. However, in this example, it returns an empty array, which means that no pages will be pre-rendered at build time.
  const postFilenames = getPostsFiles();

  const slugs = postFilenames.map((fileName) => fileName.replace(/\.md$/, ""));
  return {
    // paths: [{ params: { slug: "getting-started-with-nextjs" } }],
    paths: slugs.map((slug) => ({ params: { slug } })), // This will generate paths for all the posts based on their slugs.
    fallback: false, // This means that if a user requests a page that hasn't been generated yet, Next.js will serve a fallback version of the page (e.g., a loading spinner) while it generates the actual page in the background. Once the page is generated, it will be cached and served for subsequent requests.
    // fallback: "blocking", // This means that if a user requests a page that hasn't been generated yet, Next.js will wait until the page is generated before serving it. This can be useful for pages that require server-side rendering or have dynamic content that needs to be fetched at request time.
  };
}

export default PostDetailPage;
