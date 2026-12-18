# 1. Nếu ngày mai công ty ra mắt tính năng Voucher, em sẽ tạo hàm mới và chèn nó vào vị trí nào?
Em sẽ tạo một hàm riêng, ví dụ applyVoucher(totalAmount, voucher), để xử lý logic áp dụng mã giảm giá.

Trong processOrder(), em sẽ gọi hàm này sau calculateOrder() và trước saveOrder().

Luồng xử lý mới:
validateOrders(order)
    ↓
calculateOrder(order.items)
    ↓
applyVoucher(totalPrice, order.voucher)
    ↓
saveOrder(totalPrice)
    ↓
sendEmail(order.email, totalPrice)


Việc này giúp em mở rộng tính năng mà không cần sửa logic bên trong validateOrders() hay sendEmail().
# 2. Tại sao đưa logic kiểm tra Email (includes("@")) ra hàm riêng lại giúp dễ viết Unit Test hơn?
Vì khi tách logic kiểm tra Email thành một hàm riêng, em có thể kiểm thử độc lập mà không cần chạy toàn bộ quy trình processOrder().

Ví dụ, em có thể kiểm tra:
- Email hợp lệ: test@gmail.com.
- Email không có ký tự @: testgmail.com.
- Email rỗng: "".
- Email không phải kiểu String: 123.
Nhờ vậy, em dễ xác định lỗi nằm ở logic kiểm tra Email hay ở những phần xử lý đơn hàng khác.

Lưu ý: Trong code hiện tại, em vẫn đang đặt logic kiểm tra Email bên trong validateOrders(). Nếu muốn tách riêng hoàn toàn, em có thể tạo thêm hàm validateEmail(email).
# 3. Mức độ kết dính (Coupling) giữa hàm gửi Email và hàm tính tiền hiện tại là lỏng lẻo hay chặt chẽ? Giải thích?
Theo em, mức độ kết dính giữa hai hàm là lỏng lẻo (Loose Coupling).

Vì sendEmail() không trực tiếp gọi hoặc phụ thuộc vào logic bên trong calculateOrder().

Hai hàm chỉ trao đổi dữ liệu thông qua tham số totalAmount. Hàm tính tiền có thể thay đổi cách tính mà không cần sửa logic gửi Email, miễn là vẫn truyền tổng tiền vào đúng định dạng.