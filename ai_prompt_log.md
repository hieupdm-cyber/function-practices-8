làm mentor cho tôi nhé, giờ chưa làm gì cả cho đến khi tôi có câu hỏi
Được. Tôi sẽ đóng vai Senior Software Engineer / Tech Lead Mentor đồng hành cùng bạn trong bài thực hành FoodBug – SRP & Refactoring.

Tôi sẽ tuân thủ cách học sau:

Không làm hộ: Không tự ý viết code hoàn chỉnh hoặc refactor toàn bộ bài.

Gợi mở tư duy: Khi bạn hỏi, tôi sẽ giúp bạn hiểu bản chất trước khi đưa ra hướng giải quyết.

Review code: Phân tích ưu điểm, lỗi logic, vi phạm SRP, coupling và khả năng bảo trì.

Đóng vai Tech Lead: Đặt câu hỏi phản biện để bạn luyện bảo vệ mã nguồn.

Đóng vai Tester: Tìm edge cases, tạo test cases và cố tình đưa ra dữ liệu bất thường để kiểm tra code.

Tôn trọng quy tắc bài tập: Không đưa ra giải pháp hoàn chỉnh thay bạn.

Nguyên tắc làm việc: Tôi sẽ không đi trước tiến độ của bạn. Bạn đang ở bước nào, tôi chỉ hỗ trợ bước đó.

Khi bạn gửi câu hỏi hoặc đoạn code, chúng ta bắt đầu. 🤝

sinh cho tôi test cases có cả edge cases trước nhé
Dưới đây là bộ Test Cases cho FoodBug. Tôi chia thành 3 nhóm: Happy Path, Negative Cases và Edge Cases.

Mục tiêu là kiểm tra cả tính toàn vẹn logic lẫn khả năng xử lý dữ liệu bất thường sau khi Refactoring.

1. Happy Path – Dữ liệu hợp lệ
ID

Input

Expected Result

TC01

2 Pizza (150.000đ × 2), 3 Coca (20.000đ × 3), email hợp lệ

SUCCESS, total = 363.000đ

TC02

1 sản phẩm giá 100.000đ, quantity = 1

SUCCESS, total = 110.000đ

TC03

3 sản phẩm khác nhau, email hợp lệ

SUCCESS, tổng tiền chính xác + VAT 10%

TC04

1 sản phẩm giá 0đ, quantity = 1

SUCCESS, total = 0đ

2. Negative Cases – Dữ liệu không hợp lệ
ID

Input

Expected Result

TC05

items: []

FAILED – Đơn hàng rỗng

TC06

Không có thuộc tính items

FAILED – Đơn hàng rỗng

TC07

email: ""

FAILED – Email không hợp lệ

TC08

Không có thuộc tính email

FAILED – Email không hợp lệ

TC09

email: "abcgmail.com"

FAILED – Email không hợp lệ

TC10

email: "abc@"

Lưu ý: Legacy code hiện tại vẫn chấp nhận

TC11

email: null

FAILED – Email không hợp lệ

TC12

items: null

FAILED – Đơn hàng rỗng

3. Edge Cases – Trường hợp biên
Đây là nhóm quan trọng để kiểm tra khả năng chịu lỗi của hệ thống.

ID

Input

Expected Result

TC13

items không phải array, ví dụ {}

FAILED – Không được crash

TC14

items: [null]

FAILED – Sản phẩm không hợp lệ

TC15

price: 0, quantity: 0

Cần xác định có chấp nhận hay không

TC16

price: -100000

FAILED – Giá không hợp lệ

TC17

quantity: -2

FAILED – Số lượng không hợp lệ

TC18

price: "150000"

Cần xác định có chấp nhận string hay không

TC19

quantity: 1.5

FAILED – Số lượng phải là số nguyên

TC20

price: NaN

FAILED – Giá không hợp lệ

TC21

price: Infinity

FAILED – Giá không hợp lệ

TC22

Giá trị tổng tiền cực lớn

Kiểm tra tràn số / kết quả không hữu hạn

TC23

Email chỉ chứa khoảng trắng "   "

FAILED – Email không hợp lệ

TC24

Email có khoảng trắng đầu/cuối

Cần xác định có trim trước khi validate hay không

Lưu ý quan trọng: Expected Result ở một số test cases là tiêu chuẩn bạn cần chủ động quyết định khi thiết kế lại, không phải hành vi hiện tại của Legacy Code.

4. Những điểm cần chú ý khi bảo vệ
Có 3 vấn đề tôi muốn bạn tự suy nghĩ:

Legacy Code chỉ kiểm tra order.items.length === 0. Nếu items là một object {}, chuyện gì xảy ra?

Nếu một sản phẩm có price = -100000, hàm tính tiền hiện tại có phát hiện không?

Nếu tổng tiền là NaN, hệ thống vẫn có thể lưu database record và gửi email không?

Đặc biệt, đừng nhầm giữa kiểm thử hành vi cũ và kiểm thử hành vi mong muốn. Refactoring đúng nghĩa phải giữ nguyên hành vi hợp lệ hiện tại, còn việc bổ sung validation cho dữ liệu xấu là một thay đổi yêu cầu nghiệp vụ cần được xác định rõ.

5. Test data mẫu để bạn sử dụng
Bạn có thể dùng bộ dữ liệu sau để tự viết test runner:

