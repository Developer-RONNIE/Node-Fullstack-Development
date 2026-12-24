# 03 — MongoDB Atlas, MongoDB Compass, and Mongoose

## 1. Why Move Beyond In-Memory Arrays?

In-memory arrays lose all data whenever the server restarts. **MongoDB** persists data on disk in flexible JSON-like documents (BSON) organized into **Collections** inside a **Database**.

- **MongoDB Atlas:** Managed cloud MongoDB cluster providing a connection URI (`mongodb+srv://...`).
- **MongoDB Compass:** Desktop GUI to visually inspect databases, collections, and documents.
- **Mongoose:** Node.js ODM (Object Data Modeling) library that enforces **Schemas** and creates **Models** to interact with MongoDB.

---

## 2. Core Mongoose CRUD Operations

| Operation | Mongoose Method | Behavior |
| :--- | :--- | :--- |
| Create | `Note.create({ title, description })` | Inserts a new document and returns it |
| Read all | `Note.find()` | Returns an array of all matching documents |
| Read one | `Note.findOne({ _id: id })` | Returns the first matching document or `null` |
| Update | `Note.findOneAndUpdate({ _id: id }, { description }, { new: true })` | Finds and updates matching document |
| Delete | `Note.findOneAndDelete({ _id: id })` | Finds and deletes matching document |

> Never commit your MongoDB connection string (`MONGO_URI`) to Git. Store it in `.env` and load it with `dotenv`.
