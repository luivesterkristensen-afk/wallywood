import { prisma } from "../src/prisma.js";
import { readFileSync } from "node:fs";
export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
        seed: "tsx ./prisma/seed.ts" // <-- Indsæt reference til seed filen her
    },
    datasource: {
        url: env("DATABASE_URL")
    }
});
const seed = async () => {
    const cartlines = JSON.parse(readFileSync("./prisma/data/cartlines.json", "utf-8"));
    const genres = JSON.parse(readFileSync("./prisma/data/genre.json", "utf-8"));
    const genrePosterRel = JSON.parse(readFileSync("./prisma/data/genrePosterRel.json", "utf-8"));
    const posters = JSON.parse(readFileSync("./prisma/data/poster.json", "utf-8"));
    const users = JSON.parse(readFileSync("./prisma/data/user.json", "utf-8"));
    const userRatings = JSON.parse(readFileSync("./prisma/data/userRatings.json", "utf-8"));
    await prisma.cartlines.deleteMany();
    await prisma.userRating.deleteMany();
    await prisma.genrePosterRel.deleteMany();
    await prisma.genre.deleteMany();
    await prisma.poster.deleteMany();
    await prisma.user.deleteMany();
    await prisma.user.createMany({
        data: users
    });
    await prisma.genre.createMany({
        data: genres
    });
    await prisma.poster.createMany({
        data: posters
    });
    await prisma.genrePosterRel.createMany({
        data: genrePosterRel
    });
    await prisma.cartlines.createMany({
        data: cartlines
    });
    await prisma.userRating.createMany({
        data: userRatings
    });
    console.log("seeding er færdig");
};
seed().finally(() => prisma.$disconnect());
