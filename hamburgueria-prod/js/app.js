// Aguarda o DOM estar pronto
document.addEventListener("DOMContentLoaded", function () {

  // Formulário de contato
  const formulario = document.getElementById("contato-form");

  if (formulario) {
    formulario.addEventListener("submit", function (event) {
      event.preventDefault();

      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;
      const mensagem = document.getElementById("mensagem").value;

      if (nome === "" || email === "" || mensagem === "") {
        alert("⚠ Preencha todos os campos!");
      } else {
        alert(`✅ Obrigado pelo contato, ${nome}!`);
        console.log("Nome:", nome);
        console.log("Email:", email);
        console.log("Mensagem:", mensagem);
        formulario.reset();
      }
    });
  }

  // Hover nos links de navegação (já tratado no CSS, mas mantido para compatibilidade)
  const links = document.querySelectorAll(".navegacao a");

  links.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.style.transition = "0.3s";
    });
    link.addEventListener("mouseleave", () => {
      link.style.transition = "0.3s";
    });
  });

  // Verifica se hamburgueria está aberta
  const horario = new Date().getHours();
  if (horario >= 11 && horario <= 23) {
    console.log("🍔 Hamburgueria aberta!");
  } else {
    console.log("❌ Hamburgueria fechada!");
  }

  // Botão voltar ao topo
  const botaoTopo = document.createElement("button");
  botaoTopo.innerText = "⬆ Topo";
  botaoTopo.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    padding: 12px 16px;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    background-color: #d2691e;
    color: #fff;
    font-size: 14px;
    font-weight: bold;
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    z-index: 999;
    display: none;
    transition: opacity 0.3s;
  `;

  document.body.appendChild(botaoTopo);

  // Mostra o botão apenas ao rolar para baixo
  window.addEventListener("scroll", () => {
    botaoTopo.style.display = window.scrollY > 300 ? "block" : "none";
  });

  botaoTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Log do cardápio
  const hamburgueres = document.querySelectorAll(".item-cardapio");
  console.log(`🍔 Temos ${hamburgueres.length} hambúrgueres no cardápio!`);

});