const testCases = [
    {
        id: "TC01",
        description: "Valid order",
        input: {
            email: "customer@gmail.com",
            items: [
                { name: "Pizza", price: 150000, quantity: 2 },
                { name: "Coca", price: 20000, quantity: 3 }
            ]
        },
        expectedStatus: "SUCCESS",
        expectedTotal: 363000
    },
    {
        id: "TC05",
        description: "Empty cart",
        input: {
            email: "customer@gmail.com",
            items: []
        },
        expectedStatus: "FAILED"
    },
    {
        id: "TC07",
        description: "Missing email",
        input: {
            items: [{ name: "Pizza", price: 150000, quantity: 1 }]
        },
        expectedStatus: "FAILED"
    },
    {
        id: "TC13",
        description: "Items is an object",
        input: {
            email: "customer@gmail.com",
            items: {}
        },
        expectedStatus: "FAILED"
    },
    {
        id: "TC16",
        description: "Negative price",
        input: {
            email: "customer@gmail.com",
            items: [{ name: "Pizza", price: -100000, quantity: 1 }]
        },
        expectedStatus: "FAILED"
    },
    {
        id: "TC19",
        description: "Fractional quantity",
        input: {
            email: "customer@gmail.com",
            items: [{ name: "Pizza", price: 150000, quantity: 1.5 }]
        },
        expectedStatus: "FAILED"
    }
];

Thử thách của Mentor: Hãy phân biệt hai loại test:

Unit Test: Kiểm tra riêng validateOrder(), calculateTotal()...

Integration Test: Kiểm tra toàn bộ luồng processOrder().

Bạn nên bắt đầu bằng việc xác định expected behavior cho các Edge Cases trước khi viết code.

test cases đúng format như trong ví dụ á
Dưới đây là test cases theo format input giống mockOrder trong đề bài, có cả dữ liệu hợp lệ, không hợp lệ và edge cases.

// TC01 - Valid order
const testCase01 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 2 },
        { name: "Coca", price: 20000, quantity: 3 }
    ]
};

// TC02 - Single item
const testCase02 = {
    email: "customer@gmail.com",
    items: [
        { name: "Burger", price: 100000, quantity: 1 }
    ]
};

// TC03 - Empty cart
const testCase03 = {
    email: "customer@gmail.com",
    items: []
};

// TC04 - Missing items
const testCase04 = {
    email: "customer@gmail.com"
};

// TC05 - Missing email
const testCase05 = {
    items: [
        { name: "Pizza", price: 150000, quantity: 1 }
    ]
};

// TC06 - Invalid email
const testCase06 = {
    email: "customer.gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 1 }
    ]
};

// TC07 - Empty email
const testCase07 = {
    email: "",
    items: [
        { name: "Pizza", price: 150000, quantity: 1 }
    ]
};

// TC08 - Null email
const testCase08 = {
    email: null,
    items: [
        { name: "Pizza", price: 150000, quantity: 1 }
    ]
};

// TC09 - Items is null
const testCase09 = {
    email: "customer@gmail.com",
    items: null
};

// TC10 - Items is not an array
const testCase10 = {
    email: "customer@gmail.com",
    items: {}
};

// TC11 - Zero price
const testCase11 = {
    email: "customer@gmail.com",
    items: [
        { name: "Free Gift", price: 0, quantity: 1 }
    ]
};

// TC12 - Negative price
const testCase12 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", price: -100000, quantity: 1 }
    ]
};

// TC13 - Zero quantity
const testCase13 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 0 }
    ]
};

// TC14 - Negative quantity
const testCase14 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: -2 }
    ]
};

// TC15 - Fractional quantity
const testCase15 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 1.5 }
    ]
};

// TC16 - Missing price
const testCase16 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", quantity: 2 }
    ]
};

// TC17 - Missing quantity
const testCase17 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", price: 150000 }
    ]
};

// TC18 - Null item
const testCase18 = {
    email: "customer@gmail.com",
    items: [null]
};

// TC19 - Empty item
const testCase19 = {
    email: "customer@gmail.com",
    items: [{}]
};

// TC20 - Large order
const testCase20 = {
    email: "customer@gmail.com",
    items: [
        { name: "Pizza", price: 150000, quantity: 1000000 },
        { name: "Coca", price: 20000, quantity: 1000000 }
    ]
};

Lưu ý: Các test cases TC11–TC20 là những trường hợp bạn cần tự xác định quy tắc validation. Legacy Code ban đầu chưa xử lý chúng. Đừng mặc định rằng code cũ đã hỗ trợ các quy tắc này.

make the test cases into an array so I can foreach
Bạn có thể gom tất cả thành một mảng testCases, sau đó dùng forEach() để chạy từng test case.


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

// Test runner
testCases.forEach((testCase) => {
    console.log(`\n--- ${testCase.id}: ${testCase.description} ---`);
    console.log(processOrder(testCase.order));
});

Một lưu ý khi test: Với Legacy Code hiện tại, một số test cases như TC10, TC12, TC14, TC18 có thể gây lỗi hoặc trả về kết quả không hợp lệ thay vì FAILED.

Đó chính là những lỗi bạn cần phát hiện và xử lý trong quá trình Refactoring.

function validateOrders(order) {
    if (order.items.length === 0 || !order.items) {
        return {status: "FAILED", message: "Empty order!"};
    }

    if (typeof order.email !== "string" || !order.email.includes("@")) {
        return { status: "FAILED", message: "Invalid email!" };
    }
}
Tốt, bạn đã bắt đầu tách trách nhiệm Validation ra khỏi processOrder. Tuy nhiên, có một số vấn đề cần sửa trước khi đi tiếp.

