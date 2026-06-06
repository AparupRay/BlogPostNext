import PostGrid from "./posts-grid";

const AllPosts = (props) => {
  return (
    <section>
      <h2>All posts</h2>
      <PostGrid posts={props.posts} />
    </section>
  );
};

export default AllPosts;
