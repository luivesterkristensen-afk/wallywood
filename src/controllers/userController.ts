import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import { prisma } from '../prisma.js'

class userController {

    // FÅ ALLE USERS UD
    getRecords = async(req: Request, res: Response) => {
        try {
            const data = await prisma.user.findMany({
                omit: {
                    password: true,
                    refreshToken: true
                }
            })
            res.json(data)
        } catch (error) {
            console.error(`kunne ikke finde brugere i databasen pga. ${error}`);
        }
}

    // FÅ EN ENKELT BRUGER UD
    getRecord = async(req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)
        const data = await prisma.user.findUnique({
            where: {
                id: id
            }
        })
        res.json(data)
    } catch (error) {
        console.error(`kunne ikke finde brugere i databasen pga. ${error}`);
    }
}
    // LAV EN NY BRUGER
    createRecord = async(req: Request, res: Response) => {
        const { password, ...userData } = req.body

        const hashedPassword = await bcrypt.hash(password, 10)

        try {
            const data = await prisma.user.create({
                data: {
                    firstname: userData.firstname,
                    lastname: userData.lastname,
                    email: userData.email,
                    password: hashedPassword,
                    isActive: Boolean(userData.isActive)
                }
            })
            res.json(data)
        } catch (error) {
            console.error(`Kunne ikke oprette bruger, fordi: ${error}`)
        }
    }
    // OPDATER EN EKSISTERENDE BRUGER
    updateRecord = async(req: Request, res: Response) => {
        const { id } = req.params
        const { password, isActive, ...userData } = req.body

        if (typeof password === "string" && password.length > 0) {
            userData.password = await bcrypt.hash(password, 10)
        }

        try {
            const data = await prisma.user.update({
                where: {id: Number(id)},
                data: {
                    ...userData,
                    isActive: Boolean(isActive)
                }
            })
            res.json(data)
        } catch (error) {
            console.error(`Fejl: ${error}`)
        }
    }
    
    // SLET EN BRUGER
    deleteRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const userDelete = await prisma.user.delete({
                where: {
                    id: id
                }
            })
            return res.json(userDelete);
        } catch (error) {
           console.error(`Der er en fejl ved at slette denne bruger: ${error}`) 
        }
    }
}

export const UserController = new userController()