1. Vấn đề trong code hiện tại
Vấn đề 1: Thứ tự kiểm tra order.items

if (order.items.length === 0 || !order.items)

Bạn đang truy cập .length trước khi kiểm tra order.items có tồn tại hay không.

Nếu order.items là undefined hoặc null, JavaScript sẽ ném TypeError.

Hãy suy nghĩ về cách sử dụng toán tử || để đảo thứ tự kiểm tra.

Vấn đề 2: Hàm chưa trả về kết quả khi dữ liệu hợp lệ

Hiện tại, nếu email và items đều hợp lệ, hàm trả về undefined.

Bạn cần quyết định: Hàm validation nên trả về gì khi dữ liệu hợp lệ?

2. Mentor Challenge
Tôi muốn bạn tự xử lý 3 tình huống sau:

Input

Kết quả mong muốn

items: undefined

FAILED

items: []

FAILED

items: [{ name: "Pizza" }] + email hợp lệ

PASS validation

3. Câu hỏi bảo vệ
Nếu bạn viết:

if (!order.items || order.items.length === 0)

Tại sao cách viết này an toàn hơn cách viết ban đầu?

Chưa cần viết các hàm khác. Hãy sửa validateOrders() trước, gửi lại tôi review.

function validateOrders(order) {
    if (!order.items || order.items.length === 0) {
        return { status: "FAILED", message: "Empty order!" };
    }

    if (!order.email || typeof order.email !== "string" || !order.email.includes("@")) {
        return { status: "FAILED", message: "Invalid email!" };
    }
}
Tốt hơn rồi! Bạn đã sửa đúng lỗi thứ tự kiểm tra và bổ sung kiểm tra email.

Tuy nhiên, tôi chưa cho qua phần này vì còn 2 điểm cần chú ý.

1. Code review
Đúng Kiểm tra items:

if (!order.items || order.items.length === 0)

order.items là undefined → FAILED.

order.items là null → FAILED.

order.items là [] → FAILED.

Đúng Kiểm tra email:

if (!order.email || typeof order.email !== "string" || !order.email.includes("@"))

Email undefined, null, "" → FAILED.

Email là number → FAILED.

Email không chứa @ → FAILED.

2. Hai vấn đề cần suy nghĩ
Vấn đề A: Thiếu kết quả khi validation thành công

Nếu order hợp lệ, hàm hiện tại trả về undefined.

Bạn muốn processOrder() biết validation thành công bằng cách nào?

Vấn đề B: order có thể không tồn tại

Thử trường hợp:

validateOrders(null);

Điều gì sẽ xảy ra?

3. Câu hỏi bảo vệ
Tại sao trong biểu thức:

!order.email || typeof order.email !== "string"

JavaScript không cần kiểm tra typeof nếu !order.email đã trả về true?

Nhiệm vụ tiếp theo: Tự xử lý hai vấn đề trên và gửi lại phiên bản validateOrders().

Tôi sẽ review tiếp, chưa chuyển sang hàm tính tiền nhé.

function validateOrders(order) {
    if (!order.items || order.items.length === 0 || !Array.isArray(order.items)) {
        return { status: "FAILED", message: "Empty order!" };
    }

    if (typeof order.email !== "string" || !order.email.includes("@")) {
        return { status: "FAILED", message: "Invalid email!" };
    }

    return order;
}
Tiến bộ tốt! Phiên bản này đã xử lý được phần lớn vấn đề. Tuy nhiên, vẫn còn một bug quan trọng.

1. Code review
Đạt Những điểm bạn đã sửa đúng:

Kiểm tra items tồn tại.

Kiểm tra items là Array.

Kiểm tra giỏ hàng không rỗng.

Kiểm tra email là String và chứa @.

Có giá trị trả về khi validation thành công.

2. Bug còn tồn tại
Bạn thử chạy:

validateOrders(null);

Code sẽ gặp lỗi vì bạn truy cập order.items khi order là null.

Ngoài ra, thứ tự điều kiện hiện tại:

!order.items || order.items.length === 0 || !Array.isArray(order.items)

Nên được suy nghĩ lại. Tại sao phải kiểm tra Array.isArray() trước khi truy cập .length?

3. Một edge case khác
const order = {
    email: "customer@gmail.com",
    items: {}
};

Với code hiện tại, điều kiện nào giúp bạn từ chối object này?

4. Câu hỏi bảo vệ
Tại sao nên dùng:

return true;

thay vì:

return order;

trong một hàm có tên validateOrders()?

Hãy cân nhắc sự khác biệt giữa Validation Result và Business Data.

Nhiệm vụ: Sửa hai vấn đề trên. Tôi muốn bạn tự quyết định hàm validation nên trả về Boolean hay Object kết quả validation trước khi chúng ta chuyển sang calculateTotal().

function validateOrders(order) {
    if (typeof order !== "object") {
        return { status: "FAILED", message: "Invalid order!" };
    }
    if (!order.items || !Array.isArray(order.items || order.items.length === 0 )) {
        return { status: "FAILED", message: "Empty order!" };
    }

    if (typeof order.email !== "string" || !order.email.includes("@")) {
        return { status: "FAILED", message: "Invalid email!" };
    }

    return true;
}
Bạn đã tiến gần đến phiên bản hoàn chỉnh. Cách tư duy đang đúng hướng: kiểm tra dữ liệu đầu vào trước, sau đó mới xử lý các thuộc tính bên trong.

Tuy nhiên, có 3 lỗi cần xử lý.

1. Code review
Lỗi 1 – Chưa chặn được null

