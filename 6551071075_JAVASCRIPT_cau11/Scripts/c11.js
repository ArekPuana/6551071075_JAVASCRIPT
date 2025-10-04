function daoNguocSo(n) {
      let soDao = parseInt(n.toString().split('').reverse().join(''));
      return soDao;
    }

    function daoNguoc() {
      let so = document.getElementById("soNhap").value;
      let kq = daoNguocSo(so);
      document.getElementById("ketQua").innerText = "Kết quả: " + kq;
    }