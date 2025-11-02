$(document).ready(function () {

  // Cập nhật học phí theo khóa học
  $("#selKhoaHoc").change(function () {
    const khoa = $(this).val();
    let hocPhi = "";
    switch (khoa) {
      case "2 tuần": hocPhi = "5,000,000"; break;
      case "4 tuần": hocPhi = "8,000,000"; break;
      case "6 tuần": hocPhi = "9,000,000"; break;
    }
    $("#txtHocPhi").val(hocPhi);
  });

  // Kiểm tra Họ tên
  function checkHoTen() {
    let hoTen = $("#txtHoTen").val().trim();
    let pattern = /^([A-Z][a-z]+)(\s[A-Z][a-z]+)+$/;
    if (hoTen === "") { $("#erHoTen").text("Không được để trống!"); return false; }
    if (!pattern.test(hoTen)) { $("#erHoTen").text("Phải viết hoa chữ cái đầu mỗi từ!"); return false; }
    $("#erHoTen").text("*"); return true;
  }

  // Kiểm tra SĐT
  function checkSDT() {
    let sdt = $("#txtSDT").val().trim();
    let pattern = /^\d{3}-\d{6}$/;
    if (sdt === "") { $("#erSDT").text("Không được để trống!"); return false; }
    if (!pattern.test(sdt)) { $("#erSDT").text("Phải có dạng XXX-YYYYYY"); return false; }
    $("#erSDT").text("*"); return true;
  }

  // Kiểm tra Ngày sinh
  function checkNgaySinh() {
    const ns = $("#txtNgaySinh").val();
    if (ns === "") { $("#erNgaySinh").text("Chưa chọn ngày sinh"); return false; }
    const birth = new Date(ns);
    const today = new Date();
    const age = today.getFullYear() - birth.getFullYear();
    if (age < 15 || age > 18) {
      $("#erNgaySinh").text("Tuổi phải 15–18");
      return false;
    }
    $("#erNgaySinh").text("*"); return true;
  }

  // Kiểm tra địa chỉ
  function checkDiaChi() {
    const dc = $("#txtDiaChi").val().trim();
    if (dc === "") { $("#erDiaChi").text("Không được để trống"); return false; }
    $("#erDiaChi").text("*"); return true;
  }

  // Kiểm tra khóa học
  function checkKhoaHoc() {
    if ($("#selKhoaHoc").val() === "") { $("#erKhoa").text("Vui lòng chọn"); return false; }
    $("#erKhoa").text("*"); return true;
  }

  // Kiểm tra ảnh
  function checkImg() {
    const img = $("#img").val();
    const pattern = /\.(jpg|jpeg|png|gif)$/i;
    if (img === "") { $("#erImg").text("Chưa chọn ảnh"); return false; }
    if (!pattern.test(img)) { $("#erImg").text("Chỉ chấp nhận .jpg .png .gif"); return false; }
    $("#erImg").text("*"); return true;
  }

  // Khi nhấn Lưu
  $("#btnLuu").click(function () {
    const valid =
      checkHoTen() &
      checkSDT() &
      checkNgaySinh() &
      checkDiaChi() &
      checkKhoaHoc() &
      checkImg();

    if (valid) {
      const stt = $("#tb tr").length + 1;
      const hoTen = $("#txtHoTen").val();
      const gioiTinh = $("input[name='gender']:checked").val();
      const sdt = $("#txtSDT").val();
      const ns = $("#txtNgaySinh").val();
      const dc = $("#txtDiaChi").val();
      const khoa = $("#selKhoaHoc").val();
      const hocphi = $("#txtHocPhi").val();

      const newRow = `
        <tr class="text-center">
          <td>${stt}</td>
          <td>${hoTen}</td>
          <td>${gioiTinh}</td>
          <td>${sdt}</td>
          <td>${ns}</td>
          <td>${dc}</td>
          <td>${khoa}</td>
          <td>${hocphi}</td>
        </tr>`;
      $("#tb").append(newRow);
      $("#modalDangKy").modal("hide");
      $("#frmHocVien")[0].reset();
      $("#txtHocPhi").val("");
    }
  });
});