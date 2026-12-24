# Database design

Tasks use a small Mongoose schema with `title`, `subject`, and `done` fields plus timestamps. The API falls back to memory data when MongoDB is not configured, which keeps local demos simple.
