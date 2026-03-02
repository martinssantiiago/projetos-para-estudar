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


function login() {
  const email = document.getElementById(`email`).value
  const senha = document.getElementById(`senha`).value

  const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"))
  
  if(!usuarioSalvo) {
    alert(`Nenhum usuário cadastrado!`)
    return;
  }

  if (email === usuarioSalvo.email && senha === usuarioSalvo.senha) {
    localStorage.setItem(`usuarioLogado`, JSON.stringify(usuarioSalvo))
    window.location.herf = "dashboard.html"
  } else {
    alert("Email ou senha incorretos!");
  }

}


function logout() {
  localStorage.removeItem("usuarioLogado")
  window.location.heref = "login.html"
}

