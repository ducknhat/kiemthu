const { validateSymbolInput, validateOrderInput } = require('../webapp/validation');

describe('Kiểm thử hàm validateSymbolInput', () => {
    // TC-UT-001: Symbol là chuỗi rỗng
    test('TC-UT-001: Trả về lỗi khi symbol là chuỗi rỗng', () => {
        const result = validateSymbolInput('');
        expect(result).toEqual({
            isValid: false,
            message: 'Vui lòng nhập mã (vd: BTCUSDT)'
        });
    });

    // TC-UT-002: Symbol là null
    test('TC-UT-002: Trả về lỗi khi symbol là null', () => {
        const result = validateSymbolInput(null);
        expect(result).toEqual({
            isValid: false,
            message: 'Vui lòng nhập mã (vd: BTCUSDT)'
        });
    });

    // TC-UT-003: Symbol là undefined
    test('TC-UT-003: Trả về lỗi khi symbol là undefined', () => {
        const result = validateSymbolInput(undefined);
        expect(result).toEqual({
            isValid: false,
            message: 'Vui lòng nhập mã (vd: BTCUSDT)'
        });
    });

    // TC-UT-004: Symbol hợp lệ
    test('TC-UT-004: Trả về isValid true khi symbol hợp lệ', () => {
        const result = validateSymbolInput('BTCUSDT');
        expect(result).toEqual({
            isValid: true
        });
    });
});

describe('Kiểm thử hàm validateOrderInput', () => {
    // TC-UT-005: Symbol trống
    test('TC-UT-005: Trả về lỗi khi symbol trống', () => {
        const result = validateOrderInput('', '100', '1');
        expect(result).toEqual({
            isValid: false,
            message: 'Vui lòng nhập mã cặp giao dịch (Symbol).'
        });
    });

    // TC-UT-006: PriceStr trống
    test('TC-UT-006: Trả về lỗi khi priceStr trống', () => {
        const result = validateOrderInput('BTCUSDT', '', '1');
        expect(result).toEqual({
            isValid: false,
            message: 'Vui lòng nhập mức giá mua.'
        });
    });

    // TC-UT-007: QtyStr trống
    test('TC-UT-007: Trả về lỗi khi qtyStr trống', () => {
        const result = validateOrderInput('BTCUSDT', '100', '');
        expect(result).toEqual({
            isValid: false,
            message: 'Vui lòng nhập số lượng.'
        });
    });

    // TC-UT-008: Price không phải số (isNaN)
    test('TC-UT-008: Trả về lỗi khi priceStr không phải là số', () => {
        const result = validateOrderInput('BTCUSDT', 'abc', '1');
        expect(result).toEqual({
            isValid: false,
            message: 'Giá đặt mua phải lớn hơn 0.'
        });
    });

    // TC-UT-009: Price nhỏ hơn 0 (âm)
    test('TC-UT-009: Trả về lỗi khi price nhỏ hơn 0', () => {
        const result = validateOrderInput('BTCUSDT', '-50', '1');
        expect(result).toEqual({
            isValid: false,
            message: 'Giá đặt mua phải lớn hơn 0.'
        });
    });

    // TC-UT-010: Price bằng 0
    test('TC-UT-010: Trả về lỗi khi price bằng 0', () => {
        const result = validateOrderInput('BTCUSDT', '0', '1');
        expect(result).toEqual({
            isValid: false,
            message: 'Giá đặt mua phải lớn hơn 0.'
        });
    });

    // TC-UT-011: Qty không phải số (isNaN)
    test('TC-UT-011: Trả về lỗi khi qtyStr không phải là số', () => {
        const result = validateOrderInput('BTCUSDT', '100', 'xyz');
        expect(result).toEqual({
            isValid: false,
            message: 'Số lượng đặt mua phải lớn hơn 0.'
        });
    });

    // TC-UT-012: Qty nhỏ hơn 0 (âm)
    test('TC-UT-012: Trả về lỗi khi qty nhỏ hơn 0', () => {
        const result = validateOrderInput('BTCUSDT', '100', '-0.5');
        expect(result).toEqual({
            isValid: false,
            message: 'Số lượng đặt mua phải lớn hơn 0.'
        });
    });

    // TC-UT-013: Qty bằng 0
    test('TC-UT-013: Trả về lỗi khi qty bằng 0', () => {
        const result = validateOrderInput('BTCUSDT', '100', '0');
        expect(result).toEqual({
            isValid: false,
            message: 'Số lượng đặt mua phải lớn hơn 0.'
        });
    });

    // TC-UT-014: Dữ liệu hợp lệ (số nguyên giá, số thập phân lượng)
    test('TC-UT-014: Trả về isValid true và giá trị đã parse khi tất cả hợp lệ (mẫu 1)', () => {
        const result = validateOrderInput('BTCUSDT', '50000', '0.05');
        expect(result).toEqual({
            isValid: true,
            price: 50000,
            qty: 0.05
        });
    });

    // TC-UT-015: Dữ liệu hợp lệ (số thập phân giá, số nguyên lượng)
    test('TC-UT-015: Trả về isValid true và giá trị đã parse khi tất cả hợp lệ (mẫu 2)', () => {
        const result = validateOrderInput('ETHUSDT', '3500.75', '10');
        expect(result).toEqual({
            isValid: true,
            price: 3500.75,
            qty: 10
        });
    });
});
