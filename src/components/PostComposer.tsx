
import { useEffect, useRef, useState } from "react";
import { Avatar, Button, Card, CardBody, Textarea } from "@heroui/react";
import { ImagePlus, X, Send } from "lucide-react";

import type { PostsApiResponse } from "../interfaces/posts";

interface PostComposerProps {
    createPost: (text: string, file: File | null) => Promise<undefined | PostsApiResponse>;
    user?: {
        name: string;
        photo: string;
    };
    onPostCreated: () => void;
    theLastPreview?: string
    theLastText?: string
    onClose?: () => void;
}


export default function PostComposer({
    createPost,
    user,
    onPostCreated,
    theLastPreview,
    theLastText,
    onClose
}: PostComposerProps) {
    const [text, setText] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)


    async function handleSubmit() {
        setIsSubmitting(true)
        const res = await createPost(text, file)
        setIsSubmitting(false)
        freePost()
        if (res?.success) {
            onPostCreated()
        }
    }
    function freePost() {
        setText("")
        setPreview("")
        setFile(null)
    }
    function cancel(){
        onClose?.()
        freePost()
    }
    function handleFileChange() {
        fileInputRef.current?.files && setFile(fileInputRef.current?.files[0])
    }
    useEffect(() => {
        if (!file) {
            setPreview("");
            return
        }
        setPreview("");
        const url = URL.createObjectURL(file)
        setPreview(url)
        return () => { URL.revokeObjectURL(url) }
    }, [file])
    useEffect(() => {
        theLastPreview && setPreview(theLastPreview)
        theLastText && setText(theLastText)
    },[])
    return (
        <Card className="w-full border border-gray-200 shadow-sm">
            <CardBody className="gap-4 p-4">

                {/* User and Textarea */}
                <div className="flex items-start gap-3">
                    {user && (
                        <Avatar
                            src={user.photo}
                            name={user.name}
                            size="md"
                            isBordered
                        />
                    )}

                    <Textarea
                        value={text}
                        onValueChange={setText}
                        placeholder={`What's on your mind${user ? `, ${user.name}` : ""}?`}
                        minRows={3}
                        maxRows={8}
                        variant="flat"
                        classNames={{
                            inputWrapper: "bg-gray-50 hover:bg-gray-100",
                            input: "text-sm",
                        }}
                    />
                </div>

                {/* Image Preview */}
                {
                    preview && (
                        <div className="relative overflow-hidden rounded-xl border border-gray-200">
                            <img
                                src={preview}
                                alt="Post preview"
                                className="max-h-80 w-full object-contain bg-gray-50"
                            />

                            <Button
                                isIconOnly
                                size="sm"
                                radius="full"
                                color="danger"
                                variant="solid"
                                className="absolute right-2 top-2"
                                aria-label="Remove image"
                                onPress={() => {
                                    setFile(null)
                                    setPreview("")
                                }}
                            >
                                <X size={17} />
                            </Button>
                        </div>
                    )}

                {/* Divider */}
                <div className="h-px w-full bg-gray-100" />

                {/* Actions */}
                <div className="flex items-center justify-between gap-3">

                    <div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleFileChange}
                        />

                        <Button
                            variant="light"
                            color="primary"
                            startContent={<ImagePlus size={19} />}
                            onPress={() => { fileInputRef.current?.click() }}
                        >
                            Photo
                        </Button>
                    </div>
                    <div className="flex gap-2">

                        <Button
                            color="primary"
                            isLoading={isSubmitting}
                            isDisabled={isSubmitting || (!text.trim() && !file)}
                            startContent={<Send size={16} />}
                            onPress={handleSubmit}
                            className="px-6 font-semibold"
                        >
                            Post
                        </Button>
                        {(text || preview) && <Button
                            color="default"
                            startContent={<X size={16} />}
                            onPress={cancel}
                            className="px-6 font-semibold"
                        >
                            Return
                        </Button>}

                    </div>
                </div>
            </CardBody>
        </Card>
    );
}
