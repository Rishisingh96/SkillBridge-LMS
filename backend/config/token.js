import jwt from "jsonwebtoken"

const genToken = async (userId, sessionId = null) =>{
    try{
        const token = await jwt.sign({userId, sessionId}, process.env.JWT_SECRET, {expiresIn: "7d"})
        return token
    }catch (error) {
        console.log(error)
        throw error
    }
}

export default genToken