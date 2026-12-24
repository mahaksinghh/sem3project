# Architecture

The React client owns the task workspace and uses local storage for the public demo. The Express service exposes REST endpoints and uses a Mongoose model when MongoDB is configured. This keeps the interface usable while still demonstrating the complete MERN structure.
