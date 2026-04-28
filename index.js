const express = require('express')
const line = require('@line/bot-sdk')
const app = express()
const config = {
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.CHANNEL_SECRET
}
const client = new line.Client(config)
app.post('/webhook', line.middleware(config), async (req, res) => {
  try {
    const events = req.body.events
    for (const event of events) {
      if (event.type !== 'message' || event.message.type !== 'text') continue
      const text = event.message.text
      await client.replyMessage(event.replyToken, {
        type: 'text',
        text: `收到：${text}`
      })
    }
    res.sendStatus(200)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})
app.get('/', (req, res) => {
  res.send('LINE BOT RUNNING')
})
app.listen(process.env.PORT || 3000, () => {
  console.log('server running')
})
