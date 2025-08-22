import express from 'express'
import cors from 'cors'
import { encode, decode, countTokens } from 'gpt-tokenizer'

const app = express()
const PORT = process.env.PORT

app.use(cors(
    {
        origin: 'http://localhost:5173',
        credentials: true,
        methods: ['POST']
    }
))
app.use(express.json())

app.post('/encode', (req, res) => {
    const {text} = req.body
    if(text.trim() === ''){
        res.status(400).json({error: 'text is required'})
    }
    const totalTokenCount = countTokens(text)
    const token = encode(text)
    res.status(200).json({encodedText: token, totalTokenCount})
})

app.post('/decode', (req, res) => {
    const {token} = req.body
    if(!token || token.length === 0 ){
        res.status(400).json({error: 'token is required'})
    }

    const value = decode(token)
    res.status(200).json({decodedText: value})
})



app.listen(PORT, function(){
    console.log(`sever is running on port ${PORT}`)
})
