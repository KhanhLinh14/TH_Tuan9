$(document).ready(function(){
  function checkMaTour(){
    let ma = $("#maTour").val().trim();
    let pattern = /^[A-Z]{3}-[A-Z]{3}-\d{2}-\d{4}$/;
    if(ma === ""){
      $("#erMaTour").text("Không được để trống!");
      return false;
    }
    if(!pattern.test(ma)){
      $("#erMaTour").text("Phải đúng dạng XXX-XXX-mm-yyyy!");
      return false;
    }
    $("#erMaTour").text("*");
    return true;
  }

  function checkHanhTrinh(){
    let ht = $("#hanhTrinh").val().trim();
    if(ht === ""){
      $("#erHanhTrinh").text("Không được để trống!");
      return false;
    }
    $("#erHanhTrinh").text("*");
    return true;
  }

  function checkNgayKhoiHanh(){
    let ngay = $("#ngayKhoiHanh").val();
    if(ngay === ""){
      $("#erNgay").text("Vui lòng chọn ngày!");
      return false;
    }
    let start = new Date(ngay);
    let now = new Date();
    let diff = (start - now)/(1000*60*60*24);
    if(diff < 30){
      $("#erNgay").text("Ngày khởi hành phải sau hôm nay ít nhất 30 ngày!");
      return false;
    }
    $("#erNgay").text("*");
    return true;
  }

  function checkThoiGian(){
    let tg = $("#thoiGian").val().trim();
    if(tg === ""){
      $("#erThoiGian").text("Không được để trống!");
      return false;
    }
    $("#erThoiGian").text("*");
    return true;
  }

  function checkGiaTour(){
    let gia = $("#giaTour").val().trim();
    if(gia === ""){
      $("#erGia").text("Không được để trống!");
      return false;
    }
    if(isNaN(gia) || Number(gia) <= 0){
      $("#erGia").text("Giá tour phải là số > 0!");
      return false;
    }
    $("#erGia").text("*");
    return true;
  }

  function checkAnh(){
    let img = $("#anh").val();
    let pattern = /\.(jpg|jpeg|png|gif)$/i;
    if(img === ""){
      $("#erAnh").text("Vui lòng chọn ảnh!");
      return false;
    }
    if(!pattern.test(img)){
      $("#erAnh").text("Ảnh phải có đuôi .jpg, .png, .gif!");
      return false;
    }
    $("#erAnh").text("*");
    return true;
  }

  // --- Khi nhấn Lưu ---
  $("#btnLuu").click(function(){
    const valid = checkMaTour() & checkHanhTrinh() & checkNgayKhoiHanh() & checkThoiGian() & checkGiaTour() & checkAnh();

    if(valid){
      const stt = $("#tb tr").length + 1;
      const ma = $("#maTour").val();
      const ht = $("#hanhTrinh").val();
      const ngay = $("#ngayKhoiHanh").val();
      const tg = $("#thoiGian").val();
      const gia = $("#giaTour").val();
      const anh = $("#anh").val().split("\\").pop();

      const row = `
        <tr>
          <td>${stt}</td>
          <td>${ma}</td>
          <td>${ht}</td>
          <td>${ngay}</td>
          <td>${tg}</td>
          <td>${gia}</td>
          <td>${anh}</td>
        </tr>
      `;
      $("#tb").append(row);
      $("#modalTour").modal("hide");
      $("#frmTour")[0].reset();
    }
  });
});