if (typeof order !== "object")

Trong JavaScript:

typeof null === "object"; // true

Vì vậy, validateOrders(null) vẫn có thể gây lỗi ở dòng tiếp theo.

Lỗi 2 – Sai cú pháp logic trong điều kiện Array

!Array.isArray(order.items || order.items.length === 0)

Bạn đang đặt order.items.length === 0 bên trong Array.isArray().

Hãy nhớ:

Array.isArray() chỉ kiểm tra một giá trị có phải Array hay không.

length === 0 kiểm tra Array có rỗng hay không.

Hai điều kiện này cần được phân biệt.

Lỗi 3 – Thiếu kiểm tra email rỗng

Bạn đã bỏ !order.email so với phiên bản trước. Tuy nhiên, "" không chứa @ nên vẫn bị chặn; về logic hiện tại không gây lỗi, nhưng thông báo lỗi vẫn chính xác.

2. Mentor Challenge
Hãy tự sửa code để vượt qua bảng sau:

Input

Expected

null

FAILED

undefined

FAILED

{}

FAILED

{ items: {} }

FAILED

{ items: [] }

FAILED

{ items: [{}], email: "abc" }

FAILED

{ items: [{}], email: "abc@gmail.com" }

true

3. Câu hỏi bảo vệ
Tại sao điều kiện sau lại quan trọng?

order === null

Và tại sao nên đặt nó trước khi truy cập order.items?

Chưa chuyển sang hàm tiếp theo nhé. Hãy gửi phiên bản tiếp theo để tôi review.

function validateOrders(order) {
    if (!order || typeof order !== "object" || order !== null) {
        return { status: "FAILED", message: "Invalid order!" };
    }
    if (!order.items || !Array.isArray(order.items) || order.items.length === 0 ) {
        return { status: "FAILED", message: "Empty order!" };
    }

    if (typeof order.email !== "string" || order.email !== "" || !order.email.includes("@")) {
        return { status: "FAILED", message: "Invalid email!" };
    }

    return true;
}
Bạn đã sửa đúng thứ tự kiểm tra items, nhưng lần này có 2 lỗi logic nghiêm trọng khiến validation gần như luôn thất bại.

Chúng ta debug từng lỗi nhé.

1. Lỗi ở điều kiện kiểm tra order
if (!order || typeof order !== "object" || order !== null)

Bạn đang dùng || (OR) giữa ba điều kiện.

Thử phân tích:

order

!order

typeof order !== "object"

order !== null

null

true

false

false

{}

false

false

true

undefined

true

true

true

Bạn thấy vấn đề chưa?

Với {} (một object hợp lệ), điều kiện thứ ba vẫn trả về true.

Gợi ý: Bạn muốn từ chối null, chứ không phải từ chối mọi giá trị khác null.

2. Lỗi ở điều kiện kiểm tra email
if (typeof order.email !== "string" || order.email !== "" || !order.email.includes("@"))

Với email hợp lệ "abc@gmail.com":

typeof order.email !== "string" → false

order.email !== "" → true

!order.email.includes("@") → false

Kết quả: false || true || false = true.

Bạn đang vô tình từ chối tất cả email không rỗng!

Gợi ý: Hãy suy nghĩ xem bạn muốn kiểm tra email khác chuỗi rỗng hay bằng chuỗi rỗng.

3. Thử thách tiếp theo
Không cần viết lại toàn bộ. Chỉ sửa hai điều kiện trên.

Mục tiêu:

Input

Expected

null

FAILED

undefined

FAILED

{}

FAILED

{ items: [] }

FAILED

{ items: [{}], email: "" }

FAILED

{ items: [{}], email: "abc@gmail.com" }

true

Câu hỏi bảo vệ: Tại sao order !== null không thể đứng độc lập trong điều kiện từ chối một order?

Gửi phiên bản tiếp theo, tôi sẽ tiếp tục đóng vai Code Reviewer.

function validateOrders(order) {
    if (!order || typeof order !== "object" || order === null) {
        return { status: "FAILED", message: "Invalid order!" };
    }
    if (!order.items || !Array.isArray(order.items) || order.items.length === 0 ) {
        return { status: "FAILED", message: "Empty order!" };
    }

    if (typeof order.email !== "string" || order.email === "" || !order.email.includes("@")) {
        return { status: "FAILED", message: "Invalid email!" };
    }

    return true;
}
Code review: Passed – Core validation
Lần này logic của bạn đã đúng với các test cases cơ bản. Đặc biệt, bạn đã sửa được lỗi sử dụng || ở điều kiện email.

Tuy nhiên, tôi muốn bạn hiểu thêm một vài chi tiết trước khi chốt hàm.

1. Review từng điều kiện
Kiểm tra Order

if (!order || typeof order !== "object" || order === null)

Điều kiện này hoạt động đúng, nhưng order === null đang bị dư thừa.

Vì !order đã bắt được cả null và undefined.

Kiểm tra Items

if (!order.items || !Array.isArray(order.items) || order.items.length === 0)

Đúng Thứ tự kiểm tra hợp lý nhờ Short-circuit Evaluation.

Không có items → dừng.

Không phải Array → dừng.

Array rỗng → dừng.

Kiểm tra Email

if (typeof order.email !== "string" || order.email === "" || !order.email.includes("@"))

Đúng Đã xử lý được email không tồn tại, sai kiểu dữ liệu, rỗng và không chứa @.

2. Tôi muốn bạn thử thêm 3 Edge Cases
Input

Kết quả hiện tại

Mong muốn

