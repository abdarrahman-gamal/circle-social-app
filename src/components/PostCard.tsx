import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
} from "@heroui/react";
import { Bookmark, Globe, Heart, MessageCircle, Share2 } from "lucide-react";
import type { Comment, Post } from "../interfaces/posts";
import CommentCard from "./CommentCard";
import { toEgDate } from "../helpers/date";
import CommentComposer from "./CommentComposer";
import { useContext, useState } from "react";
import { tokenContext } from "../contexts/tokenContext";
import PostService from "../services/postService";
import MoreActions from "./MoreActions";
type PostCardProps = {
  post: Post;
  comments?: Comment[];
  onCommentClick?: () => void;
  onShareClick?: (post: Post) => void;
  hightClass?: string;
  getSetPosts: () => Promise<void>;
  getSetComments?: () => Promise<void>;
  onEdit?: () => void;
  onDelete?: () => void;
};

export default function PostCard({
  post,
  onCommentClick,
  onShareClick,
  comments,
  hightClass,
  getSetPosts,
  getSetComments,
  onEdit,
  onDelete,
}: PostCardProps) {
  const isLiked = false;
  const isBookmarked = false;
  function handleBookmark() {}
  function handleLike() {}
  const { user } = useContext(tokenContext);
  const [editComment, setEditComment] = useState({ flag: false, id: "" });

  const editFlag: boolean = user?._id === post.user._id;

  return (
    <Card className="w-full border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <CardHeader className="flex items-start justify-between gap-3 px-4 pb-0 pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar
            src={post.user.photo}
            name={post.user.name}
            size="md"
            isBordered
          />

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-gray-900">
              {post.user.name}
            </h3>

            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
              <span>@{post.user.username}</span>
              <span>•</span>
              <span>{toEgDate(post.createdAt)}</span>
              <span>•</span>
              <Globe size={13} />
              <span className="capitalize">{post.privacy}</span>
            </div>
          </div>
        </div>

        <Button
          isIconOnly
          variant="light"
          radius="full"
          size="sm"
          aria-label="More options"
        >
          {editFlag && <MoreActions onDelete={onDelete} onEdit={onEdit} />}
        </Button>
      </CardHeader>

      {/* Post Content */}
      <CardBody className="gap-4 px-4 py-4">
        {post.body && (
          <p className="whitespace-pre-wrap wrap-break-word text-[15px] leading-7 text-gray-800">
            {post.body}
          </p>
        )}

        {post.image && (
          <div className="overflow-hidden rounded-xl border border-gray-100">
            <img
              src={post.image}
              alt="Post attachment"
              className={hightClass + " w-full object-cover"}
              loading="lazy"
            />
          </div>
        )}

        {/* Engagement Summary */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Heart size={15} className="fill-primary text-primary" />
            <span>{post.likesCount}</span>
          </div>

          <div className="flex items-center gap-3">
            <span>{post.commentsCount} comments</span>
            <span>{post.sharesCount} shares</span>
          </div>
        </div>
      </CardBody>

      {/* Actions */}
      <CardFooter className="flex flex-col gap-2 px-4 pb-4 pt-0">
        <div className="h-px w-full bg-gray-100" />

        <div className="flex w-full items-center justify-between gap-1">
          <Button
            variant="light"
            size="sm"
            className={`min-w-0 flex-1 gap-2 ${
              isLiked ? "text-primary" : "text-gray-500"
            }`}
            onPress={handleLike}
            aria-pressed={isLiked}
          >
            <Heart size={19} fill={isLiked ? "currentColor" : "none"} />
            <span className="font-semibold">Like</span>
          </Button>

          <Button
            variant="light"
            size="sm"
            className="min-w-0 flex-1 gap-2 text-gray-500"
            onPress={() => onCommentClick?.()}
          >
            <MessageCircle size={19} />
            <span className="font-semibold">Comment</span>
          </Button>

          <Button
            variant="light"
            size="sm"
            className="min-w-0 flex-1 gap-2 text-gray-500"
            onPress={() => onShareClick?.(post)}
          >
            <Share2 size={19} />
            <span className="font-semibold">Share</span>
          </Button>

          <Button
            isIconOnly
            variant="light"
            size="sm"
            aria-label="Bookmark post"
            aria-pressed={isBookmarked}
            className={isBookmarked ? "text-primary" : "text-gray-500"}
            onPress={handleBookmark}
          >
            <Bookmark size={19} fill={isBookmarked ? "currentColor" : "none"} />
          </Button>
        </div>

        {/* Top Comment or Comments */}
        <CommentComposer
          user={user}
          onSubmit={PostService.createComment.bind(PostService)}
          postId={post._id}
          getSetPosts={getSetPosts}
          getSetComments={getSetComments}
        />
        {comments ? (
          comments?.map((comment) =>
            (editComment.flag && editComment.id == comment._id) ? (
              
              <CommentComposer key={comment._id}
                user={user}
                onSubmit={async (postId, content) => {
                  const res = await PostService.updateComment(
                    postId,
                    comment._id,
                    content,
                  );
                  setEditComment({ flag: false, id: "" });
                  return res;
                }}
                postId={post._id}
                getSetPosts={getSetPosts}
                getSetComments={getSetComments}
                lastText={comment.content}
                onClose={() => {
                  setEditComment({ flag: false, id: "" });
                }}
              />
            ) : (
              <CommentCard
                key={comment._id}
                nComment={comment}
                onDelete={async () => {
                  await PostService.deleteComment(post._id, comment._id);
                  if (getSetComments) await getSetComments();
                  await getSetPosts();
                }}
                onEdit={() => {
                  setEditComment({ flag: true, id: comment._id });
                  console.log("this is" , editComment)
                }}
                mine={comment.commentCreator._id === user?._id}
              />
            ),
          )
        ) : post.topComment ? (
          (editComment.flag && editComment.id === post.topComment._id) ? (
            <CommentComposer
              user={user}
              onSubmit={async (postId, content) => {
                const res = await PostService.updateComment(
                  postId,
                  post.topComment!._id,
                  content,
                );
                setEditComment({ flag: false, id: "" });
                return res;
              }}
              postId={post._id}
              getSetPosts={getSetPosts}
              getSetComments={getSetComments}
              lastText={post.topComment.content}
              onClose={() => {
                setEditComment({ flag: false, id: "" });
              }}
            />
          ) : (
            <CommentCard
              topComment={post.topComment}
              onDelete={async () => {
                post.topComment &&
                  (await PostService.deleteComment(
                    post._id,
                    post.topComment._id,
                  ));
                await getSetPosts();
              }}
              onEdit={() => {
                setEditComment({ flag: true, id: post.topComment!._id });
              }}
              mine={post.topComment.commentCreator._id === user?._id}
            />
          )
        ) : (
          ""
        )}
      </CardFooter>
    </Card>
  );
}
