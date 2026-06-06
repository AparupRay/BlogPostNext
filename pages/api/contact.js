import { MongoClient } from "mongodb";

async function handler(req, res) {
  if (req.method === "POST") {
    const { email, name, message } = req.body;

    // Basic validation
    if (
      !email ||
      !email.includes("@") ||
      !name ||
      name.trim() === "" ||
      !message ||
      message.trim() === ""
    ) {
      res.status(422).json({ message: "Invalid Input" });
      return;
    }

    const newMessage = { email, name, message };

    let client;
    try {
      console.log("Attempting MongoDB connection...");
      client = await MongoClient.connect(process.env.MONGODB_URI);
      console.log("✓ Connected to MongoDB successfully");

      const db = client.db(process.env.MONGODB_DB_NAME);

      // Insert into "messages" collection
      const result = await db.collection("messages").insertOne(newMessage);

      res.status(201).json({
        message: "Successfully stored message",
        data: { ...newMessage, id: result.insertedId },
      });
    } catch (error) {
      console.error("Error:", error);
      res.status(500).json({ message: "Server error" });
    } finally {
      if (client) {
        await client.close();
      }
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}

export default handler;
