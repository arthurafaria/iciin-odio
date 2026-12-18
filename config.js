/*
  Configuração do site do I CIIN Ódio.

  endpoint: para onde os formulários (inscrição e contato) são enviados.
  - No computador (npm start), "/api" grava em data/inscricoes.csv e data/contatos.csv.
  - No ar, troque pela URL do App da Web do Google Apps Script
    (veja backend/README.md), algo como:
    "https://script.google.com/macros/s/AKfycb.../exec"

  formularios: links dos Google Forms de envio de documentos (veja docs/GOOGLE-FORMS.md).
  - proposta: botão "Enviar proposta" do simpósio temático (seção 04).
  Enquanto o link estiver vazio, o botão abre um e-mail para iciin.odio@gmail.com.
*/
window.ICIIN = {
  endpoint: "/api",
  // Enquanto a planilha (Apps Script) não estiver ligada, o site no ar usa o modo demonstração:
  // inscrição e contato mostram a confirmação, avisam que nada foi enviado e não gravam nada.
  // No computador (localhost) continua gravando em data/*.csv. Quando houver a URL /exec,
  // coloque-a em endpoint e troque a linha abaixo por: demo: false,
  demo: !/^(localhost|127\.0\.0\.1)$/.test(location.hostname),
  formularios: {
    proposta: ""
  }
};

/* Versão pública de demonstração: inscrição e contato não enviam nada até a planilha ser ligada.
   Os links do Google Forms (formularios) continuam valendo. */
window.ICIIN.demo = true;
