 function korish(id, tugma) {

            let input = document.getElementById(id);

            if (input.type == "password") {
                input.type = "text";
                tugma.innerHTML = "-";
            } else {
                input.type = "password";
                tugma.innerHTML = ".";
            }

        }


        function yuborish() {

            let login = document.getElementById("login").value;
            let parol = document.getElementById("parol").value;

            if (login == "" || parol == "") {
                alert("Hamma joyni to'ldiring!");
            } else {
                alert("Ma'lumot yuborildi!");
            }

        }



