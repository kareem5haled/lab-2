const Comment = require("../../../models/comment");

module.exports = {

  async getAllComments() {

    return await Comment.find();

  },

  async getCommentById(_, args) {

    return await Comment.findById(args.id);

  },

};