import express from 'express'
import cors from 'cors'
import { FRONTEND_ORIGIN } from './config.js'
import documents from './routes/documents.js'
import costs from './routes/costs.js'
import tasks from './routes/tasks.js'
import timeline from './routes/timeline.js'

const app = express()
app.use(express.json())
app.use(cors({ origin: FRONTEND_ORIGIN }))

app.use('/documents', documents)
app.use('/costs', costs)
app.use('/tasks', tasks)
app.use('/timeline', timeline)

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Errore interno del server' })
})

app.listen(3000, () => console.log('🚀 Backend online su Render'))
