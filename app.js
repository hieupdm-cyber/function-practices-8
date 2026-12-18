/**
 * HỆ THỐNG XỬ LÝ ĐƠN HÀNG - FOODBUG (LEGACY CODE)
 * Lỗi thiết kế: "God Function" - Hàm ôm đồm quá nhiều trách nhiệm.
 */

// function processOrder(order) {
//     console.log("--- Bắt đầu xử lý đơn hàng ---");

//     // 1. Trách nhiệm: Xác thực dữ liệu (Validation)
//     if (!order.items || order.items.length === 0) {
//         return { status: "FAILED", message: "Đơn hàng rỗng!" };
//     }
//     if (!order.email || !order.email.includes("@")) {
//         return { status: "FAILED", message: "Email không hợp lệ!" };
//     }

//     // 2. Trách nhiệm: Tính toán kinh tế (Business Logic)
//     let totalAmount = 0;
//     for (let item of order.items) {
//         totalAmount += item.price * item.quantity;
//     }
//     // Tính thêm 10% thuế VAT
//     totalAmount = totalAmount + (totalAmount * 0.1); 

//     // 3. Trách nhiệm: Tương tác Cơ sở dữ liệu (Database)
//     // (Giả lập việc lưu vào DB)
//     let dbRecord = {
//         orderId: Math.floor(Math.random() * 1000),
//         amount: totalAmount,
//         status: "PAID"
//     };
//     console.log(`[DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.`);

//     // 4. Trách nhiệm: Gửi thông báo (Notification)
//     // (Giả lập việc gửi Email)
//     console.log(`[EMAIL] Đang gửi biên lai tới ${order.email}...`);
//     console.log(`[EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.`);

//     return { status: "SUCCESS", orderId: dbRecord.orderId, total: totalAmount };
// }

function validateOrders(order) {
    if (!order || typeof order !== "object") {
        return { status: "FAILED", message: "Invalid order!" };
    }
    if (!order.items || !Array.isArray(order.items) || order.items.length === 0 ) {
        return { status: "FAILED", message: "Empty order!" };
    }

    if (typeof order.email !== "string" || order.email === "" || !order.email.includes("@")) {
        return { status: "FAILED", message: "Invalid email!" };
    }

    for (const item of order.items) {
        const itemValidation = validateItems(item);
        if (itemValidation.status !== "SUCCESS") {
            return itemValidation;
        }
    }
    
    return {status: "SUCCESS", message: "Valid order!"};
}

function validateItems(item) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
        return { status: "FAILED", message: "Invalid item!" };
    }

    if (!Number.isFinite(item.price) || item.price <= 0 ) {
        return { status: "FAILED", message: "Invalid price!" }
    }

    if (!Number.isFinite(item.quantity) || item.quantity <= 0 ) {
        return { status: "FAILED", message: "Invalid quanity!" };
    }

    return { status: "SUCCESS", message: "Valid item!" };
}

function calculateOrder(items) {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return subtotal * 1.1;
}

function saveOrder(totalAmount) {
        let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
        };
    console.log(`[DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.`);
    return dbRecord;
}

function sendEmail(email, totalAmount) {
    console.log(`[EMAIL] Đang gửi biên lai tới ${email}...`);
    console.log(`[EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.`);
}

function processOrder(order) {
    const validationOrder = validateOrders(order);
    if (validationOrder.status !== "SUCCESS") {
        return { status: "FAILED", message: validationOrder.message };
    }
    const totalPrice = calculateOrder(order.items);
    const saved = saveOrder(totalPrice);
    sendEmail(order.email, totalPrice);
    return {status: "SUCCESS", orderId: saved.orderId, totalAmount: totalPrice}
}


