import { Request, Response } from 'express'
import { prisma } from '../prisma.js'

class genreController {

    // FÅ ALLE GENRER
    getRecords = async(req: Request, res: Response) => {
        try {
            const data = await prisma.genre.findMany({
                
            })
            res.json(data)
        } catch (error) {
            console.error(`Der er en fejl ved at hente genrer ${error}`)
        }
    }

    // FÅ EN ENKELT GENRE UD
    getRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const data = await prisma.genre.findUnique({
                where: {
                    id: id
                }
            })
            res.json(data)
        } catch (error) {
            console.error(`kunne ikke finde genren pga. ${error}`);
        }
    }

    // LAV EN GENRE
    createRecord = async(req: Request, res: Response) => {
            const { ...genreData } = req.body
    
    
            try {
                const data = await prisma.genre.create({
                    data: {
                        id: genreData.id,
                        title: genreData.title,
                        slug: genreData.slug,
                        createdAt: genreData.createdAt,
                        updatedAt: genreData.updatedAt  
                    }
                })
                res.json(data)
            } catch (error) {
                console.error(`Kunne ikke oprette genren, fordi: ${error}`)
                res.status(500).json({
                    message: "Kunne ikke oprette genren",
                    error: String(error)
                })
            }
        }

        // OPDATER EN EKSISTERENDE GENRE
        updateRecord = async(req: Request, res: Response) => {
            const { id } = req.params
            const { ...genreData } = req.body

            try {
                const data = await prisma.genre.update({
                    where: {id: Number(id)},
                    data: {
                       ...genreData 
                    }
                })
                res.json(data)
            } catch (error) {
                console.error(`Fejl ved at opdatere denne genre: ${error}`)
            }
        }

        // SLET EN GENRE
        deleteRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const genreDelete = await prisma.genre.delete({
                where: {
                    id: id
                }
            })
            return res.json(genreDelete);
        } catch (error) {
           console.error(`Der er en fejl ved at slette denne bruger: ${error}`) 
        }
    }

}

export const GenreController = new genreController()