order = []

Có thể PASS nếu bổ sung email và items

FAILED

email = "   "

FAILED?

FAILED

email = "abc@"

PASS

Tùy yêu cầu nghiệp vụ

Lưu ý: Email "abc@" vẫn PASS vì bạn chỉ kiểm tra includes("@"). Đây cũng chính là hành vi của Legacy Code.

3. Câu hỏi bảo vệ mã nguồn
Hãy thử trả lời bằng lời của bạn:

Tại sao !order có thể bắt cả null, undefined, 0, false và ""?

Array.isArray() khác typeof như thế nào?

Short-circuit Evaluation giúp tránh lỗi truy cập .length như thế nào?

4. Bước tiếp theo
Tôi đề xuất giữ nguyên phạm vi validation của bài tập, chưa cần xây dựng email validator phức tạp.

Sau khi trả lời được 3 câu hỏi trên, chúng ta sẽ chuyển sang calculateTotal().

Một nguyên tắc cần nhớ: Refactoring không đồng nghĩa với việc tự ý thay đổi toàn bộ business rules của hệ thống.

function calculateOrder(items) {
    let totalPrice = 0;
    items.forEach((item) => {
        totalPrice += item.price * item.quantity;
        totalPrice = totalPrice + (totalPrice * 0.1);
    })
    return totalPrice;
}
Bạn đã tách được trách nhiệm tính tiền thành calculateOrder(items). Đúng hướng SRP. Tuy nhiên, hiện tại có một lỗi logic nghiêm trọng trong cách tính VAT.

1. Code review
Code hiện tại:

function calculateOrder(items) {
    let totalPrice = 0;
    items.forEach((item) => {
        totalPrice += item.price * item.quantity;
        totalPrice = totalPrice + (totalPrice * 0.1);
    })
    return totalPrice;
}

Vấn đề nằm ở dòng:

totalPrice = totalPrice + (totalPrice * 0.1);

Bạn đang tính VAT ngay bên trong vòng lặp forEach().

Điều này dẫn đến VAT bị cộng lặp lại theo số lượng sản phẩm.

2. Minh họa lỗi
Giả sử đơn hàng có:

Sản phẩm

Giá

Số lượng

Pizza

150.000

2

Coca

20.000

3

Kết quả đúng

Tiền hàng: 150.000 × 2 + 20.000 × 3 = 360.000

VAT: 360.000 × 10% = 36.000

Tổng tiền: 396.000đ

Kết quả code hiện tại

Lần 1: 300.000 + 30.000 = 330.000

Lần 2: 330.000 + 60.000 + 39.000 = 429.000

Bạn đang tính VAT trên cả phần VAT đã cộng trước đó.

3. Mentor Challenge
Tôi chưa đưa code sửa hoàn chỉnh. Bạn hãy tự refactor theo gợi ý:

forEach() chỉ chịu trách nhiệm cộng tiền từng sản phẩm.

Sau khi vòng lặp kết thúc, mới tính VAT.

Trả về tổng tiền cuối cùng.

4. Test cases cần vượt qua
Test

Input

Expected

TC01

Pizza 150.000 × 2

330.000

TC02

Coca 20.000 × 3

66.000

TC03

Pizza + Coca như ví dụ

396.000

TC04

Một sản phẩm giá 0

0

TC05

Mảng rỗng

0

5. Câu hỏi bảo vệ
Tech Lead hỏi:

"Tại sao em đặt phép tính VAT bên ngoài vòng lặp thay vì bên trong? Điều này có liên quan gì đến độ chính xác của Business Logic?"

Bạn sửa code và gửi lại tôi review nhé.

function calculateOrder(items) {
    let totalPrice = 0;
    items.forEach((item) => {
        totalPrice += item.price * item.quantity;
    })
    totalPrice = totalPrice + (totalPrice * 0.1);
    return totalPrice;
}
Code review: Passed
Lần này bạn đã sửa đúng lỗi tính VAT lặp lại. Logic hiện tại tương đương với Legacy Code.

1. Kiểm tra kết quả
Với dữ liệu:

const items = [
    { name: "Pizza", price: 150000, quantity: 2 },
    { name: "Coca", price: 20000, quantity: 3 }
];

Quá trình tính toán:

Bước

Giá trị

Pizza

300.000

Coca

60.000

Subtotal

360.000

VAT (10%)

36.000

Total

396.000

Expected: 396.000 VND
2. Đánh giá SRP
Hàm calculateOrder() hiện tại có một trách nhiệm duy nhất:

Nhận danh sách sản phẩm.

Tính tổng tiền hàng.

Áp dụng VAT.

Trả về tổng tiền.

Đạt yêu cầu SRP ở mức bài tập hiện tại.

Một lưu ý nhỏ: Nếu sau này VAT thay đổi theo từng loại sản phẩm hoặc từng khu vực, bạn có thể cân nhắc tách calculateVAT() riêng.

3. Tech Lead Challenge
Tôi có một câu hỏi:

Ngày mai Product Owner yêu cầu thay VAT từ 10% thành 8%.

Với cấu trúc hiện tại, bạn phải sửa ở đâu?

Và nếu có thêm Voucher giảm giá, bạn sẽ đặt logic giảm giá trước hay sau VAT?

Chưa cần code tiếp. Hãy trả lời hai câu hỏi này để luyện bảo vệ Business Logic.

Trong phạm vi bài học này thôi đã, thực tế tính sau
Đồng ý. Chúng ta chỉ tập trung vào yêu cầu bài thực hành FoodBug, không over-engineering hay mở rộng nghiệp vụ thực tế.

