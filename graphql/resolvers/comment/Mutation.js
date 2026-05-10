const Comment = require("../../../models/comment");

module.exports = {

  async addComment(_, args, context) {

    if (!context.user) {
      throw new Error("Unauthorized");
    }

    const comment = await Comment.create({

      text: args.text,

      postId: args.postId,

      userId: context.user.userId,

    });

    return comment;
  },

  async deleteComment(_, args, context) {

    if (!context.user) {
      throw new Error("Unauthorized");
    }

    const comment = await Comment.findById(
      args.id
    );

    if (!comment) {
      throw new Error("Comment Not Found");
    }

    await Comment.findByIdAndDelete(args.id);

    return "Comment Deleted";
  },

};