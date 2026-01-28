import * as bcrypt from 'bcrypt'
import * as dotenv from 'dotenv'
dotenv.config();


const saltRounds = Number(process.env.SALTROUNDS) || 10;

export const hashPassword = async (password: string): Promise<string> => {
    return bcrypt.hash(password, saltRounds);
};


export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
    return bcrypt.compare(password, hashedPassword);
};
