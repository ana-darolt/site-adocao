document.getElementById("formAdocao").addEventListener("submit", function (e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefone = document.getElementById("telefone").value.trim();
    let cpf = document.getElementById("cpf").value.trim();
    let idade = parseInt(document.getElementById("idade").value);
    let cidade = document.getElementById("cidade").value.trim();
    let moradia = document.getElementById("moradia").value;
    let quintal = document.querySelector('input[name="quintal"]:checked');
    let pet = document.querySelector('input[name="pet"]:checked');
    let horas = parseInt(document.getElementById("horas").value);
    let motivo = document.getElementById("motivo").value.trim();
    let termo = document.getElementById("termo").checked;

    let cpfsExistentes = ["12345678900", "11111111111"];

    if (nome.length < 3) return alert("Nome inválido (mínimo 3 caracteres)");

    if (!email.includes("@")) return alert("Email inválido");

    if (telefone.length < 8 || isNaN(telefone)) {
        return alert("Telefone inválido (mínimo 8 números)");
    }

    if (cpf === "") return alert("CPF obrigatório");

    if (cpfsExistentes.includes(cpf)) {
        return alert("CPF já cadastrado");
    }

    if (isNaN(idade) || idade < 18) {
        return alert("Você deve ter 18 anos ou mais");
    }

    if (cidade === "") return alert("Cidade obrigatória");

    if (moradia === "") return alert("Selecione o tipo de moradia");

    if (!quintal) return alert("Informe se possui quintal");

    if (!pet) return alert("Informe se já teve pet");

    if (isNaN(horas)) return alert("Informe as horas corretamente");

    if (motivo.length < 10) {
        return alert("Motivo muito curto (mínimo 10 caracteres)");
    }

    if (!termo) return alert("Você deve aceitar o termo");

    if (moradia === "apartamento" && quintal.value === "sim") {
        return alert("Quem mora em apartamento não pode ter quintal");
    }

    if (moradia === "casa" && quintal.value === "nao") {
        alert("Aviso: casa sem quintal pode não ser ideal");
    }

    if (horas > 8) {
        alert("O animal ficará muito tempo sozinho");
    }

    if (pet.value === "nao") {
        alert("A ONG poderá acompanhar sua adoção");
    }

    if (motivo.toLowerCase() === "quero" || motivo.toLowerCase() === "porque sim") {
        return alert("Motivo inválido");
    }

    if (motivo.toLowerCase().includes("não tenho dinheiro") || motivo.toLowerCase().includes("sem dinheiro")) {
        return alert("Adoção não permitida sem condições financeiras");
    }

    if (motivo.toLowerCase().includes("hoje")) {
        alert("Cuidado com decisão impulsiva");
    }

    document.getElementById("resultado").innerHTML =
        "Cadastro realizado com sucesso!<br><br>" +
        "Nome: " + nome + "<br>" +
        "Email: " + email + "<br>" +
        "Telefone: " + telefone + "<br>" +
        "Cidade: " + cidade + "<br>" +
        "Moradia: " + moradia;
});
