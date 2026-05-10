const { gql } = require("graphql-tag");

module.exports = gql`
  type User {
    id: ID
    name: String
    email: String
    posts: [Post]
  }

  type Post {
    id: ID
    title: String
    content: String
    user: User
    comments: [Comment]
  }

  type Comment {
    id: ID
    text: String
    user: User
    post: Post
  }

  type AuthData {
    token: String
    userId: ID
  }

  type Query {
    getAllUsers: [User]

    getUserById(id: ID!): User

    getAllPosts: [Post]

    getPostById(id: ID!): Post

    getAllComments: [Comment]

    getCommentById(id: ID!): Comment
  }

  type Mutation {
  deleteComment(id: ID!): String
    register(name: String!, email: String!, password: String!): User

    login(email: String!, password: String!): AuthData

    addPost(title: String!, content: String!): Post

    addComment(text: String!, postId: ID!): Comment
  }
`;
