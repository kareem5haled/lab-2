const User = require("../../../models/user");

module.exports = {

  async getAllUsers() {

    return await User.find();

  },

  async getUserById(_, args) {

    return await User.findById(args.id);

  },

};