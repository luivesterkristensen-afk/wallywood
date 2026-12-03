import { prisma } from '../prisma.js';
class posterController {
    constructor() {
        this.getRecords = async (req, res) => {
            try {
                const genre = typeof req.query.genre === "string"
                    ? req.query.genre
                    : undefined;
                const data = await prisma.poster.findMany({
                    where: genre
                        ? {
                            genres: {
                                some: {
                                    genre: {
                                        slug: genre
                                    }
                                }
                            }
                        }
                        : undefined,
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                        image: true,
                        description: true,
                        price: true,
                        stock: true,
                        genres: {
                            select: {
                                genre: {
                                    select: {
                                        title: true,
                                        slug: true
                                    }
                                }
                            }
                        }
                    }
                });
                return res.json(data);
            }
            catch (error) {
                console.error("Fejl ved hentning af posters fordi", error);
                return res.status(500).json({
                    message: "Kunne ikke hente posters"
                });
            }
        };
        this.getRecordBySlug = async (req, res) => {
            const { slug } = req.params;
            if (typeof slug !== 'string' || !slug.trim()) {
                return res.status(400).json({ error: 'Slug mangler eller er ugyldig' });
            }
            try {
                const data = await prisma.poster.findFirst({
                    where: { slug: slug },
                    include: { genres: true }
                });
                return res.status(200).json(data);
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ error: 'Kunne ikke finde posteren' });
            }
        };
        this.getRecord = async (req, res) => {
            try {
                const id = Number(req.params.id);
                const data = await prisma.poster.findUnique({
                    where: {
                        id: id
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(`kunne ikke finde posteren pga. ${error}`);
            }
        };
        this.createRecord = async (req, res) => {
            const { ...posterData } = req.body;
            try {
                const data = await prisma.poster.create({
                    data: {
                        id: posterData.id,
                        name: posterData.name,
                        slug: posterData.slug,
                        description: posterData.description,
                        image: posterData.image,
                        width: posterData.width,
                        height: posterData.height,
                        price: posterData.price,
                        stock: posterData.stock,
                        createdAt: posterData.createdAt,
                        updatedAt: posterData.updatedAt
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(`Kunne ikke oprette poster, fordi: ${error}`);
                res.status(500).json({
                    message: "Kunne ikke oprette posteren",
                    error: String(error)
                });
            }
        };
        this.updateRecord = async (req, res) => {
            const { id } = req.params;
            const { ...posterData } = req.body;
            try {
                const data = await prisma.poster.update({
                    where: { id: Number(id) },
                    data: {
                        ...posterData
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(`Fejl ved at opdatere denne poster pga: ${error}`);
            }
        };
        this.deleteRecord = async (req, res) => {
            try {
                const id = Number(req.params.id);
                const posterDelete = await prisma.poster.delete({
                    where: {
                        id: id
                    }
                });
                return res.json(posterDelete);
            }
            catch (error) {
                console.error(`Der er en fejl ved at slette denne bruger: ${error}`);
            }
        };
    }
}
export const PosterController = new posterController();
