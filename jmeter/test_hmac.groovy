import javax.crypto.Mac
import javax.crypto.spec.SecretKeySpec

def secretKey = "IAX55r9Ryv9hGVmNtyNs1Te2norg4ocf3ki1AOb5UhuLYl8xVJF0jduE5A9sEBdi"
def queryString = "symbol=BTCUSDT&side=BUY&type=LIMIT&timeInForce=GTC&quantity=0.001&price=50000&timestamp=1782033435116"

Mac hmac = Mac.getInstance("HmacSHA256")
SecretKeySpec keySpec = new SecretKeySpec(secretKey.getBytes("UTF-8"), "HmacSHA256")
hmac.init(keySpec)
byte[] hash = hmac.doFinal(queryString.getBytes("UTF-8"))

def signature1 = hash.collect { String.format('%02x', it) }.join('')
def signature2 = hash.collect { String.format('%02x', it & 0xFF) }.join('')

println "Sig1 (current JMeter): " + signature1
println "Sig2 (correct bitwise): " + signature2
