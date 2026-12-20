import axios from "axios";
import type {
  Comment,
  CommentsApiResponse,
  CommentsCreatedApiResponse,
  Post,
  PostApiResponse,
  PostsApiResponse,
} from "../interfaces/posts";

class PostServices {
  domain = "https://route-posts.routemisr.com";
  async getPosts(): Promise<PostsApiResponse> {
    const postsRes = await axios.get<PostsApiResponse>(this.domain + "/posts", {
      headers: {
        // token: localStorage.getItem("token")
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return postsRes.data;
  }
  async geUsertPosts(userId: string): Promise<PostsApiResponse> {
    const postsRes = await axios.get<PostsApiResponse>(
      this.domain + "/users/" + userId + "/posts",
      {
        headers: {
          // token: localStorage.getItem("token")
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    return postsRes.data;
  }
  async createPost(
    text?: string,
    file?: File | null,
  ): Promise<undefined | PostsApiResponse> {
    const formData = new FormData();
    if (!text && !file) {
      return undefined;
    }
    text && formData.append("body", text);
    file && formData.append("image", file);
    const res = await axios.post(this.domain + "/posts", formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return res.data;
  }
  async getOnePost(postId: string | undefined): Promise<Post> {
    const postRes = await axios.get<PostApiResponse>(
      this.domain + "/posts/" + postId,
      {
        headers: {
          // token: localStorage.getItem("token")
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    console.log(postRes.data.data.post);
    return postRes.data.data.post;
  }

  async getComments(postId: string | undefined): Promise<Comment[]> {
    const commentsRes = await axios.get<CommentsApiResponse>(
      this.domain + "/posts/" + postId + "/comments",
      {
        headers: {
          // token: localStorage.getItem("token")
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    console.log(commentsRes.data.data.comments);
    return commentsRes.data.data.comments;
  }
  async createComment(
    postId: string,
    text: string,
  ): Promise<undefined | CommentsCreatedApiResponse> {
    const formData = new FormData();
    formData.append("content", text);
    const res = await axios.post(
      this.domain + "/posts/" + postId + "/comments",
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    return res.data;
  }

  async updatePost(
    postId: string,
    text?: string,
    file?: File | null,
  ): Promise<undefined | PostsApiResponse> {
    const formData = new FormData();
    if (!text && !file) {
      return undefined;
    }
    text && formData.append("body", text);
    file && formData.append("image", file);
    const res = await axios.put(this.domain + "/posts/" + postId, formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return res.data;
  }

  async deletePost(postId: string) {
    await axios.delete(this.domain + "/posts/" + postId, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return;
  }
  async deleteComment(postId: string, commentId: string) {
    await axios.delete(
      this.domain + "/posts/" + postId + "/comments/" + commentId,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }
  async updateComment(
    postId: string,
    commentId: string,
    text: string,
  ): Promise<undefined | CommentsCreatedApiResponse> {
    const formData = new FormData();
    formData.append("content", text);
    const res = await axios.put(
      this.domain + "/posts/" + postId + "/comments/" + commentId,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    return res.data;
  }

  async changePassword(password: string, newPassword: string) {
    const res = await axios.patch(
      this.domain + "/users/change-password",
      {
        password,
        newPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      },
    );

    return res.data;
  }
}

const PostService = new PostServices();
export default PostService;
