---
name: dgt-infosec-level3-proposal
description: >-
  Kích hoạt khi: Doanh nghiệp vận hành hệ thống thông tin thuộc tiêu chí Cấp độ 3 (phục vụ số lượng lớn người dùng, xử lý dữ liệu nhạy cảm hoặc giao dịch tài chính) theo NĐ 331/2026/NĐ-CP. Lập Hồ sơ đề xuất cấp độ An toàn thông tin Cấp độ 3 theo Nghị định 331/2026/NĐ-CP và TCVN 11930:2017 cho các hệ thống thông tin quan trọng, sàn TMĐT lớn, cổng thanh toán hoặc hệ thống xử lý dữ liệu cá nhân quy mô lớn. Đầu ra: Tờ trình và Thuyết minh Hồ sơ đề xuất cấp độ ATTT Cấp độ 3 chuẩn NĐ 331/2026/NĐ-CP.
---

# Lập Hồ sơ đề xuất cấp độ An toàn thông tin Cấp độ 3 theo NĐ 331/2026

> **Nhóm chuyên môn:** TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân | **Repository:** `vbc-official/dgt-infosec-level3-proposal`

## 1. Khi nào kích hoạt
- Doanh nghiệp vận hành hệ thống thông tin thuộc tiêu chí Cấp độ 3 (phục vụ số lượng lớn người dùng, xử lý dữ liệu nhạy cảm hoặc giao dịch tài chính) theo NĐ 331/2026/NĐ-CP.
- Cần lập Hồ sơ đề xuất cấp độ trình cơ quan chuyên trách về an toàn thông tin (Cục An toàn thông tin / Bộ Công an) thẩm định.
- Triển khai phương án bảo đảm an toàn thông tin theo cấp độ đã được phê duyệt (kỹ thuật và quản lý).

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Luật An toàn thông tin mạng và các văn bản sửa đổi, bổ sung về bảo đảm an toàn hệ thống thông tin theo cấp độ.
- Nghị định 331/2026/NĐ-CP - quy định mới về tiêu chí phân loại, trình tự lập, thẩm định và phê duyệt Hồ sơ đề xuất cấp độ ATTT.
- TCVN 11930:2017 và Thông tư hướng dẫn về yêu cầu cơ bản bảo đảm an toàn hệ thống thông tin theo từng cấp độ (Cấp độ 1-5).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin chủ quản hệ thống** | Pháp nhân chủ quản, đơn vị vận hành trực tiếp, bộ phận chuyên trách ATTT và người chịu trách nhiệm chính. |
| **Kiến trúc hạ tầng & mạng** | Sơ đồ mạng logic/vật lý, danh sách máy chủ, thiết bị tường lửa, WAF, IPS/IDS, SIEM, phân vùng DMZ/Internal. |
| **Quy mô dữ liệu & người dùng** | Số lượng tài khoản, lưu lượng giao dịch, loại dữ liệu lưu trữ và mức độ ảnh hưởng nếu hệ thống gián đoạn. |
| **Hiện trạng quy trình & nhân sự** | Quy chế ATTT nội bộ, quy trình sao lưu, ứng cứu sự cố, kiểm thử xâm nhập (pentest) và chứng chỉ nhân sự. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Xác định phạm vi hệ thống và luận chứng Cấp độ 3
  - Đánh giá hệ thống theo các tiêu chí của NĐ 331/2026/NĐ-CP (tính chất thông tin, quy mô người dùng, mức độ tác động xã hội/kinh tế).
  - Xác định ranh giới hệ thống thông tin Cấp độ 3 (phân tách với hệ thống văn phòng nội bộ nếu cần).

### Bước 2: Đánh giá khoảng cách (Gap Analysis) theo TCVN 11930:2017
  - Đối chiếu hiện trạng với bộ yêu cầu bảo đảm ATTT Cấp độ 3: Bảo vệ mạng, Bảo vệ máy chủ/ứng dụng, Bảo vệ dữ liệu và Quản lý vận hành.
  - Lập danh sách các hạng mục chưa đạt (ví dụ: thiếu giám sát tập trung SIEM/SOC, chưa có xác thực đa yếu tố cho quản trị, thiếu pentest định kỳ).

### Bước 3: Lập Thuyết minh Hồ sơ đề xuất cấp độ và Phương án bảo đảm
  - Soạn Tờ trình và Thuyết minh Hồ sơ đề xuất cấp độ theo đúng mẫu biểu của NĐ 331/2026/NĐ-CP.
  - Xây dựng Phương án bảo đảm ATTT chi tiết (kèm lộ trình đầu tư thiết bị/giải pháp kỹ thuật để lấp đầy các điểm chưa đạt).

### Bước 4: Nộp hồ sơ thẩm định và hoàn thiện theo ý kiến cơ quan chuyên môn
  - Gửi hồ sơ tới cơ quan có thẩm quyền thẩm định theo phân cấp của NĐ 331/2026/NĐ-CP.
  - Giải trình kỹ thuật, bổ sung sơ đồ mạng hoặc quy trình vận hành theo văn bản góp ý thẩm định.

### Bước 5: Triển khai phương án đã duyệt và kiểm tra đánh giá định kỳ
  - Thực hiện đầy đủ phương án bảo đảm ATTT Cấp độ 3 trong thời hạn quy định sau khi có Quyết định phê duyệt.
  - Tổ chức kiểm tra, đánh giá ATTT và diễn tập ứng cứu sự cố tối thiểu 01 lần/năm đối với hệ thống Cấp độ 3.

## 5. Công thức & Quy tắc kiểm soát
- Nguyên tắc phân cấp Cấp độ 3: Hệ thống phục vụ đông đảo người dùng, xử lý dữ liệu cá nhân nhạy cảm quy mô lớn hoặc gây gián đoạn diện rộng khi gặp sự cố.
- Chu kỳ kiểm tra bắt buộc: Hệ thống Cấp độ 3 phải được kiểm tra, đánh giá an toàn thông tin định kỳ tối thiểu 1 lần/năm và đánh giá đột xuất khi thay đổi kiến trúc lớn.
- Nguyên tắc phòng vệ nhiều lớp: Phải có phân vùng mạng rõ ràng (DMZ, App, DB, Management) và giám sát nhật ký tập trung.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Sơ đồ mạng trong hồ sơ không khớp với thực tế triển khai trên Cloud hoặc thiếu phân vùng quản trị riêng biệt.
- [!] Đề xuất cấp độ 3 nhưng phương án kỹ thuật lại thiếu các thành phần bắt buộc như giám sát ATTT 24/7, sao lưu ngoại tuyến (offline/immutable backup) và kiểm thử xâm nhập.
- [!] Chỉ lập hồ sơ trên giấy để đối phó mà không triển khai thực tế, dẫn đến không qua được bước hậu kiểm.

### Checklist đầu ra bắt buộc
- [ ] Tờ trình và Thuyết minh Hồ sơ đề xuất cấp độ ATTT Cấp độ 3 chuẩn NĐ 331/2026/NĐ-CP.
- [ ] Bảng đánh giá Gap Analysis đối chiếu đầy đủ các tiêu chí của TCVN 11930:2017 cho Cấp độ 3.
- [ ] Phương án bảo đảm ATTT (kỹ thuật + quản lý) và Sơ đồ kiến trúc mạng bảo mật.
- [ ] Lộ trình triển khai, báo cáo Pentest và kế hoạch đánh giá định kỳ hằng năm.
