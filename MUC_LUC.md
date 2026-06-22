# MỤC LỤC BÁO CÁO BÀI TẬP LỚN
### Học phần: CSE703010 – Đánh giá và Kiểm định Chất lượng Phần mềm
### Đề tài: Kiểm thử tự động Giao diện (UI) và Kiểm thử Hiệu năng API cho Hệ thống giao dịch tiền điện tử (Binance Spot Testnet)

---

**TÓM TẮT**

**BẢNG PHÂN CHIA CÔNG VIỆC**

**DANH MỤC BẢNG BIỂU**

**DANH MỤC HÌNH ẢNH**

---

## PHẦN I: TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM (Software Requirement Specification – SRS)

1. Giới thiệu đề tài
   - 1.1. Mục đích
   - 1.2. Phạm vi sử dụng
   - 1.3. Từ điển thuật ngữ
   - 1.4. Tổng quát
2. Các yêu cầu chức năng
   - 2.1. Các tác nhân (Actors)
   - 2.2. Các chức năng của hệ thống
   - 2.3. Sơ đồ chức năng
   - 2.4. Biểu đồ Use Case tổng quan
   - 2.5. Quy trình nghiệp vụ
     - 2.5.1. Quy trình tra cứu tỷ giá cặp tiền tệ
     - 2.5.2. Quy trình đặt lệnh mua Limit
   - 2.6. Đặc tả Use Case
     - 2.6.1. UC01 – Tra cứu tỷ giá cặp tiền tệ (trên Custom UI)
     - 2.6.2. UC02 – Đặt lệnh mua Limit trên Custom UI
3. Mô hình hóa yêu cầu
   - 3.1. Biểu đồ Use Case phân rã
   - 3.2. Biểu đồ tuần tự (Sequence Diagram)
   - 3.3. Biểu đồ hoạt động (Activity Diagram)
4. Các yêu cầu phi chức năng
   - 4.1. Tính bảo mật (Security)
   - 4.2. Hiệu năng và tải (Performance & Scalability)
   - 4.3. Tính khả dụng và trải nghiệm người dùng (Usability)
   - 4.4. Độ tin cậy và tính toàn vẹn dữ liệu (Reliability)

---

## PHẦN II: KẾ HOẠCH KIỂM THỬ PHẦN MỀM (Test Plan)

1. Giới thiệu
   - 1.1. Mục đích
   - 1.2. Tổng quan
   - 1.3. Phạm vi
   - 1.4. Đối tượng sử dụng tài liệu
2. Những yêu cầu về tài nguyên
   - 2.1. Phần cứng
   - 2.2. Phần mềm
   - 2.3. Công cụ kiểm thử (Jest, Selenium IDE, Apache JMeter, Groovy)
   - 2.4. Môi trường kiểm thử (Binance Spot Testnet)
3. Phạm vi kiểm thử
   - 3.1. Những chức năng được kiểm thử
     - 3.1.1. Tra cứu tỷ giá cặp tiền tệ (UI + API)
     - 3.1.2. Đặt lệnh mua Limit (UI + API)
     - 3.1.3. Validation dữ liệu đầu vào (Unit Test)
   - 3.2. Những chức năng chưa được kiểm thử (Out-of-Scope)
4. Chiến lược kiểm thử
   - 4.1. Phương pháp kiểm thử hộp đen (Black-box Testing)
     - Phân vùng tương đương (Equivalence Partitioning – EP)
     - Phân tích giá trị biên (Boundary Value Analysis – BVA)
   - 4.2. Phương pháp kiểm thử hộp trắng (White-box Testing)
     - Bao phủ nhánh quyết định (Branch Coverage)
     - Đồ thị luồng kiểm soát (Control Flow Graph – CFG)
   - 4.3. Các cấp độ kiểm thử (Testing Levels)
     - Kiểm thử đơn vị (Unit Test) – Jest
     - Kiểm thử hệ thống (System Test) – Selenium IDE
     - Kiểm thử hiệu năng (Performance Test) – Apache JMeter
5. Điều kiện chấp nhận (Exit Criteria)
6. Phân loại lỗi (Defect Tracking)
   - 6.1. Phân loại mức độ lỗi
   - 6.2. Quy trình xử lý lỗi

---

## PHẦN III: THỰC HIỆN KIỂM THỬ (Test Execution)

