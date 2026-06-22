/**
 * Thư viện các hàm kiểm thử dữ liệu nhập vào (Validation) cho ứng dụng TradeSimulator.
 * Được thiết kế để chạy tương thích cả trên trình duyệt (Browser) và môi trường Node.js (Jest).
 */

function validateSymbolInput(symbol) {
    if (!symbol) {
        return { isValid: false, message: "Vui lòng nhập mã (vd: BTCUSDT)" };
    }
    return { isValid: true };
}

function validateOrderInput(symbol, priceStr, qtyStr) {
    if (!symbol) {
        return { isValid: false, message: "Vui lòng nhập mã cặp giao dịch (Symbol)." };
    }
    if (!priceStr) {
        return { isValid: false, message: "Vui lòng nhập mức giá mua." };
    }
    if (!qtyStr) {
        return { isValid: false, message: "Vui lòng nhập số lượng." };
    }

    const price = parseFloat(priceStr);
    const qty = parseFloat(qtyStr);

    if (isNaN(price) || price <= 0) {
        return { isValid: false, message: "Giá đặt mua phải lớn hơn 0." };
    }
    if (isNaN(qty) || qty <= 0) {
        return { isValid: false, message: "Số lượng đặt mua phải lớn hơn 0." };
    }

    return { isValid: true, price, qty };
}

// Xuất module phục vụ cho việc chạy Unit Test bằng Jest trên môi trường Node.js
/* istanbul ignore next */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateSymbolInput,
        validateOrderInput
    };
}
