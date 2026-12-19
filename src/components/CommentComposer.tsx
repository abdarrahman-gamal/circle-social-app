import { useEffect, useState } from "react";
import { Avatar, Button, Textarea } from "@heroui/react";
import { Send, X } from "lucide-react";
import type { CommentsCreatedApiResponse } from "../interfaces/posts";

interface CommentComposerProps {
  user?: {
    name: string;
    photo: string;
  };
  onSubmit: (
    postId: string,
    text: string,
  ) => Promise<undefined | CommentsCreatedApiResponse>;
  postId: string;
  getSetPosts: () => Promise<void>;
  getSetComments?: () => Promise<void>;
  lastText?: string;
  onClose?: () => void;
}

export default function CommentComposer({
  user,
  onSubmit,
  postId,
  getSetPosts,
  getSetComments,
  lastText,
  onClose,
}: CommentComposerProps) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    lastText && setContent(lastText);
  }, []);
  async function handleSubmit() {
    const trimmedContent = content.trim();

    if (!trimmedContent || isSubmitting) return;

    try {
      setIsSubmitting(true);

      await onSubmit(postId, trimmedContent);

      setContent("");
      getSetPosts();
      getSetComments?.();
    } catch (error) {
      console.error("Failed to create comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex items-start gap-3 w-full">
      {/* User Avatar */}
      <Avatar
        src={user?.photo}
        name={user?.name ?? "You"}
        size="sm"
        isBordered
      />

      {/* Comment Input */}
      <div className="flex-1 min-w-0 flex items-end gap-2">
        <Textarea
          value={content}
          onValueChange={setContent}
          placeholder="Write a comment..."
          minRows={1}
          maxRows={5}
          variant="bordered"
          isDisabled={isSubmitting}
          classNames={{
            base: "flex-1",
            inputWrapper:
              "bg-gray-50 border-gray-200 hover:border-primary focus-within:border-primary shadow-none",
            input: "text-sm",
          }}
        />

        {/* Send Button */}
        <div className="flex gap-2">
          <Button
            isIconOnly
            color="primary"
            radius="lg"
            isLoading={isSubmitting}
            isDisabled={!content.trim() || isSubmitting}
            onPress={handleSubmit}
            aria-label="Send comment"
            className="min-w-10 h-10"
          >
            {!isSubmitting && <Send size={18} />}
          </Button>
          {content && (
            <Button
              isIconOnly
              color="default"
              radius="lg"
              isLoading={isSubmitting}
              isDisabled={!content.trim() || isSubmitting}
              onPress={onClose}
              aria-label="Send comment"
              className="min-w-10 h-10"
            >
              {!isSubmitting && <X size={18} />}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
