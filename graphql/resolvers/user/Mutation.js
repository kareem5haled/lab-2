const User = require("../../../models/user");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports = {

  async register(_, args) {

    const hashedPassword =
      await bcrypt.hash(args.password, 10);

    const user = await User.create({

      name: args.name,
      email: args.email,
      password: hashedPassword,

    });

    return user;
  },

  async login(_, args) {

    const user = await User.findOne({
      email: args.email,
    });

    if (!user) {
      throw new Error("Invalid Email");
    }

    const isMatch =
      await bcrypt.compare(
        args.password,
        user.password
      );

    if (!isMatch) {
      throw new Error("Invalid Password");
    }

    const token = jwt.sign(

      {
        userId: user._id,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "1d",
      }

    );

    return {
      token,
      userId: user._id,
    };
  },

};