import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import userRouter from './routers/userRouter'
import adminRouter from './routers/adminRouter'
import objekatRouter from './routers/objekatRouter'
import sportRouter from './routers/sportRouter'
import porudzbinaRouter from './routers/porudzbinaRouter'
import rezervacijaRouter from './routers/rezervacijaRouter'
import oglasRouter from './routers/oglasRouter'

const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' }))

mongoose.connect('mongodb://127.0.0.1:27017/sporthub')
const conn = mongoose.connection
conn.once('open', ()=>{
    console.log("DB ok")
})

const router = express.Router()
router.use("/", userRouter)
router.use("/admin", adminRouter)
router.use("/objekat", objekatRouter)
router.use("/sport", sportRouter)
router.use("/porudzbine", porudzbinaRouter)
router.use("/rezervacije", rezervacijaRouter)
router.use("/oglasi", oglasRouter)
app.use("/",router)

app.get('/', (req, res)=> {res.send("Hello world!")})
app.listen(4000, ()=>console.log("Express running on port 4000!"))