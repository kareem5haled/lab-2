const Post = require("../../../models/post");

module.exports = {

  async getAllPosts() {

    return await Post.find();

  },

  async getPostById(_, args) {

    return await Post.findById(args.id);

  },

};