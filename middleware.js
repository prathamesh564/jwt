
const jwt = require('jsonwebtoken')

const revokeTokens = new Set()

function authenticate(request, response, next){
    const token = request.headers("authorization")

    if(!token)
        reponse.status(401).send("Authorization is missing")

    try{
        const user_metadata = verifyAccess(token)
        if(request.originalUrl == "/admin/dashboard"){
                if(user_metadata.role == "admin")
                {
                     next()
                }else{
                     response.status(401).send("user with insufficient permission")
                }
        }else{
        const student = students
        .where((stu)=>stu.email == user_metadata.email && stu.access ==true)
        }

        if(student.length>0)
        {
                if(user_metadata.role == "admin")
                {
                     next()
                }else{
                     response.status(401).send("user with insufficient permission")
                }
        }
    }catch(error){
        reponse.status(401).send("Authorization failed")
    }
}

module.exports = (authenticate)