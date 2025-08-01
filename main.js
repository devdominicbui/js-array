let mang = [];

function capNhatMang() {
  document.getElementById("mangHienTai").innerText = "👉 " + mang.join(", ");
}

// Thêm số
function themSo() {
  const input = document.getElementById("numberInput");
  const so = Number(input.value);
  if (!isNaN(so)) {
    mang.push(so);
    capNhatMang();
    input.value = "";
  }
}

// 1. Tổng các số dương
function tongSoDuong() {
  const tong = mang.filter(n => n > 0).reduce((a, b) => a + b, 0);
  document.getElementById("ketQua1").innerText = "👉 Tổng số dương: " + tong;
}

// 2. Đếm số dương
function demSoDuong() {
  const dem = mang.filter(n => n > 0).length;
  document.getElementById("ketQua2").innerText = "👉 Có " + dem + " số dương.";
}

// 3. Tìm số nhỏ nhất
function timSoNhoNhat() {
  if (mang.length === 0) {
    document.getElementById("ketQua3").innerText = "👉 Mảng rỗng.";
    return;
  }
  const min = Math.min(...mang);
  document.getElementById("ketQua3").innerText = "👉 Số nhỏ nhất: " + min;
}

// 4. Tìm số dương nhỏ nhất
function timSoDuongNhoNhat() {
  const duong = mang.filter(n => n > 0);
  if (duong.length === 0) {
    document.getElementById("ketQua4").innerText = "👉 Không có số dương.";
    return;
  }
  const min = Math.min(...duong);
  document.getElementById("ketQua4").innerText = "👉 Số dương nhỏ nhất: " + min;
}

// 5. Tìm số chẵn cuối cùng
function timSoChanCuoi() {
  for (let i = mang.length - 1; i >= 0; i--) {
    if (mang[i] % 2 === 0) {
      document.getElementById("ketQua5").innerText = "👉 Số chẵn cuối cùng: " + mang[i];
      return;
    }
  }
  document.getElementById("ketQua5").innerText = "👉 Không có số chẵn. Trả về -1.";
}

// 6. Đổi chỗ 2 giá trị
function doiCho() {
  let viTri1 = Number(document.getElementById("viTri1").value);
  let viTri2 = Number(document.getElementById("viTri2").value);

  if (
    viTri1 < 0 || viTri2 < 0 ||
    viTri1 >= mang.length || viTri2 >= mang.length
  ) {
    document.getElementById("ketQua6").innerText =
      "👉 Vị trí không hợp lệ.";
    return;
  }

  let temp = mang[viTri1];
  mang[viTri1] = mang[viTri2];
  mang[viTri2] = temp;

  capNhatMang();
  document.getElementById("ketQua6").innerText =
    "👉 Mảng sau khi đổi: " + mang.join(", ");
}

// 7. Sắp xếp mảng tăng dần
function sapXepTangDan() {
  mang.sort((a, b) => a - b);
  capNhatMang();
  document.getElementById("ketQua7").innerText = "👉 Mảng sau sắp xếp: " + mang.join(", ");
}

// 8. Tìm số nguyên tố đầu tiên
function laSoNguyenTo(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function timSoNguyenToDau() {
  for (let i = 0; i < mang.length; i++) {
    if (laSoNguyenTo(mang[i])) {
      document.getElementById("ketQua8").innerText = "👉 Số nguyên tố đầu tiên: " + mang[i];
      return;
    }
  }
  document.getElementById("ketQua8").innerText = "👉 Không có số nguyên tố. Trả về -1.";
}

// 9. Đếm số nguyên trong mảng thực
function demSoNguyen() {
  const input = document.getElementById("mangThucInput").value;
  if (!input.trim()) {
    document.getElementById("ketQua9").innerText = "👉 Vui lòng nhập mảng số thực.";
    return;
  }

  const mangThuc = input.split(",").map(n => Number(n.trim())).filter(n => !isNaN(n));
  const dem = mangThuc.filter(n => Number.isInteger(n)).length;
  document.getElementById("ketQua9").innerText = "👉 Có " + dem + " số nguyên trong mảng: [" + mangThuc.join(", ") + "]";
}
// 10. So sánh số lượng số dương và số âm
function soSanhAmDuong() {
  const soDuong = mang.filter(n => n > 0).length;
  const soAm = mang.filter(n => n < 0).length;
  let ketQua = "";

  if (soDuong > soAm) {
    ketQua = "👉 Số dương nhiều hơn.";
  } else if (soAm > soDuong) {
    ketQua = "👉 Số âm nhiều hơn.";
  } else {
    ketQua = "👉 Số âm và số dương bằng nhau.";
  }

  document.getElementById("ketQua10").innerText = ketQua;
}
