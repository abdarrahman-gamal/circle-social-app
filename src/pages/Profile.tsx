import { Avatar, Button, Card, CardBody, Divider, Input } from "@heroui/react";

import {
  Camera,
  CalendarDays,
  Mail,
  UserRound,
  Users,
  Bookmark,
  LockKeyhole,
  CalendarClock,
  ShieldCheck,
  FileText,
} from "lucide-react";

import PostCard from "../components/PostCard";
import { useContext, useEffect, useState } from "react";
import { tokenContext } from "../contexts/tokenContext";
import PostService from "../services/postService";
import type { Post, PostsApiResponse } from "../interfaces/posts";
import { useNavigate } from "react-router-dom";
import PostComposer from "../components/PostComposer";
import { toEgDate } from "../helpers/date";

export default function Profile() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const { user: profile } = useContext(tokenContext);
  const [usePostsRes, setPostsRes] = useState<PostsApiResponse | undefined>(
    undefined,
  );
  const navigate = useNavigate();
  const [usePostsEdit, setPostsEdit] = useState<{
    flage: boolean;
    id: string | undefined;
  }>({ flage: false, id: undefined });
  const { user } = useContext(tokenContext);

  async function getSetUserPosts() {
    if (profile) {
      const res = await PostService.geUsertPosts(profile._id);
      setPostsRes(res);
    }
  }

  async function handleChangePassword() {
    if (newPassword !== confirmNewPassword) {
      alert("New passwords do not match");
      return;
    }

    try {
      const res = await PostService.changePassword(
        currentPassword,
        newPassword,
      );

      console.log(res);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getSetUserPosts();
  }, [profile]);

  return (
    profile && (
      <div className="mx-auto min-h-screen max-w-7xl bg-gray-50/50 px-4 py-6 sm:px-6 lg:py-8">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your profile, posts and account settings.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Main Content */}
          <main className="min-w-0 space-y-6">
            {/* Profile Header */}
            <Card className="overflow-hidden border border-gray-200 shadow-sm">
              <CardBody className="gap-0 p-0">
                {/* Cover */}
                <div className="relative h-36 overflow-hidden bg-linear-to-r from-blue-500 via-primary to-indigo-500 sm:h-48">
                  {profile.cover && (
                    <img
                      src={profile.cover}
                      alt="Profile cover"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                {/* Profile Info */}
                <div className="px-5 pb-5">
                  <div className="-mt-12 flex flex-wrap items-end justify-between gap-3">
                    <Avatar
                      src={profile.photo}
                      name={profile.name}
                      className="h-24 w-24 border-4 border-white text-large"
                      isBordered
                    />

                    <label className="cursor-pointer">
                      <input type="file" accept="image/*" hidden />

                      <span className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary/90">
                        <Camera size={17} />
                        Change Photo
                      </span>
                    </label>
                  </div>

                  <div className="mt-3">
                    <h2 className="text-xl font-bold text-gray-900">
                      {profile.name}
                    </h2>

                    <p className="mt-0.5 text-sm text-gray-500">
                      @{profile.username}
                    </p>
                  </div>

                  {/* Profile Stats */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <StatItem
                      icon={<Users size={20} />}
                      value={profile.followersCount}
                      label="Followers"
                    />

                    <StatItem
                      icon={<UserRound size={20} />}
                      value={profile.followingCount}
                      label="Following"
                    />

                    <StatItem
                      icon={<Bookmark size={20} />}
                      value={profile.bookmarksCount}
                      label="Bookmarks"
                    />
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Personal Information */}
            <Card className="border border-gray-200 shadow-sm">
              <CardBody className="gap-5 p-5 sm:p-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Personal Information
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Your personal and account details.
                  </p>
                </div>

                <Divider />

                <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                  <InfoItem
                    icon={<UserRound size={19} />}
                    label="Full Name"
                    value={profile.name}
                  />

                  <InfoItem
                    icon={<Mail size={19} />}
                    label="Email Address"
                    value={profile.email}
                  />

                  <InfoItem
                    icon={<CalendarDays size={19} />}
                    label="Date of Birth"
                    value={toEgDate(profile.dateOfBirth).split(",")[0]}
                  />

                  <InfoItem
                    icon={<UserRound size={19} />}
                    label="Gender"
                    value={profile.gender}
                  />

                  <InfoItem
                    icon={<CalendarClock size={19} />}
                    label="Joined"
                    value={toEgDate(profile.createdAt)}
                  />

                  <InfoItem
                    icon={<ShieldCheck size={19} />}
                    label="Account ID"
                    value={profile._id}
                  />
                </div>
              </CardBody>
            </Card>

            {/* User Posts */}
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Posts</h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Posts shared by {profile.name}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FileText size={17} />
                  <span>{usePostsRes?.data.posts.length} posts</span>
                </div>
              </div>
              <PostComposer
                createPost={PostService.createPost.bind(PostService)}
                user={user}
                onPostCreated={() => {
                  getSetUserPosts();
                }}
              />
              {usePostsRes?.data.posts.length === 0 ? (
                <Card className="border border-gray-200 shadow-sm">
                  <CardBody className="items-center gap-3 py-12 text-center">
                    <div className="rounded-full bg-gray-100 p-4">
                      <FileText size={27} className="text-gray-400" />
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-800">
                        No posts yet
                      </h4>
                      <p className="mt-1 text-sm text-gray-500">
                        This user hasn't shared any posts.
                      </p>
                    </div>
                  </CardBody>
                </Card>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {usePostsRes?.data.posts.map((post: Post) => {
                    return usePostsEdit.flage === true &&
                      post._id === usePostsEdit.id ? (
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
                          getSetUserPosts();
                        }}
                        theLastPreview={post?.image}
                        theLastText={post?.body}
                        onClose={() => {
                          setPostsEdit({ flage: false, id: undefined });
                        }}
                      />
                    ) : (
                      <PostCard
                        hightClass="max-h-137.5"
                        key={post.id}
                        post={post}
                        onCommentClick={() => {
                          navigate(`/post/${post.id}`);
                        }}
                        getSetPosts={getSetUserPosts}
                        onEdit={() => {
                          setPostsEdit({ flage: true, id: post._id });
                        }}
                        onDelete={() => {
                          PostService.deletePost.bind(PostService)(post._id);
                          getSetUserPosts();
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          </main>

          {/* Sidebar */}
          <aside className="space-y-5">
            {/* Change Password */}
            <Card className="border border-gray-200 shadow-sm">
              <CardBody className="gap-5 p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <LockKeyhole size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Security Settings
                    </h3>
                    <p className="text-xs text-gray-500">
                      Manage your password
                    </p>
                  </div>
                </div>

                <Divider />

                <div className="space-y-4">
                  <Input
                    label="Current Password"
                    labelPlacement="outside"
                    placeholder="Enter current password"
                    type="password"
                    variant="bordered"
                    value={currentPassword}
                    onValueChange={setCurrentPassword}
                  />

                  <Input
                    label="New Password"
                    labelPlacement="outside"
                    placeholder="Enter new password"
                    type="password"
                    variant="bordered"
                    value={newPassword}
                    onValueChange={setNewPassword}
                  />

                  <Input
                    label="Confirm New Password"
                    labelPlacement="outside"
                    placeholder="Confirm new password"
                    type="password"
                    variant="bordered"
                    value={confirmNewPassword}
                    onValueChange={setConfirmNewPassword}
                  />
                </div>

                <Button
                  color="primary"
                  className="w-full font-semibold"
                  onPress={handleChangePassword}
                >
                  Update Password
                </Button>
              </CardBody>
            </Card>

            {/* Account Overview */}
            <Card className="border border-gray-200 shadow-sm">
              <CardBody className="gap-4 p-5">
                <h3 className="font-bold text-gray-900">Account Overview</h3>

                <Divider />

                <InfoRow label="Username" value={`@${profile.username}`} />

                <InfoRow
                  label="Followers"
                  value={String(profile.followersCount)}
                />

                <InfoRow
                  label="Following"
                  value={String(profile.followingCount)}
                />

                <InfoRow
                  label="Bookmarks"
                  value={String(profile.bookmarksCount)}
                />
              </CardBody>
            </Card>

            {/* Security Note */}
            <Card className="border border-blue-100 bg-blue-50/60 shadow-none">
              <CardBody className="flex-row items-start gap-3 p-4">
                <ShieldCheck size={21} className="shrink-0 text-primary" />

                <div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    Keep your account secure
                  </h4>

                  <p className="mt-1 text-xs leading-5 text-gray-600">
                    Use a strong password and keep your account credentials
                    private.
                  </p>
                </div>
              </CardBody>
            </Card>
          </aside>
        </div>
      </div>
    )
  );
}

// Reusable UI Components

function StatItem({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl bg-gray-50 p-3 text-center">
      <div className="text-primary">{icon}</div>

      <span className="text-xl font-bold text-gray-900">{value}</span>

      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="mt-0.5 shrink-0 text-gray-400">{icon}</div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500">{label}</p>

        <p className="mt-1 wrap-break-word text-sm font-semibold text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold text-gray-800">{value}</span>
    </div>
  );
}
