/**
 * HỆ THỐNG XỬ LÝ ĐƠN HÀNG - FOODBUG (LEGACY CODE)
 * Lỗi thiết kế: "God Function" - Hàm ôm đồm quá nhiều trách nhiệm.
 */

function processOrder(order) {
    console.log("--- Bắt đầu xử lý đơn hàng ---");

    // 1. Trách nhiệm: Xác thực dữ liệu (Validation)
    if (!order.items || order.items.length === 0) {
        return { status: "FAILED", message: "Đơn hàng rỗng!" };
    }
    if (!order.email || !order.email.includes("@")) {
        return { status: "FAILED", message: "Email không hợp lệ!" };
    }

    // 2. Trách nhiệm: Tính toán kinh tế (Business Logic)
    let totalAmount = 0;
    for (let item of order.items) {
        totalAmount += item.price * item.quantity;
    }
    // Tính thêm 10% thuế VAT
    totalAmount = totalAmount + (totalAmount * 0.1); 

    // 3. Trách nhiệm: Tương tác Cơ sở dữ liệu (Database)
    // (Giả lập việc lưu vào DB)
    let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
    };
    console.log(`[DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.`);

    // 4. Trách nhiệm: Gửi thông báo (Notification)
    // (Giả lập việc gửi Email)
    console.log(`[EMAIL] Đang gửi biên lai tới ${order.email}...`);
    console.log(`[EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.`);

    return { status: "SUCCESS", orderId: dbRecord.orderId, total: totalAmount };
}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
const mockOrder = {
    email: "khachhang@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 2 },
        { name: "Coca", price: 20000, quantity: 3 }
    ]
};

console.log(processOrder(mockOrder));