// 2.1 Tạo dữ liệu mẫu
let employees = [
    { id: 1, name: "PGS.TS Trần Minh Tuấn", email: "tuan.tm@university.vn", phone: "2026-04-12", position: "Giảng đường A1,Hà Nội", gender: "Nam" },
    { id: 2, name: "ThS.Lê Hoàng Nam", email: "nam.lh@sec.demo.vn", phone: "2026-04-18", position: "Hội trường B, Đà Nẵng", gender: "Nữ" },
    { id: 3, name: "Nguyễn Thu Hà", email: "ha.nguyen.ux@gmail.com", phone: "2026-05-02", position: "Văn phòng TLU,TP.HCM", gender: "Nam" },
    { id: 4, name: "TS.Phạm Quốc Việt", email: "viet.pq@webacademy.vn", phone: "2026-05-15", position: "Trung tâm CNTT,Cần Thơ", gender: "Nam" },
    { id: 5, name: "BS.CKII Đỗ Lan Anh", email: "anh.dl@hospital-health.vn", phone: "2026-06-01", position: "Bệnh viện đa khoa trương ương", gender: "Nam" }
];

// Các phần tử DOM
const tableBody = document.getElementById('tableBody');
const modal = document.getElementById('employeeModal');
const employeeForm = document.getElementById('employeeForm');
const btnOpenModal = document.getElementById('btnOpenModal');
const btnCancel = document.getElementById('btnCancel');
const closeBtn = document.querySelector('.close-btn');

// Hiển thị danh sách ra bảng
function renderTable() {
    tableBody.innerHTML = '';
    employees.forEach((emp, index) => {
        const row = `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.phone}</td>
                <td>${emp.position}</td>
                <td>
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete" onclick="deleteEmployee(${emp.id})">Xoá</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// 2.2 & 2.3 Kiểm tra dữ liệu và HTML5 Validation
function validate() {
    let isValid = true;
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    // Reset lỗi
    document.querySelectorAll('.error').forEach(e => e.innerText = '');

    // Validate Tên (tối đa 30 ký tự)
    if (name.length === 0) {
        document.getElementById('nameError').innerText = "Họ tên không được để trống.";
        isValid = false;
    } else if (name.length > 30) {
        document.getElementById('nameError').innerText = "Họ tên tối đa 30 ký tự.";
        isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById('emailError').innerText = "Email không đúng định dạng.";
        isValid = false;
    }

    // Validate Ngày tổ chức
    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(phone)) {
        document.getElementById('phoneError').innerText = "Ngày tổ chức phải lớn hơn ngày hiện tại.";
        isValid = false;
    }

    return isValid;
}

// Thêm mới dữ liệu
employeeForm.onsubmit = (e) => {
    e.preventDefault();
    if (validate()) {
        const genderSelected = document.querySelector('input[name="gender"]:checked').value;
        const newEmployee = {
            id: Date.now(),
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            position: document.getElementById('position').value || "Chưa xác định",
            gender: genderSelected
        };

        employees.push(newEmployee);
        renderTable();
        closeModal();
    }
};

// Quản lý đóng mở Modal
btnOpenModal.onclick = () => {
    modal.style.display = "block";
};

const closeModal = () => {
    modal.style.display = "none";
    employeeForm.reset();
    document.querySelectorAll('.error').forEach(e => e.innerText = '');
};

btnCancel.onclick = closeModal;
closeBtn.onclick = closeModal;
window.onclick = (e) => { if (e.target == modal) closeModal(); };

// Chạy lần đầu
renderTable();