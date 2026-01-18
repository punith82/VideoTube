import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Like } from "../models/like.models.js";
import mongoose from "mongoose";

const toggleVideoLike = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  const like = await Like.findOne({
    video: videoId,
    likedby: req.user._id,
  });

  if (like) {
    await Like.findByIdAndDelete(like._id);
    return res
      .status(200)
      .json(new ApiResponse(200, { isLiked: false }, "Video unliked successfully"));
  }

  await Like.create({
    video: videoId,
    likedby: req.user._id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, { isLiked: true }, "Video liked successfully"));
});

const toggleCommentLike = asyncHandler(async (req, res) => {
  const { commentId } = req.params;

  const like = await Like.findOne({
    comment: commentId,
    likedby: req.user._id,
  });

  if (like) {
    await Like.findByIdAndDelete(like._id);
    return res
      .status(200)
      .json(new ApiResponse(200, { isLiked: false }, "Comment unliked successfully"));
  }

  await Like.create({
    comment: commentId,
    likedby: req.user._id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, { isLiked: true }, "Comment liked successfully"));
});

const toggleTweetLike = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;

  const like = await Like.findOne({
    tweet: tweetId,
    likedby: req.user._id,
  });

  if (like) {
    await Like.findByIdAndDelete(like._id);
    return res
      .status(200)
      .json(new ApiResponse(200, { isLiked: false }, "Tweet unliked successfully"));
  }

  await Like.create({
    tweet: tweetId,
    likedby: req.user._id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, { isLiked: true }, "Tweet liked successfully"));
});

const getLikedVideos = asyncHandler(async (req, res) => {
  const likes = await Like.find({
    likedby: req.user._id,
    video: { $exists: true },
  }).populate("video");

  const videos = likes.map((like) => like.video).filter((video) => video);

  return res
    .status(200)
    .json(new ApiResponse(200, videos, "Liked videos fetched successfully"));
});

export { toggleVideoLike, toggleCommentLike, toggleTweetLike, getLikedVideos };
