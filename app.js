const express = require('express')
const app = express()
const port = 3000
const path = require('path')
const root = path.join(__dirname, 'public')

const jokes = [
    { id: 1, 
      joke: 'Why don’t scientists trust atoms?', 
      punchline: 'Because they make up everything.' 
    },
    { id: 2, 
      joke: 'Why did the scarecrow win an award?', 
      punchline: 'Because he was outstanding in his field.' 
    },
    { id: 3, 
      joke: 'What do you call fake spaghetti?', 
      punchline: 'An impasta!' 
    },
    { id: 4, 
      joke: 'Why couldn’t the leopard play hide and seek?', 
      punchline: 'Because he was always spotted.' 
    },
    { id: 5, 
      joke: 'Why did the coffee file a police report?', 
      punchline: 'It got mugged.' 
    }

]

app.listen(port, () => console.log(`http://localhost:${port}/`))

app.use(express.json())
app.use(express.static('public'))


app.get('/', (request, response) => {
    response.sendFile('index.html', {root})
})

app.get('/api/v1/random-joke', (request, response) => {
    const random = Math.floor(Math.random() * jokes.length)
    response.send(jokes[random]) 

})   

