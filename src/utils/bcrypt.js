import bcrypt from 'bcrypt'

const salt_count = 10

export async function hashPassword(password){
    return await bcrypt.hash(password,salt_count)
}

export  async function comparePassword(password,hash){
    return await bcrypt.compare(password,hash)
}