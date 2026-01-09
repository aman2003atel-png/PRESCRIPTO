import jwt from 'jsonwebtoken'

// Doctor authentication middleware 

const authDoctor =  async (req,res,next) => {
    try{
      const {dtoken} = req.headers
      // console.log(token)
      if(!dtoken) {
        return res.json({succes:false,message:"Not Authorized Login Again"})
      }
      const token_decode = jwt.verify(dtoken,process.env.JWT_SECRET)
      // console.log(token_decode)
      // console.log(req.body)

//in this code shown error of req.body is to be set undefined req.body.userId = token_decode.id 
 
// instead of above line we destrucutre it 
      // req.body = token_decode
      
      // console.log(req.body)

      // this is the best method to work on req.body

      req.body = req.body || {};

      req.body.docId = token_decode.id 
      next()

    } catch (error){
        console.log(error)
        res.json({succes:false, message: error.message})
    }
}
export default authDoctor;