import express from 'express';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
const app = express();
const client = new PrismaClient();
app.use(express.json());
app.get("/", (req, res) => {
    res.status(200).send("<h1>welcome to Tasky API</h1>");
});
app.post('/auth/register', async function (req, res) {
    try {
        const { firstName, lastName, emailAddress, username, password } = req.body;
        const hashedpassword = await bcrypt.hash(password, 11);
        await client.user.create({
            data: {
                firstName,
                lastName,
                emailAddress,
                username,
                password: hashedpassword
            }
        });
        res.status(201).json({ message: "Account created successfully" });
    }
    catch (e) {
        res.status(500).json({ message: "something went wrong" });
    }
});
const PORT = 5001;
app.listen(PORT, function () {
    console.log(`App is live at: http://localhost:${PORT}/`);
});
//# sourceMappingURL=index.js.map