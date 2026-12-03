import { Request, Response } from 'express'
import { prisma } from '../prisma.js'

class posterController {

    // SE ALLE POSTERS
    getRecords = async (req: Request, res: Response) => {
  try {
    const genre =
      typeof req.query.genre === "string"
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
  } catch (error) {
    console.error("Fejl ved hentning af posters fordi", error);

    return res.status(500).json({
      message: "Kunne ikke hente posters"
    });
  }
};
  // FIND EN POSTER BASERET PÅ DENS SLUG
 getRecordBySlug = async (req: Request, res: Response) => {
  const { slug } = req.params;

  if (typeof slug !== 'string' || !slug.trim()) {
    return res.status(400).json({ error: 'Slug mangler eller er ugyldig' });
  }

  try {
    const data = await prisma.poster.findFirst({
      where: { slug: slug },
      include: { genres: true }
    })

    return res.status(200).json(data)
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Kunne ikke finde posteren' });
  }
}

    // FIND EN SPECIFIK POSTER
    getRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const data = await prisma.poster.findUnique({
                where: {
                    id: id
                }
            })
            res.json(data)
        } catch (error) {
            console.error(`kunne ikke finde posteren pga. ${error}`);
        }
    }
    
    // LAV EN NY POSTER
    createRecord = async(req: Request, res: Response) => {
            const { ...posterData } = req.body
    
    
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
                })
                res.json(data)
            } catch (error) {
                console.error(`Kunne ikke oprette poster, fordi: ${error}`)
                res.status(500).json({
                    message: "Kunne ikke oprette posteren",
                    error: String(error)
                })
            }
        }
        
        // OPDATER EKSISTERENDE POSTER
        updateRecord = async(req: Request, res: Response) => {
            const { id } = req.params
            const { ...posterData } = req.body

            try {
                const data = await prisma.poster.update({
                    where: {id: Number(id)},
                    data: {
                       ...posterData 
                    }
                })
                res.json(data)
            } catch (error) {
                console.error(`Fejl ved at opdatere denne poster pga: ${error}`)
            }
        }

        // SLET EN POSTER
        deleteRecord = async(req: Request, res: Response) => {
            try {
                const id = Number(req.params.id)
                const posterDelete = await prisma.poster.delete({
                    where: {
                        id: id
                    }
                })
                return res.json(posterDelete)
            } catch (error) {
                console.error(`Der er en fejl ved at slette denne bruger: ${error}`) 
            }
        }

}

export const PosterController = new posterController()