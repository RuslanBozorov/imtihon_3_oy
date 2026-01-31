import jwt from 'jsonwebtoken'
import { config } from 'dotenv'

config()

const secret = process.env.JWT_PASSWORD

export const sign = (payload) => {
    return jwt.sign(payload, secret, { expiresIn: '24h' })
}

export const verify = (token) => {
    return jwt.verify(token, secret)
}
