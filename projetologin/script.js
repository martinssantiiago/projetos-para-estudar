function ver() {
  //ver a senha do login
  const VerSenha = document.querySelector("#senha");

  if (VerSenha.type === "password") {
    VerSenha.type = "text";
  } else {
    VerSenha.type = "password";
  }
}

function VerC() {
  // ver a senha do cadastro
  const VerSenhaC = document.querySelector("#SenhaC");
  if (VerSenhaC.type === "password") {
    VerSenhaC.type = "text";
  } else {
    VerSenhaC.type = "password";
  }
}

function cadastrar() {
  //vai pedir para o usuario preencher todos os dados
  const nome = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const senha = document.querySelector("#SenhaC").value;

  if (nome === "" || email === "" || senha === "") {
    alert("preencha todos os campos");
    return;
  }

  const usuario = {
    nome: nome,
    email: email,
    senha: senha,
  };
  localStorage.setItem("usuario".JSON.stringify(usuario)); //pesquisar isso

  alert("Cadastro Realizado Com Sucesso!");
  window.location.heref = "login.html";
}
