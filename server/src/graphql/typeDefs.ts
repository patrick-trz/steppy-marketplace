import { gql } from "apollo-server-express";

export const typeDefs = gql`
  type User {
    id: ID!
    email: String!
    role: String!
  }

  type Product {
    id: ID!
    title: String!
    price: Float!
    stock: Int!
  }

  type Order {
    id: ID!
    status: String!
    totalPrice: Float!
  }

  type Query {
    me: User
    users: [User!]!
    products: [Product!]!
    orders: [Order!]!
    health: String
  }

  type Mutation {
    register(email: String!, password: String!): User
    login(email: String!, password: String!): String
    createProduct(title: String!, price: Float!): Product
    createOrder(productIds: [ID!]!): Order
    payOrder(orderId: ID!): Boolean
  }

  type Subscription {
    orderStatusChanged: Order
  }
`;
