const userQuery =
  require("./user/Query");

const userMutation =
  require("./user/Mutation");

const postQuery =
  require("./post/Query");

const postMutation =
  require("./post/Mutation");

const commentQuery =
  require("./comment/Query");

const commentMutation =
  require("./comment/Mutation");

module.exports = {

  Query: {

    ...userQuery,
    ...postQuery,
    ...commentQuery,

  },

  Mutation: {

    ...userMutation,
    ...postMutation,
    ...commentMutation,

  },

};