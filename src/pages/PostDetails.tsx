import { Navigate, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
import PostService from "../services/postService";
import { useContext, useEffect, useState } from "react";
import type { Comment, Post } from "../interfaces/posts";
import PostComposer from "../components/PostComposer";
import { tokenContext } from "../contexts/tokenContext";
export default function PostDetails() {
  const [post, setPostRes] = useState<Post | undefined>(undefined);
  const [CommentRes, setCommentRes] = useState<Comment[] | undefined>(
    undefined,
  );
  const { postId } = useParams();
  const { user } = useContext(tokenContext);
  const [usePostsEdit, setPostsEdit] = useState<{
    flage: boolean;
    id: string | undefined;
  }>({ flage: false, id: undefined });
  const [useLoad, setLoad] = useState<boolean>(false);


  async function getSetPosts() {
    setLoad(true);
    const res = await PostService.getOnePost(postId);
    console.log(res);
    setLoad(false);
    setPostRes(res);
  }
  async function getSetComments() {
    const res = await PostService.getComments(postId);
    setCommentRes(res);
    console.log(res);
  }
  useEffect(() => {
    getSetPosts();
    getSetComments();
  }, []);
  console.log(post);
  return (
    <div className="max-w-3xl mx-auto">
      {!useLoad &&
        post ?
        (usePostsEdit.flage === true && post._id === usePostsEdit.id ? (
          <PostComposer
            key={post.id}
            createPost={(text: string, file: File | null) => {
              return PostService.updatePost.bind(PostService)(
                post._id,
                text,
                file,
              );
            }}
            user={user}
            onPostCreated={() => {
              setPostsEdit({ flage: false, id: undefined });
              getSetPosts();
            }}
            theLastPreview={post?.image}
            theLastText={post?.body}
            onClose={() => {
              setPostsEdit({ flage: false, id: undefined });
            }}
          />
        ) : (
          <PostCard
            getSetComments={getSetComments}
            comments={CommentRes}
            key={post.id}
            post={post}
            onCommentClick={() => {}}
            getSetPosts={getSetPosts}
            onEdit={() => {
              setPostsEdit({ flage: true, id: post._id });
            }}
            onDelete={async () => {
              await PostService.deletePost.bind(PostService)(post._id);
              await getSetPosts();
            }}
          />
        )) : <Navigate to={"/notfound"}/>
    }
    </div>
  );
}
