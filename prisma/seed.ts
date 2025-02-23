import { PrismaClient } from "@prisma/client";

async function generateSeed() {
    const prisma = new PrismaClient();

    try {
        await prisma.task.createMany({
            data: [
                {
                    title: "Study Golang",
                    description: "Study Golang at least 1 hour",
                    completed: true,
                },
                {
                    title: "Study Ruby",
                    description: "Study Ruby at least 1 hour",
                    completed: false,
                },
                {
                    title: "Study Rust",
                    description: "Study Rust at least 2 hour",
                    completed: false,
                },
            ],
        });
    } catch (error) {
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

generateSeed().then(() => console.log("Task created"));