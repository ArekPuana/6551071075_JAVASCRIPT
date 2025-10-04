function caculator(){
    let giaithua = 1;

let number = document.getElementById("numberInput").value;

number = parseInt(number);


for(let i = 1; i <= number; i++){
    giaithua *= i;
}

let KetQua = " ";

KetQua = number + "! = " + giaithua;

if (number > 170) {
        alert("ERROR-Loi gioi han. Vui long nhap so nho hon 171.");
        return;
    }
else if (number < 0) {
        alert("ERROR-Loi gioi han. Vui long nhap vao so nguyen duong.");
    }

console.log(KetQua);
document.getElementById("result").innerHTML = KetQua;
}