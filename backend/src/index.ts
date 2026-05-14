import exp  from 'express'

import {connect} from 'mongoose';
import {config} from 'dotenv'

import { userRouter } from './routes/UserRoutes';
import { productRoute } from './routes/ProductRoutes';
import cors from 'cors';



config()
const app = exp();
app.use (cors({
  origin:" "
}))
app.use(exp.json());
const port = process.env['PORT'];
const dburl = process.env['DBURL']!;

connect(dburl)
.then(()=>{
    console.log("database connect")
    app.listen(port, ()=>{
        console.log(`server is listening at ${port}`)
    })
})
.catch(()=>{
    console.log("database not connect")
    process.exit(1);
})

app.use('/api', userRouter)
app.use('/api',productRoute)