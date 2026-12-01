import { Request, Response } from 'express'
import { prisma } from '../prisma.js'

class posterController {


    getRecords = async(req: Request, res: Response) => {
        try {
            const data = await prisma.poster.findMany({
                
            })
            res.json(data)
        } catch (error) {
            console.error(`Der er en fejl ved at hente posters ${error}`)
        }
    }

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