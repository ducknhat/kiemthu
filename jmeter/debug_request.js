const crypto = require('crypto');

const apiKey = 'WJ1AzpA2FsR4oXxPiLXEp8WqSH4VRMMdUcHUbr38ZJCa9i4oYeI7RHULAtaoEaWH';
const secretKey = 'IAX55r9Ryv9hGVmNtyNs1Te2norg4ocf3ki1AOb5UhuLYl8xVJF0jduE5A9sEBdi';

const timestamp = Date.now();
const queryString = `symbol=BTCUSDT&side=BUY&type=LIMIT&timeInForce=GTC&quantity=0.001&price=50000&timestamp=${timestamp}`;

const signature = crypto.createHmac('sha256', secretKey).update(queryString).digest('hex');

const body = `${queryString}&signature=${signature}`;

fetch('https://testnet.binance.vision/api/v3/order', {
  method: 'POST',
  headers: {
    'X-MBX-APIKEY': apiKey,
    'Content-Type': 'application/x-www-form-urlencoded'
  },
  body: body
})
.then(res => res.text().then(text => ({ status: res.status, text })))
.then(res => console.log(res))
.catch(err => console.error(err));
