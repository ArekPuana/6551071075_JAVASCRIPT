function luyThua(b, n) {     
        return Math.pow(b, n);

    }

    function tinh() {
      var b = parseInt(document.getElementById("b").value);
      var n = parseInt(document.getElementById("n").value);
      var kq = luyThua(b, n);
      document.getElementById("ketQua").innerText = "Kết quả: " + kq;
    }