Tạm chốt:

validateOrders(order): Validation.

calculateOrder(items): Tính tổng tiền và VAT 10%.

Tiếp theo, chúng ta sẽ xử lý các hàm còn lại theo đúng đề bài: Database và Email.

Tôi sẽ chỉ review trong phạm vi kiến thức và tiêu chí chấm điểm của bài học.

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

    return order;
}

function calculateOrder(items) {
    let totalPrice = 0;
    items.forEach((item) => {
        totalPrice += item.price * item.quantity;
    })
    totalPrice = totalPrice + (totalPrice * 0.1);
    return totalPrice;
}

function saveOrder(totalAmount) {
        let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
        };
    console.log([DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.);
}

function sendEmail(email, totalAmount) {
    console.log([EMAIL] Đang gửi biên lai tới ${email}...);
    console.log([EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.);
}

function processOrder(order) {
    const validOrders = validateOrders(order);
    const totalPrice = calculateOrder(validOrders.items);
    saveOrder(totalPrice);
    sendEmail(validOrders.email, totalPrice);
}
Bạn đã hoàn thành phần lớn cấu trúc Refactoring. Nhìn chung, bạn đã tách được 4 trách nhiệm thành 4 hàm chức năng riêng biệt. Tuy nhiên, processOrder() hiện còn một lỗi logic rất quan trọng liên quan đến Validation.

1. Code review
Đạt validateOrders(order)

Kiểm tra order tồn tại.

Kiểm tra items là Array và không rỗng.

Kiểm tra email.

Trả về order khi hợp lệ.

Đạt calculateOrder(items)

Tính tổng tiền sản phẩm.

Cộng VAT 10% sau vòng lặp.

Không còn tính VAT lặp lại.

Cần cải thiện saveOrder(totalAmount)

Bạn đã tạo DB record và log thành công, nhưng chưa trả về dbRecord.

Điều này khiến processOrder() không thể lấy orderId để trả về kết quả cuối cùng như Legacy Code.

Đạt sendEmail(email, totalAmount)

Hàm chỉ thực hiện nhiệm vụ gửi thông báo. Không phụ thuộc vào cách tính tiền bên trong.

2. Bug nghiêm trọng trong processOrder()
Code hiện tại:

function processOrder(order) {
    const validOrders = validateOrders(order);
    const totalPrice = calculateOrder(validOrders.items);
    saveOrder(totalPrice);
    sendEmail(validOrders.email, totalPrice);
}

Hãy thử truyền:

const invalidOrder = {
    email: "invalid-email",
    items: []
};

processOrder(invalidOrder);

validateOrders() trả về:

{
    status: "FAILED",
    message: "Empty order!"
}

Nhưng processOrder() vẫn tiếp tục chạy calculateOrder().

Đây là lỗi vi phạm yêu cầu của đề bài:

Nếu một bước bị lỗi, luồng phải dừng lại ngay lập tức.

3. Mentor Challenge
Bạn cần tự giải quyết 3 vấn đề:

Challenge 1 – Validation Gate

Làm thế nào để processOrder() nhận biết validation thất bại và dừng ngay lập tức?

Gợi ý: Kiểm tra thuộc tính status của kết quả validation.

Challenge 2 – Database Return

Làm thế nào để saveOrder() trả lại dbRecord, giúp hàm điều phối lấy được orderId?

Challenge 3 – Final Result

Legacy Code trả về:

{
    status: "SUCCESS",
    orderId: dbRecord.orderId,
    total: totalAmount
}

Bạn cần đảm bảo phiên bản mới vẫn giữ được kết quả này.

4. Đánh giá kiến trúc hiện tại
FoodBug – Current Call Graph
processOrder(order)

Orchestrator – Nhạc trưởng
validateOrders()

Validation
calculateOrder()

Business Logic
saveOrder()

Database
sendEmail()

Notification
Bạn đã đáp ứng yêu cầu tối thiểu 5 hàm (1 điều phối + 4 chức năng).

Một điểm cần nhớ: processOrder() chỉ nên điều phối luồng, không tự tính toán hay thực hiện công việc thuộc trách nhiệm của các hàm con.

Nhiệm vụ tiếp theo: Sửa 3 Challenge trên và gửi lại code. Tôi sẽ kiểm tra cả Valid Order, Missing Email, Empty Cart và đảm bảo không có email nào được gửi khi validation thất bại.

function processOrder(order) {
    const valid = validateOrders(order);
    if (valid) {
        const totalPrice = calculateOrder(order.items);
        saveOrder(totalPrice);
        sendEmail(order.email, totalPrice);
    }
}
Bạn đã thêm Validation Gate, nhưng có một lỗi logic tinh tế ở đây.

1. Vấn đề: if (valid) chưa đủ chính xác
Hãy nhớ validateOrders() hiện tại trả về hai kiểu dữ liệu:

Thành công: trả về order (object).

Thất bại: trả về { status: "FAILED", message: "..." } (cũng là object).

Trong JavaScript, cả hai object đều là truthy.

Vì vậy:

if (valid)

sẽ luôn chạy, kể cả khi validation thất bại.

2. Mentor Challenge
Bạn cần phân biệt hai trường hợp dựa trên kết quả trả về của validateOrders().

Gợi ý:

valid.status

Nhưng hãy tự quyết định cách thiết kế điều kiện sao cho phù hợp với cấu trúc hiện tại.

3. Một vấn đề nữa
Bạn vẫn chưa xử lý hai yêu cầu:

saveOrder() cần trả về dbRecord.

processOrder() cần trả về kết quả SUCCESS hoặc FAILED như Legacy Code.

4. Câu hỏi bảo vệ
Tại sao trong JavaScript, một object chứa { status: "FAILED" } vẫn được coi là true khi đưa vào điều kiện if?

Hãy sửa phần Validation Gate trước. Tôi sẽ review tiếp, chưa yêu cầu bạn xử lý các phần còn lại.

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

    return true;
}

