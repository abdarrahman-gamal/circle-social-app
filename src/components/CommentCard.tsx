import { Avatar } from "@heroui/react";
import type { Comment, TopComment } from "../interfaces/posts";
import MoreActions from "./MoreActions";

type CommentCardProps = {
  topComment?: TopComment;
  nComment?: Comment;
  mine: boolean;
  onEdit: () => void;
  onDelete: () => void;
  
};

export default function CommentCard({
  topComment,
  nComment,
  mine = false,
  onDelete,
  onEdit,
  
}: CommentCardProps) {
  const comment: Comment | TopComment | undefined = topComment ?? nComment;
  return (
    <>
      {comment && (
        <div className="flex items-start gap-2 w-full">
          <Avatar
            src={comment.commentCreator.photo}
            name={comment.commentCreator.name}
            size="sm"
          />

          <div className="flex min-w-0 rounded-xl bg-gray-50 px-3 py-2 justify-between w-full">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">
                {comment.commentCreator.name}
              </p>

              <p className="whitespace-pre-wrap text-sm text-gray-700 wrap-anywhere">
                {comment.content}
              </p>
            </div>
            {mine && <MoreActions onDelete={onDelete} onEdit={onEdit} />}
          </div>
        </div>
      )}
    </>
  );
}
