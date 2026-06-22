document.addEventListener('DOMContentLoaded', () => {
    // API Keys (Testnet only)
    const apiKey = ENV.BINANCE_API_KEY;
    const apiSecret = ENV.BINANCE_SECRET_KEY;

    // Tab Navigation Elements
    const tabPrice = document.getElementById('tab-price');
    const tabOrder = document.getElementById('tab-order');
    const panelPrice = document.getElementById('panel-price');
    const panelOrder = document.getElementById('panel-order');

    // Price Tab Elements
    const symbolInput = document.getElementById('symbolInput');
    const searchBtn = document.getElementById('searchBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const priceDisplay = document.getElementById('priceDisplay');
    const errorDisplay = document.getElementById('errorDisplay');
    const displaySymbol = document.getElementById('displaySymbol');
    const displayPrice = document.getElementById('displayPrice');
    const errorMessage = document.getElementById('errorMessage');

    // Order Tab Elements
    const orderSymbolInput = document.getElementById('orderSymbol');
    const orderPriceInput = document.getElementById('orderPrice');
    const orderQtyInput = document.getElementById('orderQty');
    const orderBtn = document.getElementById('orderBtn');
    const orderLoadingSpinner = document.getElementById('orderLoadingSpinner');
    const orderDisplay = document.getElementById('orderDisplay');
    const orderErrorDisplay = document.getElementById('orderErrorDisplay');
    const orderErrorMessage = document.getElementById('orderErrorMessage');
    const resOrderId = document.getElementById('resOrderId');
    const resSymbol = document.getElementById('resSymbol');
    const resPrice = document.getElementById('resPrice');
    const resQty = document.getElementById('resQty');
    const resStatus = document.getElementById('resStatus');

    // --- Tab Switching Logic ---
    tabPrice.addEventListener('click', () => {
        tabPrice.classList.add('active');
        tabOrder.classList.remove('active');
        panelPrice.classList.add('active');
        panelOrder.classList.remove('active');
    });

    tabOrder.addEventListener('click', () => {
        tabOrder.classList.add('active');
        tabPrice.classList.remove('active');
        panelOrder.classList.add('active');
        panelPrice.classList.remove('active');
    });

    // --- Price lookup logic ---
    const fetchPrice = async () => {
        const symbol = symbolInput.value.trim().toUpperCase();
        
        const validation = validateSymbolInput(symbol);
        if (!validation.isValid) {
            showError(validation.message);
            return;
        }

        // Show loading state
        priceDisplay.style.display = 'none';
        errorDisplay.style.display = 'none';
        loadingSpinner.style.display = 'block';

        try {
            const response = await fetch(`https://testnet.binance.vision/api/v3/ticker/price?symbol=${symbol}`);
            const data = await response.json();

            loadingSpinner.style.display = 'none';

            if (response.ok && data.price) {
                displaySymbol.textContent = data.symbol;
                
                // Format price
                const numPrice = parseFloat(data.price);
                displayPrice.textContent = numPrice.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 6
                });
                
                priceDisplay.style.display = 'block';
            } else {
                showError(data.msg || "Không tìm thấy mã cặp tiền này.");
            }
        } catch (err) {
            loadingSpinner.style.display = 'none';
            showError("Lỗi kết nối tới Binance API.");
        }
    };

    searchBtn.addEventListener('click', fetchPrice);
    
    symbolInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            fetchPrice();
        }
    });

    function showError(msg) {
        errorMessage.textContent = msg;
        errorDisplay.style.display = 'flex';
    }

    // --- HMAC-SHA256 Signature using Web Crypto API ---
    async function hmacSHA256(secret, message) {
        const encoder = new TextEncoder();
        const keyData = encoder.encode(secret);
        const messageData = encoder.encode(message);
        const cryptoKey = await window.crypto.subtle.importKey(
            "raw",
            keyData,
            { name: "HMAC", hash: { name: "SHA-256" } },
            false,
            ["sign"]
        );
        const signature = await window.crypto.subtle.sign(
            "HMAC",
            cryptoKey,
            messageData
        );
        return Array.from(new Uint8Array(signature))
            .map(b => b.toString(16).padStart(2, "0"))
            .join("");
    }

    // --- Place Order Logic ---
    const placeOrder = async () => {
        const symbol = orderSymbolInput.value.trim().toUpperCase();
        const priceStr = orderPriceInput.value.trim();
        const qtyStr = orderQtyInput.value.trim();

        const validation = validateOrderInput(symbol, priceStr, qtyStr);
        if (!validation.isValid) {
            showOrderError(validation.message);
            return;
        }

        const price = validation.price;
        const qty = validation.qty;

        // Show loading state
        orderDisplay.style.display = 'none';
        orderErrorDisplay.style.display = 'none';
        orderLoadingSpinner.style.display = 'block';

        try {
            const timestamp = Date.now();
            const recvWindow = 5000;
            const params = new URLSearchParams({
                symbol: symbol,
                side: 'BUY',
                type: 'LIMIT',
                timeInForce: 'GTC',
                quantity: qty.toString(),
                price: price.toString(),
                recvWindow: recvWindow.toString(),
                timestamp: timestamp.toString()
            });

            // Generate HMAC signature
            const signature = await hmacSHA256(apiSecret, params.toString());
            params.append('signature', signature);

            const url = `https://testnet.binance.vision/api/v3/order?${params.toString()}`;

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'X-MBX-APIKEY': apiKey
                }
            });

            const data = await response.json();
            orderLoadingSpinner.style.display = 'none';

            if (response.ok) {
                resOrderId.textContent = data.orderId;
                resSymbol.textContent = data.symbol;
                resPrice.textContent = parseFloat(data.price).toLocaleString('en-US');
                resQty.textContent = parseFloat(data.origQty).toString();
                resStatus.textContent = data.status;
                
                orderDisplay.style.display = 'block';
            } else {
                showOrderError(data.msg || "Đặt lệnh thất bại.");
            }
        } catch (err) {
            orderLoadingSpinner.style.display = 'none';
            showOrderError("Lỗi kết nối tới Binance API.");
        }
    };

    orderBtn.addEventListener('click', placeOrder);

    // Press Enter to submit order form fields
    const orderInputs = [orderSymbolInput, orderPriceInput, orderQtyInput];
    orderInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                placeOrder();
            }
        });
    });

    function showOrderError(msg) {
        orderErrorMessage.textContent = msg;
        orderErrorDisplay.style.display = 'flex';
    }
});
