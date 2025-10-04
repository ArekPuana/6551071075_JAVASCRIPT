// Khoi tao user
    let u = { Name: "Max", Age: 20 };

    const outputEl = document.getElementById('output');
    const btnA = document.getElementById('btn-a');
    const btnB = document.getElementById('btn-b');
    const btnC = document.getElementById('btn-c');
    const btnReset = document.getElementById('btn-reset');

    const inputName = document.getElementById('input-name');
    const inputAge = document.getElementById('input-age');
    const inputSurname = document.getElementById('input-surname');
    const inputAgeNew = document.getElementById('input-age-new');

    function render(text) {
      outputEl.textContent += text + "\n" + JSON.stringify(u, null, 2) + "\n\n";
    }

    // a) In ra thong tin ban dau
    btnA.addEventListener('click', () => {
      u = { Name: inputName.value, Age: parseInt(inputAge.value) };
      render("a) Thông tin ban đầu:");
    });

    // b) Them surname
    btnB.addEventListener('click', () => {
      u.Surname = inputSurname.value;
      render("b) Sau khi thêm Surname:");
    });

    // c) Thay doi tuoi
    btnC.addEventListener('click', () => {
      u.Age = parseInt(inputAgeNew.value);
      render("c) Sau khi đổi Age:");
    });

    // Reset
    btnReset.addEventListener('click', () => {
      u = { Name: 'Max', Age: 20 };
      outputEl.textContent = '';
      render("Reset về ban đầu:");
    });

    // Hien thi ban dau
    render("Ban đầu:");