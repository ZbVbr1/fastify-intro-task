import _ from "lodash";
import fastify from "fastify";
import getUsers from "./utils.js";

export default () => {
  const app = fastify();

  const users = getUsers();

  // BEGIN (write your solution here)
  app.get('/users', async (request) => 
  {
    const page = Number(request.query.page) || 1;
    const per = Number(request.query.per) || 5;
    return _.chunk(users, per)[page - 1] || [];
  });
  // END

  return app;
};
