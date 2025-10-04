class Student {
            constructor(name, numberID, gender) {
                this.Name = name;
                this.NumberID = numberID;
                this.Gender = gender;
            }

            getInfo() {
                return `
                    <p><strong>Tên:</strong> ${this.Name}</p>
                    <p><strong>Mã số:</strong> ${this.NumberID}</p>
                    <p><strong>Giới tính:</strong> ${this.Gender}</p>
                `;
            }
        }

        // Hàm xử lý khi nhấn "Đồng ý"
        function showStudent() {
            let name = document.getElementById("name").value;
            let numberID = document.getElementById("numberID").value;
            let gender = document.querySelector('input[name="gender"]:checked').value;

            let student = new Student(name, numberID, gender);
            document.getElementById("studentInfo").innerHTML = student.getInfo();
        }