import { fastify } from 'fastify'
// import { DatabaseMemory } from './database-memory.js'
import { DatabasePostgres } from './database-postgres.js'
import { v4 as uuidv4 } from 'uuid';


const server = fastify()

const database = new DatabasePostgres()

// Route Prameter

server.post('/videos', async (request, reply) => {
    const { title, description, duration } = request.body;
  
    if (!title || !description || !duration) {
      return reply.status(400).send({ error: 'Invalid data' });
    }
  
    try {
      await database.create('videos', { title, description, duration });
      return reply.status(201).send({ message: 'Video created successfully' });
    } catch (error) {
      console.error(error);
      return reply.status(500).send({ error: 'Internal Server Error' });
    }
  });

  server.get('/videos', async (request, reply) => {
    const search = request.query.search;
    const videos = await database.list(search);
  
    // garante que seja um array simples de objetos
    return reply.status(200).send(videos);
  });

server.put('/videos/:id', async (request, reply) => {
    const videoID = request.params.id
    const { title, description, duration } = request.body

    try {
        await database.update(videoID, { title, description, duration })
        return reply.status(204).send()
    } catch (error) {
        console.error(error)
        return reply.status(500).send({ error: 'Internal Server Error' })
    }
})

server.delete('/videos/:id', async (request, reply) => {
    const videoID = request.params.id

    try {
        await database.delete(videoID)
        return reply.status(204).send()
    } catch (error) {
        console.error(error)
        return reply.status(500).send({ error: 'Internal Server Error' })
    }
})


server.listen({
    host: '0.0.0.0',
    port: process.env.PORT ?? 3333
})
