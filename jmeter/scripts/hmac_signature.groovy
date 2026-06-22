import javax.crypto.Mac
import javax.crypto.spec.SecretKeySpec

// Lay Secret Key tu bien JMeter (da khai bao trong User Defined Variables)
def secretKey = vars.get("SECRET_KEY")

// Lay timestamp hien tai (milliseconds)
def timestamp = String.valueOf(System.currentTimeMillis())
vars.put("timestamp", timestamp)

// Lay cac tham so giao dich tu bien JMeter (hoac dung mac dinh neu khong co)
def symbol = vars.get("order_symbol") ?: "BTCUSDT"
def side = vars.get("order_side") ?: "BUY"
def type = vars.get("order_type") ?: "LIMIT"
def timeInForce = vars.get("order_timeInForce") ?: "GTC"
def quantity = vars.get("order_quantity") ?: "0.001"
def price = vars.get("order_price") ?: "50000"

// Xay dung query string
def queryString = "symbol=${symbol}&side=${side}&type=${type}&timeInForce=${timeInForce}&quantity=${quantity}&price=${price}&timestamp=${timestamp}"
vars.put("query_string", queryString)

// Tao chu ky HMAC-SHA256
Mac hmac = Mac.getInstance("HmacSHA256")
SecretKeySpec keySpec = new SecretKeySpec(secretKey.getBytes("UTF-8"), "HmacSHA256")
hmac.init(keySpec)
byte[] hash = hmac.doFinal(queryString.getBytes("UTF-8"))

// Chuyen byte array sang chuoi hex
def signature = hash.collect { String.format('%02x', it) }.join('')
vars.put("signature", signature)

// Log de kiem tra trong Console cua JMeter
log.info("[HMAC] Query String: " + queryString)
log.info("[HMAC] Signature: " + signature)
