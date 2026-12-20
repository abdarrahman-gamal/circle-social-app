import { useContext, useEffect, useState } from "react"
import type { Post, PostsApiResponse } from "../interfaces/posts"
import PostCard from "../components/PostCard"
import PostService from "../services/postService"
import PostComposer from "../components/PostComposer"
import { tokenContext } from "../contexts/tokenContext"
import { useNavigate } from "react-router-dom"



export default function Feeds() {
  const { user } = useContext(tokenContext)
  const [usePostsRes, setPostsRes] = useState<PostsApiResponse | undefined>(undefined)
  const navigate = useNavigate()
  async function getSetPosts() {
    const res = await PostService.getPosts()
    setPostsRes(res)
  }
  useEffect(() => {
    getSetPosts()
  }, [])
  const [usePostsEdit, setPostsEdit] = useState<{ flage: boolean, id: string | undefined }>({ flage: false, id: undefined })

  return (
    <div className="m-auto max-w-3xl grid grid-cols-1 gap-3">
      <PostComposer createPost={PostService.createPost.bind(PostService)} user={user} onPostCreated={() => { getSetPosts() }} />
      {usePostsRes?.data.posts.map((post: Post) => {
        return usePostsEdit.flage === true && post._id === usePostsEdit.id ? 
        <PostComposer key={post.id} createPost={(text: string, file: File | null)=>{return PostService.updatePost.bind(PostService)(post._id,text,file)}} user={user} onPostCreated={() => { setPostsEdit({ flage: false, id: undefined }); getSetPosts() }} theLastPreview={post?.image} theLastText={post?.body} onClose={()=>{setPostsEdit({ flage: false, id: undefined })}}/> :
          <PostCard hightClass="max-h-137.5" key={post.id} post={post} onCommentClick={() => { navigate(`/post/${post.id}`) }} getSetPosts={getSetPosts} onEdit={() => { setPostsEdit({ flage: true , id:post._id}) }} onDelete={()=>{PostService.deletePost.bind(PostService)(post._id); getSetPosts()}}/>
      })}
    </div>
  )
}
