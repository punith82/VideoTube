import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.models.js";
import { uploadCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
  const { fullname, email, username, password } = req.body;

  // Validation
  if (
    [fullname, email, password, username].some((field) => field?.trim() === "")
  ) {
    throw new ApiError(400, "All fields are required");
  }

  // Check if user already exists
  const existedUser = await User.findOne({ $or: [{ email }, { username }] });
  if (existedUser) {
    throw new ApiError(409, "User with username or email already exists");
  }

  // Get file paths from multer
  const avatarLocalPath = req.files?.avatar?.[0]?.path;
  const coverLocalPath = req.files?.coverImage?.[0]?.path;

  let avatar;
  let coverImage;

  // Only upload avatar if file is provided
  if (avatarLocalPath) {
    try {
      avatar = await uploadCloudinary(avatarLocalPath);
      console.log("Uploaded avatar");
    } catch (error) {
      console.log("Error uploading avatar", error);
      throw new ApiError(400, "Failed to upload Avatar");
    }
  }

  // Only upload cover image if file is provided
  if (coverLocalPath) {
    try {
      coverImage = await uploadCloudinary(coverLocalPath);
      console.log("Uploaded coverImage");
    } catch (error) {
      console.log("Error uploading coverImage", error);
      // Cleanup avatar if cover image upload fails
      if (avatar) {
        await deleteFromCloudinary(avatar.public_id);
      }
      throw new ApiError(400, "Failed to upload coverImage");
    }
  }

  // Create user in database
  try {
    const user = await User.create({
      fullname,
      avatar: avatar?.url || "",
      coverImage: coverImage?.url || "",
      email,
      password,
      username: username.toLowerCase(),
    });

    // Fetch created user without sensitive fields
    const createdUser = await User.findById(user._id).select(
      "-password -refreshToken"
    );

    if (!createdUser) {
      throw new ApiError(500, "Something went wrong while registering a user");
    }

    return res
      .status(201)
      .json(new ApiResponse(200, createdUser, "User registered successfully"));
  } catch (error) {
    console.log("User creation failed: ", error);

    // Cleanup uploaded images if user creation fails
    if (avatar) {
      await deleteFromCloudinary(avatar.public_id);
    }
    if (coverImage) {
      await deleteFromCloudinary(coverImage.public_id);
    }

    throw new ApiError(
      500,
      error.message ||
        "Something went wrong while registering a user and images were deleted"
    );
  }
});

export { registerUser };
