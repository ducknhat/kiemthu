# BÀI TẬP LỚN: ĐÁNH GIÁ VÀ KIỂM ĐỊNH CHẤT LƯỢNG PHẦN MỀM (CSE703010)
### 🎓 Học phần: CSE703010 - Đánh giá và kiểm định chất lượng phần mềm
### 👥 Nhóm thực hiện: [Điền thông tin nhóm - Tên, MSSV, Lớp]

---

Dự án này là bài tập lớn thực hành kiểm thử phần mềm toàn diện (kết hợp Kiểm thử đơn vị hộp trắng, Kiểm thử giao diện tự động hộp đen Selenium IDE và Kiểm thử hiệu năng API JMeter) trên môi trường giả lập **Binance Spot Testnet**. 

Dưới đây là hướng dẫn chi tiết về cấu trúc thư mục, cách cấu hình, và cách thực thi chạy từng phần kiểm thử của dự án.

---

## 📂 Cấu trúc thư mục dự án

```text
KiemThu/
├── package.json                        # Cấu hình dự án Node.js & Jest dependency
├── .gitignore                          # Cấu hình git bỏ qua các file rác và file env
├── tests/                              # Thư mục chứa kịch bản kiểm thử đơn vị
│   └── validation.test.js              # 15 ca kiểm thử đơn vị bao phủ 100% các nhánh
├── plans/                              # Kế hoạch & đặc tả chi tiết từng bước xây dựng kịch bản
│
├── webapp/                             # Ứng dụng TradeSimulator (UI Mô phỏng)
│   ├── index.html                      # Giao diện chính (tham chiếu script.js, validation.js, env.js)
│   ├── style.css                       # Định dạng CSS
│   ├── env.js                          # [QUAN TRỌNG] Chứa cấu hình API Key môi trường
│   ├── validation.js                   # Thư viện kiểm dữ liệu nhập độc lập
│   └── script.js                       # Logic tương tác DOM và gọi API Binance
│
├── selenium/                           # Kịch bản kiểm thử tự động UI
│   └── binance_testnet_ui.side         # File dự án Selenium IDE
│
├── jmeter/                             # Kịch bản kiểm thử API & Hiệu năng
│   ├── binance_api_functional.jmx      # Test chức năng API (Public & Private)
│   ├── binance_api_loadtest.jmx        # Test chịu tải (Load Test 50 users)
│   └── scripts/
│       └── hmac_signature.groovy       # Mã nguồn Groovy tính chữ ký SHA256
│
└── docs/                               # Tài liệu lý thuyết và báo cáo kiểm thử
    ├── srs.md                          # Đặc tả yêu cầu phần mềm (kèm NFR, Glossary)
    ├── test_plan.md                    # Kế hoạch kiểm thử (kèm White-box, Levels)
    ├── test_cases.md                   # Danh sách ca kiểm thử (kèm Unit Test cases)
    ├── rtm.md                          # Ma trận truy vết yêu cầu (kèm Unit Test mapping)
    ├── whitebox_analysis.md            # Phân tích hộp trắng: CFG & Complexity
    └── test_report.md                  # Báo cáo kết quả kiểm thử (kèm Jest Report)
```

---

## ⚙️ 1. Cấu hình biến môi trường (API Key)

Các API Key và Secret Key sử dụng trong dự án thuộc mạng thử nghiệm **Binance Spot Test Network** (không sử dụng tài sản thực tế).

Để bảo mật, dự án đã tách API Key ra file cấu hình độc lập. Trước khi chạy Web App, hãy đảm bảo tệp **`webapp/env.js`** có nội dung như sau:




> [!WARNING]
> Nếu bạn thay đổi thông tin xác thực trên, hãy đảm bảo cập nhật đồng bộ ở cả:
> 1. File `webapp/env.js`.
> 2. Khai báo biến `API_KEY` và `SECRET_KEY` trong phần **User Defined Variables** của cả hai file kịch bản JMeter (`binance_api_functional.jmx` và `binance_api_loadtest.jmx`).

---

## 🧪 2. Chạy Kiểm thử đơn vị Hộp trắng (Jest Unit Test)

Kịch bản kiểm thử đơn vị được thiết kế dựa trên kỹ thuật phân tích dòng điều khiển (CFG) để bao phủ 100% logic của file `webapp/validation.js`.

