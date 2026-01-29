const form = document.getElementById("messageForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const tgl = document.getElementById("tgl").value;
    const pesan = document.getElementById("pesan").value;
    const jk = document.querySelector('input[name="jk"]:checked').value;

    const time = new Date().toString();

    result.innerHTML = `
      <p><b>Current time:</b> ${time}</p>
      <p><b>Nama:</b> ${nama}</p>
      <p><b>Tanggal Lahir:</b> ${tgl}</p>
      <p><b>Jenis Kelamin:</b> ${jk}</p>
      <p><b>Pesan:</b>  ${pesan}</p>
   `;

});

function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}



window.onload = function () {
    setNamaUser();
};

function setNamaUser() {
    let nama = prompt("Masukkan nama kamu:");

    // jika cancel atau kosong
    if (nama === null || nama.trim() === "") {
        nama = "Guest";
    }

    const welcomeText = document.getElementById("welcomeText");
    welcomeText.textContent = `Hi ${nama}, Welcome To Website`;
}