// TEST ZONE
const testCases = [
    {
        id: "TC01",
        description: "Valid order",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: 150000, quantity: 2 },
                { name: "Coca", price: 20000, quantity: 3 }
            ]
        }
    },
    {
        id: "TC02",
        description: "Single item",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Burger", price: 100000, quantity: 1 }
            ]
        }
    },
    {
        id: "TC03",
        description: "Empty cart",
        order: {
            email: "customer@gmail.com",
            items: []
        }
    },
    {
        id: "TC04",
        description: "Missing items",
        order: {
            email: "customer@gmail.com"
        }
    },
    {
        id: "TC05",
        description: "Missing email",
        order: {
            items: [
                { name: "Pizza", price: 150000, quantity: 1 }
            ]
        }
    },
    {
        id: "TC06",
        description: "Invalid email",
        order: {
            email: "customergmail.com",
            items: [
                { name: "Pizza", price: 150000, quantity: 1 }
            ]
        }
    },
    {
        id: "TC07",
        description: "Empty email",
        order: {
            email: "",
            items: [
                { name: "Pizza", price: 150000, quantity: 1 }
            ]
        }
    },
    {
        id: "TC08",
        description: "Null email",
        order: {
            email: null,
            items: [
                { name: "Pizza", price: 150000, quantity: 1 }
            ]
        }
    },
    {
        id: "TC09",
        description: "Null items",
        order: {
            email: "customer@gmail.com",
            items: null
        }
    },
    {
        id: "TC10",
        description: "Items is not an array",
        order: {
            email: "customer@gmail.com",
            items: {}
        }
    },
    {
        id: "TC11",
        description: "Zero price",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Free Gift", price: 0, quantity: 1 }
            ]
        }
    },
    {
        id: "TC12",
        description: "Negative price",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: -100000, quantity: 1 }
            ]
        }
    },
    {
        id: "TC13",
        description: "Zero quantity",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: 150000, quantity: 0 }
            ]
        }
    },
    {
        id: "TC14",
        description: "Negative quantity",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: 150000, quantity: -2 }
            ]
        }
    },
    {
        id: "TC15",
        description: "Fractional quantity",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: 150000, quantity: 1.5 }
            ]
        }
    },
    {
        id: "TC16",
        description: "Missing price",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", quantity: 2 }
            ]
        }
    },
    {
        id: "TC17",
        description: "Missing quantity",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: 150000 }
            ]
        }
    },
    {
        id: "TC18",
        description: "Null item",
        order: {
            email: "customer@gmail.com",
            items: [null]
        }
    },
    {
        id: "TC19",
        description: "Empty item",
        order: {
            email: "customer@gmail.com",
            items: [{}]
        }
    },
    {
        id: "TC20",
        description: "Large order",
        order: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: 150000, quantity: 1000000 },
                { name: "Coca", price: 20000, quantity: 1000000 }
            ]
        }
    }
];

testCases.forEach((testCase) => {
    console.log(`\n--- ${testCase.id}: ${testCase.description} ---`);
    console.log(processOrder(testCase.order))
})

// ---------- Result ----------
// --- TC01: Valid order ---
// [DB] Đã lưu đơn hàng 339 vào CSDL.
// [EMAIL] Đang gửi biên lai tới customer@gmail.com...
// [EMAIL] Nội dung: Tổng tiền của bạn là 396000.00000000006 VND.
// { status: 'SUCCESS', orderId: 339, totalAmount: 396000.00000000006 }

// --- TC02: Single item ---
// [DB] Đã lưu đơn hàng 532 vào CSDL.
// [EMAIL] Đang gửi biên lai tới customer@gmail.com...
// [EMAIL] Nội dung: Tổng tiền của bạn là 110000.00000000001 VND.
// { status: 'SUCCESS', orderId: 532, totalAmount: 110000.00000000001 }

// --- TC03: Empty cart ---
// { status: 'FAILED', message: 'Empty order!' }

// --- TC04: Missing items ---
// { status: 'FAILED', message: 'Empty order!' }

// --- TC05: Missing email ---
// { status: 'FAILED', message: 'Invalid email!' }

// --- TC06: Invalid email ---
// { status: 'FAILED', message: 'Invalid email!' }

// --- TC07: Empty email ---
// { status: 'FAILED', message: 'Invalid email!' }

// --- TC08: Null email ---
// { status: 'FAILED', message: 'Invalid email!' }

// --- TC09: Null items ---
// { status: 'FAILED', message: 'Empty order!' }

// --- TC10: Items is not an array ---
// { status: 'FAILED', message: 'Empty order!' }

// --- TC11: Zero price ---
// { status: 'FAILED', message: 'Invalid price!' }

// --- TC12: Negative price ---
// { status: 'FAILED', message: 'Invalid price!' }

// --- TC13: Zero quantity ---
// { status: 'FAILED', message: 'Invalid quanity!' }

// --- TC14: Negative quantity ---
// { status: 'FAILED', message: 'Invalid quanity!' }

// --- TC15: Fractional quantity ---
// [DB] Đã lưu đơn hàng 890 vào CSDL.
// [EMAIL] Đang gửi biên lai tới customer@gmail.com...
// [EMAIL] Nội dung: Tổng tiền của bạn là 247500.00000000003 VND.
// { status: 'SUCCESS', orderId: 890, totalAmount: 247500.00000000003 }

// --- TC16: Missing price ---
// { status: 'FAILED', message: 'Invalid price!' }

// --- TC17: Missing quantity ---
// { status: 'FAILED', message: 'Invalid quanity!' }

// --- TC18: Null item ---
// { status: 'FAILED', message: 'Invalid item!' }

// --- TC19: Empty item ---
// { status: 'FAILED', message: 'Invalid price!' }

// --- TC20: Large order ---
// [DB] Đã lưu đơn hàng 959 vào CSDL.
// [EMAIL] Đang gửi biên lai tới customer@gmail.com...
// [EMAIL] Nội dung: Tổng tiền của bạn là 187000000000 VND.
// { status: 'SUCCESS', orderId: 959, totalAmount: 187000000000 }
