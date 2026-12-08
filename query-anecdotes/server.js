import { randomUUID } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { App } from '@tinyhttp/app'
import { cors } from '@tinyhttp/cors'
import { json } from 'milliparsec'

const dbFile = process.env.DB_FILE || 'db.json'
const app = new App()
app.use(cors())
app.options('*', cors())
app.use(json())

const readDb = async () => {
  try {
    const data = JSON.parse(await readFile(dbFile, 'utf8'))
    return { anecdotes: Array.isArray(data.anecdotes) ? data.anecdotes : [] }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return { anecdotes: [] }
  }
}
const writeDb = async (data) => writeFile(dbFile, JSON.stringify(data, null, 2))

app.get('/anecdotes', async (_req, res) => {
  const db = await readDb()
  res.json(db.anecdotes)
})

app.post('/anecdotes', async (req, res) => {
  const { content } = req.body ?? {}
  if (!content || content.length < 5) {
    return res.status(400).json({ error: 'too short anecdote, must have length 5 or more' })
  }
  const db = await readDb()
  const anecdote = { content, votes: 0, id: randomUUID() }
  db.anecdotes.push(anecdote)
  await writeDb(db)
  res.status(201).json(anecdote)
})

app.put('/anecdotes/:id', async (req, res) => {
  const db = await readDb()
  const index = db.anecdotes.findIndex((item) => item.id === req.params.id)
  if (index === -1) return res.status(404).json({ error: 'anecdote not found' })
  db.anecdotes[index] = { ...req.body, id: req.params.id }
  await writeDb(db)
  res.json(db.anecdotes[index])
})

app.delete('/anecdotes/:id', async (req, res) => {
  const db = await readDb()
  const existing = db.anecdotes.find((item) => item.id === req.params.id)
  if (!existing) return res.status(404).json({ error: 'anecdote not found' })
  db.anecdotes = db.anecdotes.filter((item) => item.id !== req.params.id)
  await writeDb(db)
  res.json(existing)
})

app.listen(3001, () => console.log('Anecdote API listening on http://localhost:3001'))
