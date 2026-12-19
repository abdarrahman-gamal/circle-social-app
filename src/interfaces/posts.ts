export interface PostUser {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export type TopComment = CommentBase

export interface Post {
  _id: string;
  id: string;
  body?: string;
  image?: string;
  privacy: string;
  user: PostUser;
  sharedPost: Post | null;
  likes: string[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isShare: boolean;
  bookmarked: boolean;
  topComment?: Comment | null;
  createdAt: string;
}

export interface Pagination {
  currentPage: number;
  limit: number;
  nextPage: number | null;
  numberOfPages: number;
  total: number;
}

export interface PostsApiResponse {
  data: {
    posts: Post[];
  };
  message: string;
  meta: {
    pagination: Pagination;
  };
  success: boolean;
}

export interface PostApiResponse {
  data: {
    post: Post;
  };
}

export interface CommentBase {
  _id: string;
  content: string;
  commentCreator: PostUser;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
}

export interface Comment extends CommentBase {
  repliesCount: number;
}

export interface CommentsApiResponse {
  data: {
    comments: Comment[];
  };
}

export interface CommentsCreatedApiResponse {
  data: {
    comments: Comment;
  };
}