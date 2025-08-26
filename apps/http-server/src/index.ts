import express from "express";
import { client } from "@repo/db/client";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("server is running");
})

app.post("/signup", async (req, res) => {
    const { username } = req.body;

    try {
        const user = await client.user.create({
            data: { username },
        });

        res.status(200).json({
            message: "Signup successful",
            id: user.id,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating user" });
    }
});

app.listen(4000, () => {
    console.log("http Server running on PORT 4000 ");
});