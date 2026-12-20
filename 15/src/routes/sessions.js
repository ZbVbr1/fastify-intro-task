import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  // BEGIN (write your solution here)
  app.get('/sessions/new', (req, res) => 
  {
    return res.view('src/views/sessions/new', { error: null });
  });

  app.post('/sessions', async (request, reply) => 
  {
    const { username, password } = request.body;
    const user = users.find((u) => u.username === username);

    if (!user || decrypt(user.password) !== password) 
    {
      return reply.view('src/views/sessions/new', 
      {
        error: 'Wrong username or password',
      });
    }

    request.session.username = user.username;
    return reply.redirect('/');
  });

  app.post('/sessions/delete', async (request, reply) => 
  {
    request.session.destroy();
    return reply.redirect('/');
  });
  // END
};
