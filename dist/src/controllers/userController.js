import bcrypt from 'bcrypt';
import { prisma } from '../prisma.js';
class userController {
    constructor() {
        // FÅ ALLE USERS UD
        this.getRecords = async (req, res) => {
            try {
                const data = await prisma.user.findMany({
                    omit: {
                        password: true,
                        // refreshToken: true
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(`kunne ikke finde brugere i databasen pga. ${error}`);
            }
        };
        // FÅ EN ENKELT BRUGER UD
        this.getRecord = async (req, res) => {
            try {
                const id = Number(req.params.id);
                const data = await prisma.user.findUnique({
                    where: {
                        id: id
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(`kunne ikke finde brugere i databasen pga. ${error}`);
            }
        };
        this.createRecord = async (req, res) => {
            const { password, ...userData } = req.body;
            const hashedPassword = await bcrypt.hash(password, 10);
            try {
                const data = await prisma.user.create({
                    data: {
                        firstname: userData.firstname,
                        lastname: userData.lastname,
                        email: userData.email,
                        password: hashedPassword,
                        isActive: Boolean(userData.isActive)
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(`Kunne ikke oprette bruger, fordi: ${error}`);
            }
        };
        this.updateRecord = async (req, res) => {
            const { id } = req.params;
            const { password, zipcode, isActive, ...userData } = req.body;
            if (typeof password === "string" && password.length > 0) {
                userData.password = await bcrypt.hash(password, 10);
            }
            try {
                const data = await prisma.user.update({
                    where: { id: Number(id) },
                    data: {
                        ...userData,
                        zipcode: Number(zipcode),
                        isActive: Boolean(isActive)
                    }
                });
                res.json(data);
            }
            catch (error) {
                console.error(`Fejl: ${error}`);
            }
        };
        this.deleteRecord = async (req, res) => {
            try {
                const id = Number(req.params.id);
                const userDelete = await prisma.user.delete({
                    where: {
                        id: id
                    }
                });
                return res.json(userDelete);
            }
            catch (error) {
                console.error(`Der er en fejl ved at slette denne bruger: ${error}`);
            }
        };
    }
}
export const UserController = new userController();
