const Post = require("../../../models/post");

module.exports = {

  async addPost(_, args, context) {

    if (!context.user) {
      throw new Error("Unauthorized");
    }

    const post = await Post.create({

      title: args.title,
      content: args.content,
      userId: context.user.userId,

    });

    return post;
  },

};