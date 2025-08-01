// START BAI_1
/*
input :lương ngày, số ngày làm việc
step:
+1: lấy lương ngày, số ngày làm việc
+2: tính tổng lương = lương ngày * số ngày làm việc
output: tổng lương
 */
let btnTinhLuong = function () {
  // lay du lieu nguoi dung => prompt
  // khi lấy giá trị từ người dùng, giá trị sẽ là string
  // dùng value*1 để chuyển string sang number
  let soNgayLam = document.querySelector("#soNgayLam").value * 1;
  let luongNgay = 100000;
  let tongLuong = luongNgay * soNgayLam;
  // in ra kết quả
  document.querySelector(
    "#result"
  ).innerHTML = `Tổng lương là: ${tongLuong.toLocaleString()} VNĐ`;
};
// End BAI_1

// START BAI_2
let btnTinhTrungBinh = function () {
  let so1 = document.querySelector(".so1").value * 1;
  let so2 = document.querySelector(".so2").value * 1;
  let so3 = document.querySelector(".so3").value * 1;
  let so4 = document.querySelector(".so4").value * 1;
  let so5 = document.querySelector(".so5").value * 1;
  let trungBinh = (so1 + so2 + so3 + so4 + so5) / 5;
  let phanNguyen = Math.floor(trungBinh);
  if (trungBinh - phanNguyen !== 0) {
    document.querySelector(
      "#result2"
    ).innerHTML = `Trung bình cộng là: ${trungBinh.toFixed(2)}`;
  } else {
    document.querySelector(
      "#result2"
    ).innerHTML = `Giá trị trung bình là: ${trungBinh.toFixed(0)}`;
  }
};

// END BAI_2

// START BAI_3
let btnQuyDoiTien = function () {
  let USD = document.querySelector("#USD").value * 1;
  const tiGia = 23500;
  if (USD >= 0) {
    let VND = USD * tiGia;
    document.querySelector(
      "#result3"
    ).innerHTML = `Giá trị quy đổi sang VND là: ${VND.toLocaleString()} VNĐ`;
  } else {
    document.querySelector("#result3").innerHTML = `Giá trị USD không hợp lệ`;
  }
};
// END BAI_3

// START BAI_4
let btnChuViDienTich = function () {
  let chieuDai = document.querySelector("#chieuDai").value * 1;
  let chieuRong = document.querySelector("#chieuRong").value * 1;
  if (chieuDai <= 0 || chieuRong <= 0) {
    document.querySelector(
      "#dientich"
    ).innerHTML = `Chiều dài và chiều rộng phải lớn hơn 0`;
    document.querySelector("#chuvi").innerHTML = ``;
  } else {
    let chuVi = (chieuDai + chieuRong) * 2;
    let dienTich = chieuDai * chieuRong;
    document.querySelector("#dientich").innerHTML = `Diện tích là: ${dienTich}`;
    document.querySelector("#chuvi").innerHTML = `Chu vi là: ${chuVi}`;
  }
};
// END BAI_4

// START BAI_5
let btnTongKySo = function () {
  let number = document.querySelector("#number").value * 1;
  if (number >= 10 && number <= 99) {
    let soHangChuc = Math.floor(number / 10);
    let soHangDonVi = number % 10;
    let tong = soHangChuc + soHangDonVi;
    document.querySelector("#result6").innerHTML = `Tổng 2 ký số là: ${tong}`;
  } else {
    document.querySelector(
      "#result6"
    ).innerHTML = `Số không hợp lệ!!!! Vui lòng nhập số có 2 chữ số`;
  }
};
// END BAI_5
