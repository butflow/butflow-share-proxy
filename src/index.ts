import express from 'express'

const app = express()

// Proxy para a edge function do Supabase
app.get('*', async (req, res) => {
  try {
    const path = req.originalUrl
    const targetUrl = `https://ramuzvkgylyuypusscea.supabase.co/functions/v1/share${path}`
    
    console.log('Proxying to:', targetUrl)
    
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'User-Agent': req.headers['user-agent'] || '',
      },
    })
    
    const html = await response.text()
    
    res.set('Content-Type', 'text/html; charset=utf-8')
    res.set('Cache-Control', 'no-cache')
    res.send(html)
  } catch (error) {
    console.error('Proxy error:', error)
    res.redirect('https://investidores.butflow.com.br')
  }
})

export default app
