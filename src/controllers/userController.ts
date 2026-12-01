import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import { prisma } from '../prisma.js'

class userController {

    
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