function calculateOrder(items) {
    let totalPrice = 0;
    items.forEach((item) => {
        totalPrice += item.price * item.quantity;
    })
    totalPrice = totalPrice + (totalPrice * 0.1);
    return totalPrice;
}

function saveOrder(totalAmount) {
        let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
        };
    console.log([DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.);
}

function sendEmail(email, totalAmount) {
    console.log([EMAIL] Đang gửi biên lai tới ${email}...);
    console.log([EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.);
}

function processOrder(order) {
    const valid = validateOrders(order);
    if (valid) {
        const totalPrice = calculateOrder(order.items);
        saveOrder(totalPrice);
        sendEmail(order.email, totalPrice);
    }
}
Tôi thấy bạn đã thay đổi thiết kế validateOrders() từ trả về order sang trả về Boolean (true khi hợp lệ). Đây là một lựa chọn hợp lý và nhất quán hơn với tên hàm Validation.

Tuy nhiên, processOrder() vẫn còn thiếu một phần quan trọng.

1. Review hiện tại
Hàm

Đánh giá

Nhận xét

validateOrders()

Đạt

Trả về Boolean rõ ràng

calculateOrder()

Đạt

Tính subtotal và VAT đúng

saveOrder()

Thiếu

Chưa return dbRecord

sendEmail()

Đạt

Đúng trách nhiệm

processOrder()

Thiếu

Chưa trả về kết quả

2. Vấn đề cần xử lý
Hiện tại:

function processOrder(order) {
    const valid = validateOrders(order);
    if (valid) {
        const totalPrice = calculateOrder(order.items);
        saveOrder(totalPrice);
        sendEmail(order.email, totalPrice);
    }
}

Nếu validation thất bại, hàm không làm gì và trả về undefined.

Nhưng Legacy Code yêu cầu:

{
    status: "FAILED",
    message: "..."
}

Ngoài ra, khi thành công, bạn cần trả về:

{
    status: "SUCCESS",
    orderId: dbRecord.orderId,
    total: totalAmount
}

3. Mentor Challenge
Tôi muốn bạn giải quyết theo thứ tự:

Thay đổi validateOrders() để giữ lại thông tin lỗi thay vì chỉ trả về true/false, hoặc thiết kế cách truyền thông tin lỗi phù hợp.

Cho saveOrder() trả về dbRecord.

Hoàn thiện giá trị return của processOrder().

Một câu hỏi quan trọng:

Nếu validateOrders() chỉ trả về true hoặc false, khi validation thất bại, processOrder() làm cách nào biết lỗi là "Invalid email!" hay "Empty order!"?

Đây là vấn đề thiết kế interface giữa hai hàm mà bạn cần tự giải quyết.

Gửi tôi phiên bản tiếp theo nhé.

function validateOrders(order) {
    if (!order || typeof order !== "object") {
        return { status: false, message: "Invalid order!" };
    }
    if (!order.items || !Array.isArray(order.items) || order.items.length === 0 ) {
        return { status: false, message: "Empty order!" };
    }

    if (typeof order.email !== "string" || order.email === "" || !order.email.includes("@")) {
        return { status: false, message: "Invalid email!" };
    }

    return {status: true, message: "Valid order!"};
}

function calculateOrder(items) {
    let totalPrice = 0;
    items.forEach((item) => {
        totalPrice += item.price * item.quantity;
    })
    totalPrice = totalPrice + (totalPrice * 0.1);
    return totalPrice;
}

function saveOrder(totalAmount) {
        let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
        };
    console.log([DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.);
    return dbRecord;
}

function sendEmail(email, totalAmount) {
    console.log([EMAIL] Đang gửi biên lai tới ${email}...);
    console.log([EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.);
}

function processOrder(order) {
    const valid = validateOrders(order).status;
    if (valid) {
        const totalPrice = calculateOrder(order.items);
        saveOrder(totalPrice);
        sendEmail(order.email, totalPrice);
    } else {
        console.log(validateOrders(order).message);
    }
}
Rất tốt! Đây là phiên bản có thiết kế interface giữa các hàm rõ ràng hơn. Bạn đã giải quyết được vấn đề Boolean không mang theo thông tin lỗi bằng cách trả về một object gồm status và message.

Tôi đánh giá đây là hướng thiết kế phù hợp với bài thực hành.

1. Code review
Hàm

Đánh giá

Nhận xét

validateOrders()

Đạt

Trả về trạng thái và thông báo

calculateOrder()

Đạt

Tính tổng tiền chính xác

saveOrder()

Đạt

Đã return dbRecord

sendEmail()

Đạt

Độc lập với logic tính tiền

processOrder()

Cần hoàn thiện

Chưa trả về kết quả cuối cùng

2. Ba điểm cần cải thiện
Vấn đề 1: Gọi validation hai lần

const valid = validateOrders(order).status;

Sau đó:

console.log(validateOrders(order).message);

Bạn đang thực hiện validation hai lần cho cùng một order.

Hãy tận dụng kết quả validation đã lưu ở lần gọi đầu tiên.

Vấn đề 2: Chưa sử dụng kết quả từ saveOrder()

Bạn đã cho saveOrder() trả về dbRecord, nhưng trong processOrder() vẫn chưa nhận kết quả đó.

Vấn đề 3: Chưa return kết quả cuối cùng

Hiện tại processOrder() vẫn trả về undefined, bất kể thành công hay thất bại.

3. Mentor Challenge
Tôi muốn bạn tự hoàn thiện ba điểm trên.

Luồng dữ liệu mong muốn:

processOrder(order)

validateOrders(order)

Trả về status + message

FAILED

Dừng luồng, trả lỗi
SUCCESS

Tiếp tục xử lý
calculateOrder(items)

Total amount
saveOrder(totalAmount)

Return dbRecord
sendEmail(email, totalAmount)

Return SUCCESS

status + orderId + total
4. Câu hỏi bảo vệ
Tech Lead hỏi:

Tại sao việc gọi validateOrders() một lần rồi lưu kết quả vào biến lại tốt hơn gọi nhiều lần?

Gợi ý: Hãy suy nghĩ về hiệu năng, tính nhất quán và khả năng bảo trì.

Nhiệm vụ: Hoàn thiện processOrder() trước. Tôi chưa yêu cầu bạn thay đổi các hàm chức năng khác.

function validateOrders(order) {
    if (!order || typeof order !== "object") {
        return { status: false, message: "Invalid order!" };
    }
    if (!order.items || !Array.isArray(order.items) || order.items.length === 0 ) {
        return { status: false, message: "Empty order!" };
    }

    if (typeof order.email !== "string" || order.email === "" || !order.email.includes("@")) {
        return { status: false, message: "Invalid email!" };
    }

    return {status: true, message: "Valid order!"};
}

function calculateOrder(items) {
    let totalPrice = 0;
    items.forEach((item) => {
        totalPrice += item.price * item.quantity;
    })
    totalPrice = totalPrice + (totalPrice * 0.1);
    return totalPrice;
}

function saveOrder(totalAmount) {
        let dbRecord = {
        orderId: Math.floor(Math.random() * 1000),
        amount: totalAmount,
        status: "PAID"
        };
    console.log([DB] Đã lưu đơn hàng ${dbRecord.orderId} vào CSDL.);
    return dbRecord;
}

function sendEmail(email, totalAmount) {
    console.log([EMAIL] Đang gửi biên lai tới ${email}...);
    console.log([EMAIL] Nội dung: Tổng tiền của bạn là ${totalAmount} VND.);
}

function processOrder(order) {
    const status = validateOrders(order).status;
    const message = validateOrders(order).message;
    if (status) {
        const totalPrice = calculateOrder(order.items);
        const saved = saveOrder(totalPrice);
        sendEmail(order.email, totalPrice);
        console.log(saved);
        return console.log("Proccessed succesfully!")
    } else {
        return console.log(message);
    }
}
Bạn đã sửa đúng hướng. Hiện tại, các hàm đã được tách theo đúng trách nhiệm của bài SRP. Tuy nhiên, processOrder() vẫn còn một vài điểm cần chỉnh.

1. Những phần đã làm tốt
validateOrders(): kiểm tra dữ liệu và trả về kết quả kèm thông báo.

calculateOrder(): chỉ tính tổng tiền và VAT.

saveOrder(): tạo bản ghi đơn hàng và trả về dbRecord.

sendEmail(): chỉ xử lý việc gửi biên lai.

processOrder(): đã đóng vai trò điều phối các hàm.

2. Ba điểm cần cải thiện
Vấn đề 1: Gọi validateOrders() hai lần

const status = validateOrders(order).status;
const message = validateOrders(order).message;

Bạn đang thực hiện cùng một thao tác hai lần. Hãy lưu toàn bộ kết quả vào một biến rồi truy cập .status và .message từ biến đó.

Vấn đề 2: Chưa trả về kết quả đúng theo yêu cầu ban đầu

return console.log("Proccessed succesfully!")

console.log() chỉ hiển thị thông tin và trả về undefined. Nó không trả về object kết quả xử lý đơn hàng.

Bản legacy ban đầu trả về:

{
    status: "SUCCESS",
    orderId: dbRecord.orderId,
    total: totalPrice
}

Bạn nên giữ cấu trúc kết quả này để không làm thay đổi hành vi của chương trình.

Tương tự, nhánh thất bại cũng nên trả về object thay vì chỉ console.log().

Vấn đề 3: console.log(saved) không phải là kết quả cuối cùng

Bạn đã lấy được saved từ saveOrder(), rất tốt. Nhưng mục đích quan trọng nhất của việc lưu biến này là lấy saved.orderId để đưa vào kết quả trả về.

3. Bài tập chỉnh sửa
Chỉ sửa processOrder(), giữ nguyên bốn hàm còn lại.

Yêu cầu:

Chỉ gọi validateOrders() một lần.

Nếu validation thất bại, dừng xử lý và trả về kết quả thất bại.

Nếu hợp lệ, tính tiền → lưu đơn hàng → gửi email.

Trả về object thành công có orderId và total.

Không cần console.log() kết quả thành công bên trong hàm.

4. Câu hỏi bảo vệ mã nguồn
Tại sao em nên lưu kết quả validateOrders(order) vào một biến thay vì gọi hàm hai lần để lấy .status và .message?

Hãy thử tự sửa processOrder() trước. Tôi sẽ review tiếp như một buổi bảo vệ mã nguồn.