**Thao tác thực hiện:**
1. Mở Terminal/PowerShell tại thư mục gốc `KiemThu/`.
2. Cài đặt thư viện:
   ```bash
   npm install
   ```
3. Chạy test cases để lấy báo cáo độ bao phủ:
   ```bash
   npm test
   ```
4. **Kết quả mong đợi:** 15/15 ca kiểm thử báo `PASS`. Bảng Code Coverage hiển thị 100% Statements, Branches, Functions và Lines.

---

## 🌐 3. Khởi chạy Ứng dụng TradeSimulator (Web App)

Để tự tay trải nghiệm hoặc dùng làm môi trường cho Selenium kiểm thử UI, bạn cần mở Web App.

**Thao tác thực hiện:**
- **Cách 1 (Đơn giản nhất):** Truy cập vào thư mục `webapp/`, click đúp chuột vào file `index.html` để mở trực tiếp trên trình duyệt.
- **Cách 2 (Khuyến nghị với VS Code):** Cài đặt extension **Live Server**. Click chuột phải vào file `webapp/index.html` -> Chọn **Open with Live Server**. Ứng dụng sẽ chạy tại `http://127.0.0.1:5500/webapp/index.html`.

---

## 🤖 4. Chạy Kiểm thử tự động Giao diện Hộp đen (Selenium IDE)

Kịch bản tự động hóa trên trình duyệt sẽ tự gõ mã tiền tệ, tự bấm nút đặt lệnh và tự kiểm tra các thông báo lỗi hiển thị (validate).

**Thao tác thực hiện:**
1. Mở trình duyệt Chrome/Firefox và mở Web App ở bước 3.
2. Cài đặt tiện ích mở rộng **Selenium IDE** trên trình duyệt.
3. Mở Selenium IDE, chọn **"Open an existing project"** và mở file `selenium/binance_testnet_ui.side`.
4. Nhấn biểu tượng **"Run all tests"** (hình tam giác đôi) để chạy cả 6 ca kiểm thử.
5. **Kết quả mong đợi:** Các dòng lệnh chạy và trả về màu xanh (Passed).

---

## 📊 5. Chạy Kiểm thử chức năng API (JMeter Functional Test)

File kịch bản: `jmeter/binance_api_functional.jmx` (Kiểm tra API Public lấy giá và API Private đặt lệnh với chữ ký số).

**Thao tác thực hiện (Giao diện đồ họa - GUI Mode):**
1. Mở Apache JMeter (chạy file `bin/jmeter.bat` hoặc `bin/jmeter`).
2. Vào **File** -> **Open**, chọn file `jmeter/binance_api_functional.jmx`.
3. Trong cây thư mục bên trái, nhấp vào Listener **"View Results Tree"** của từng Thread Group.
4. Nhấn nút **Start** (mũi tên xanh lá) trên thanh công cụ.
5. **Kết quả mong đợi:** Các Request hiển thị màu xanh lá với HTTP Response Code 200 (hoặc 400/401 đối với kịch bản test lỗi cố ý).

---

## ⚡ 6. Chạy Kiểm thử Hiệu năng chịu tải (JMeter Load Test)

File kịch bản: `jmeter/binance_api_loadtest.jmx` (Mô phỏng 50 Users đồng thời gửi request trong 10 giây).

> [!IMPORTANT]
> Luôn chạy Load Test bằng chế độ Dòng lệnh (Non-GUI mode) để tránh bị thắt cổ chai tài nguyên do giao diện đồ họa JMeter, giúp kết quả báo cáo chính xác hơn.

**Thao tác thực hiện:**
1. Mở Terminal/PowerShell.
2. Chạy lệnh sau (điều chỉnh đường dẫn thư mục `jmeter` cho phù hợp với máy của bạn):
   ```bash
   jmeter -n -t jmeter/binance_api_loadtest.jmx -l jmeter/loadtest_results.jtl -e -o jmeter/loadtest_report/
   ```
3. Sau khi chạy xong, mở thư mục `jmeter/loadtest_report/` và click đúp vào file `index.html` để xem Dashboard thống kê hiệu năng.
4. **Kết quả mong đợi:** Tỷ lệ Error % < 1%, Average Response Time ổn định ở mức thấp (dưới 1000ms).