1. Cài đặt môi trường kiểm thử
   - 1.1. Thiết lập môi trường phát triển (Node.js, npm)
   - 1.2. Cấu hình API Key & Secret Key (webapp/env.js)
2. Kiểm thử hộp trắng (White-box Testing)
   - 2.1. Phân tích đồ thị luồng kiểm soát (CFG) hàm `validateOrderInput`
   - 2.2. Tính toán độ phức tạp chu trình (Cyclomatic Complexity)
   - 2.3. Ma trận bao phủ nhánh (Branch Coverage Matrix)
   - 2.4. Thiết kế ca kiểm thử đơn vị (15 Unit Test Cases)
   - 2.5. Kết quả chạy kiểm thử Jest và báo cáo Code Coverage
3. Kiểm thử hộp đen (Black-box Testing)
   - 3.1. Thiết kế ca kiểm thử giao diện (Selenium IDE)
     - TC-UI-001: Tra cứu mã cặp tiền hợp lệ
     - TC-UI-002: Xử lý khi nhập mã sai
     - TC-UI-003: Chuyển đổi tab sang form đặt lệnh
     - TC-UI-004: Đặt lệnh mua Limit thành công
     - TC-UI-005: Đặt lệnh thiếu trường dữ liệu
     - TC-UI-006: Đặt lệnh với số lượng không hợp lệ
   - 3.2. Thiết kế ca kiểm thử chức năng API (JMeter)
     - TC-API-001: Gọi API Public lấy giá hợp lệ
     - TC-API-002: Gọi API Public lấy giá sai mã
     - TC-API-003: Đặt lệnh (Private API) thiếu chữ ký
     - TC-API-004: Đặt lệnh thành công (Private API)
4. Cài đặt và sử dụng công cụ kiểm thử
   - 4.1. Kiểm thử đơn vị với Jest Framework
   - 4.2. Kiểm thử giao diện với Selenium IDE
   - 4.3. Kiểm thử API với Apache JMeter
     - Cấu hình JMeter Test Plan
     - Script Groovy tạo chữ ký HMAC-SHA256
5. Kiểm thử hiệu năng chịu tải (Load Testing)
   - 5.1. Cấu hình kịch bản Load Test (50 Users, Ramp-up 10s, Loop 2)
   - 5.2. Kết quả Load Test (Summary Report, Dashboard)

---

## PHẦN IV: BÁO CÁO PHÂN TÍCH TỔNG HỢP (Test Report)

1. Phạm vi báo cáo
2. Kết quả kiểm thử theo từng cấp độ
   - 2.1. Kết quả kiểm thử đơn vị hộp trắng (Jest Unit Test)
     - Tổng hợp kết quả: 15/15 PASS
     - Báo cáo bao phủ mã nguồn (Code Coverage): 100%
   - 2.2. Kết quả kiểm thử giao diện tự động (Selenium IDE)
     - Tổng hợp kết quả: 6/6 PASS
     - Nhận xét chi tiết từng ca kiểm thử
   - 2.3. Kết quả kiểm thử chức năng API (JMeter Functional)
     - Tổng hợp kết quả: 4/4 PASS
     - Phân tích HTTP Response Code và JSON Response
   - 2.4. Kết quả kiểm thử hiệu năng chịu tải (JMeter Load Test)
     - Tổng số Samples, Average Response Time, Error Rate, Throughput
     - Dashboard thống kê hiệu năng
3. Ma trận truy vết yêu cầu (Requirement Traceability Matrix – RTM)
4. Báo lỗi (Defect Report)
5. Tổng kết và đánh giá
   - 5.1. Đánh giá tổng quan kết quả kiểm thử
   - 5.2. Nhận xét ưu/nhược điểm
   - 5.3. Đề xuất cải tiến

---

## TÀI LIỆU THAM KHẢO

---

## PHỤ LỤC

- Phụ lục A: Mã nguồn ứng dụng TradeSimulator (webapp/)
- Phụ lục B: File kịch bản Selenium IDE (selenium/binance_testnet_ui.side)
- Phụ lục C: File kịch bản JMeter (jmeter/*.jmx)
- Phụ lục D: Script Groovy tạo chữ ký HMAC-SHA256 (jmeter/scripts/hmac_signature.groovy)
- Phụ lục E: Báo cáo Code Coverage chi tiết (coverage/)
- Phụ lục F: Dashboard Load Test (jmeter/loadtest_report/)
