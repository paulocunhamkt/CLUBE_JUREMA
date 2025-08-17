// <stdin>
import React, { useState, useRef } from "https://esm.sh/react@18.2.0";
var ClubJuremaDemo = () => {
  const cores = {
    // Cores Principais do Clube
    verde: {
      50: "#f0fdf4",
      100: "#dcfce7",
      200: "#bbf7d0",
      300: "#86efac",
      400: "#4ade80",
      500: "#22c55e",
      // Verde principal
      600: "#16a34a",
      // Verde escuro
      700: "#15803d",
      800: "#166534",
      900: "#14532d"
    },
    // Cores Secundárias
    azul: {
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6",
      // Azul principal
      600: "#2563eb",
      // Azul admin
      700: "#1d4ed8",
      800: "#1e40af",
      900: "#1e3a8a"
    },
    // Cores de Status
    vermelho: {
      50: "#fef2f2",
      100: "#fee2e2",
      200: "#fecaca",
      300: "#fca5a5",
      400: "#f87171",
      500: "#ef4444",
      // Vermelho principal
      600: "#dc2626",
      700: "#b91c1c",
      800: "#991b1b",
      900: "#7f1d1d"
    },
    laranja: {
      50: "#fff7ed",
      100: "#ffedd5",
      200: "#fed7aa",
      300: "#fdba74",
      400: "#fb923c",
      500: "#f97316",
      // Laranja principal
      600: "#ea580c",
      700: "#c2410c",
      800: "#9a3412",
      900: "#7c2d12"
    },
    roxo: {
      50: "#faf5ff",
      100: "#f3e8ff",
      200: "#e9d5ff",
      300: "#d8b4fe",
      400: "#c084fc",
      500: "#a855f7",
      // Roxo principal
      600: "#9333ea",
      700: "#7c3aed",
      800: "#6b21a8",
      900: "#581c87"
    },
    // Tons Neutros
    gray: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827"
    }
  };
  const usuarios = {
    admin: {
      id: 1,
      nome: "Jo\xE3o Silva",
      cpf: "123.456.789-10",
      tipo: "administrador",
      senha: "admin123",
      email: "admin@clubejurema.com.br",
      telefone: "(11) 99999-0000"
    },
    atletas: [
      {
        id: 2,
        nome: "Pedro Santos",
        cpf: "111.222.333-44",
        dataNascimento: "2010-05-15",
        categoria: "Sub-15",
        modalidade: "Futebol de Campo",
        responsavel: "Maria Santos",
        cpfResponsavel: "555.666.777-88",
        telefoneResponsavel: "(11) 99999-5555",
        telefone: "(11) 99999-1111",
        tipo: "atleta",
        senha: "pedro123"
      },
      {
        id: 3,
        nome: "Ana Costa",
        cpf: "222.333.444-55",
        dataNascimento: "2008-08-20",
        categoria: "Sub-17",
        modalidade: "Futsal",
        responsavel: "Jos\xE9 Costa",
        cpfResponsavel: "666.777.888-99",
        telefoneResponsavel: "(11) 99999-6666",
        telefone: "(11) 99999-2222",
        tipo: "atleta",
        senha: "ana123",
        fotoPreview: "assets/cM3fNUc7c5kVdl7duBQWM.png"
      },
      {
        id: 4,
        nome: "Carlos Oliveira",
        cpf: "333.444.555-66",
        dataNascimento: "1985-12-10",
        categoria: "Veterano",
        modalidade: "Voleibol",
        telefone: "(11) 99999-3333",
        tipo: "atleta",
        senha: "carlos123"
      },
      {
        id: 5,
        nome: "Roberto Lima",
        cpf: "444.555.666-77",
        dataNascimento: "1970-03-25",
        categoria: "HiperMaster",
        modalidade: "Basquetebol",
        telefone: "(11) 99999-4444",
        tipo: "atleta",
        senha: "roberto123"
      }
    ]
  };
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState("login");
  const [adminTab, setAdminTab] = useState("dashboard");
  const [relatorioTab, setRelatorioTab] = useState("carteirinhas");
  const [showProfile, setShowProfile] = useState(false);
  const [showAdminProfile, setShowAdminProfile] = useState(false);
  const [adminProfileTab, setAdminProfileTab] = useState("perfil");
  const [novoAdmin, setNovoAdmin] = useState({
    nome: "",
    cpf: "",
    email: "",
    telefone: "",
    senha: "",
    confirmarSenha: ""
  });
  const [editandoPerfil, setEditandoPerfil] = useState(false);
  const [cadastroForm, setCadastroForm] = useState({
    nome: "",
    cpf: "",
    rg: "",
    dataNascimento: "",
    telefone: "",
    email: "",
    modalidade: "Futebol de Campo",
    senha: "",
    confirmarSenha: "",
    cep: "",
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    uf: "",
    nomePai: "",
    nomeMae: "",
    foto3x4: null,
    fotoPreview: null,
    nomeResponsavel: "",
    cpfResponsavel: "",
    telefoneResponsavel: ""
  });
  const responsaveisDB = {
    "555.666.777-88": {
      nome: "Maria Santos",
      cpf: "555.666.777-88",
      telefone: "(11) 99999-5555",
      email: "maria.santos@email.com",
      atletas: ["111.222.333-44"]
    },
    "666.777.888-99": {
      nome: "Jos\xE9 Costa",
      cpf: "666.777.888-99",
      telefone: "(11) 99999-6666",
      email: "jose.costa@email.com",
      atletas: ["222.333.444-55"]
    }
  };
  const jogos = [
    {
      id: 1,
      tipo: "Campeonato",
      adversario: "Uni\xE3o FC",
      data: "2025-08-05",
      horario: "15:00",
      local: "Campo do Jurema",
      categoria: "Sub-15"
    },
    {
      id: 2,
      tipo: "Treino",
      data: "2025-07-30",
      horario: "19:00",
      local: "Campo do Jurema",
      categoria: "Veterano"
    }
  ];
  const rifas = [
    {
      id: 1,
      nome: "Rifa da Churrascada",
      premio: "Churrasco para 50 pessoas",
      valor: 10,
      numerosSorteados: [],
      ativa: true
    }
  ];
  const [loginForm, setLoginForm] = useState({ cpf: "", senha: "" });
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [tipoUsuario, setTipoUsuario] = useState("atleta");
  const [responsavelEncontrado, setResponsavelEncontrado] = useState(null);
  const [atletasDoResponsavel, setAtletasDoResponsavel] = useState([]);
  const [etapaCadastroMenor, setEtapaCadastroMenor] = useState("responsavel");
  const [dadosResponsavel, setDadosResponsavel] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    email: "",
    senha: "",
    confirmarSenha: ""
  });
  const [enderecoResponsavel, setEnderecoResponsavel] = useState({
    cep: "",
    logradouro: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    uf: ""
  });
  const [quantidadeAtletas, setQuantidadeAtletas] = useState(1);
  const [atletasParaCadastro, setAtletasParaCadastro] = useState([]);
  const [atletaAtual, setAtletaAtual] = useState(0);
  const [equipes, setEquipes] = useState([
    {
      id: 1,
      nome: "Sub-15 Masculino",
      categoria: "Sub-15",
      genero: "Masculino",
      modalidade: "Futebol de Campo",
      tecnico: "Carlos Silva",
      atletas: ["111.222.333-44"],
      ativa: true
    },
    {
      id: 2,
      nome: "Sub-17 Feminino",
      categoria: "Sub-17",
      genero: "Feminino",
      modalidade: "Futsal",
      tecnico: "Ana Maria",
      atletas: ["222.333.444-55"],
      ativa: true
    },
    {
      id: 3,
      nome: "Sub-11 Misto",
      categoria: "Sub-11",
      genero: "Misto",
      modalidade: "Futebol de Campo",
      tecnico: "Jo\xE3o Silva",
      atletas: [],
      ativa: true
    },
    {
      id: 4,
      nome: "Veterano Masculino",
      categoria: "Veterano",
      genero: "Masculino",
      modalidade: "Futsal",
      tecnico: "Marcos Oliveira",
      atletas: ["333.444.555-66"],
      ativa: true
    },
    {
      id: 5,
      nome: "HiperMaster",
      categoria: "HiperMaster",
      genero: "Misto",
      modalidade: "Voleibol",
      tecnico: "Paulo Santos",
      atletas: ["444.555.666-77"],
      ativa: true
    }
  ]);
  const [eventos, setEventos] = useState([
    {
      id: 1,
      titulo: "Campeonato Regional",
      descricao: "Campeonato regional de futebol de campo",
      data: "2025-08-15",
      horario: "14:00",
      local: "Est\xE1dio Municipal",
      tipo: "Campeonato",
      equipes: [1],
      status: "Confirmado"
    },
    {
      id: 2,
      titulo: "Treino Coletivo",
      descricao: "Treino conjunto das equipes sub-15 e sub-17",
      data: "2025-08-01",
      horario: "16:00",
      local: "Campo do Jurema",
      tipo: "Treino",
      equipes: [1, 2],
      status: "Agendado"
    }
  ]);
  const [rifasAdmin, setRifasAdmin] = useState([
    {
      id: 1,
      nome: "Rifa da Churrascada",
      descricao: "Churrasco para 50 pessoas no clube",
      premio: "Churrasco completo",
      valor: 10,
      totalNumeros: 100,
      numerosSorteados: [],
      numerosVendidos: [1, 5, 10, 23, 45],
      dataInicio: "2025-07-20",
      dataFim: "2025-08-20",
      dataSorteio: "2025-08-25",
      ativa: true,
      organizador: "Jo\xE3o Silva"
    },
    {
      id: 2,
      nome: "Rifa do Kit Esportivo",
      descricao: "Kit completo de equipamentos esportivos",
      premio: "Kit com bola, chuteira e uniforme",
      valor: 5,
      totalNumeros: 200,
      numerosSorteados: [],
      numerosVendidos: [12, 34, 67, 89],
      dataInicio: "2025-07-25",
      dataFim: "2025-08-30",
      dataSorteio: "2025-09-05",
      ativa: true,
      organizador: "Jo\xE3o Silva"
    }
  ]);
  const [mensagensChat, setMensagensChat] = useState([
    {
      id: 1,
      usuario: "Pedro Santos",
      tipoUsuario: "atleta",
      mensagem: "Ol\xE1, gostaria de saber o hor\xE1rio do treino de amanh\xE3",
      timestamp: "2025-07-26 14:30",
      respondida: false
    },
    {
      id: 2,
      usuario: "Ana Costa",
      tipoUsuario: "atleta",
      mensagem: "H\xE1 alguma altera\xE7\xE3o no local do jogo?",
      timestamp: "2025-07-26 15:15",
      respondida: true,
      resposta: "N\xE3o, o jogo ser\xE1 no local j\xE1 informado"
    }
  ]);
  const [novaMensagem, setNovaMensagem] = useState("");
  const [showModalCarteirinhas, setShowModalCarteirinhas] = useState(false);
  const [carteirinhasSelecionadas, setCarteirinhasSelecionadas] = useState([]);
  const [filtroCategoria, setFiltroCategoria] = useState("");
  const [planoFundoCarteirinha, setPlanoFundoCarteirinha] = useState(null);
  const [showUploadFundo, setShowUploadFundo] = useState(false);
  const [showModalEquipes, setShowModalEquipes] = useState(false);
  const [equipesSelecionadas, setEquipesSelecionadas] = useState([]);
  const carteirinhasRef = useRef(null);
  const fichasRef = useRef(null);
  const [perfilAdmin, setPerfilAdmin] = useState({
    nome: usuarios.admin.nome,
    cpf: usuarios.admin.cpf,
    email: usuarios.admin.email || "",
    telefone: usuarios.admin.telefone || ""
  });
  const [showNovoEvento, setShowNovoEvento] = useState(false);
  const [novoEvento, setNovoEvento] = useState({
    titulo: "",
    data: "",
    horario: "",
    local: "",
    tipo: "Treino",
    equipes: [],
    status: "Agendado",
    timeRival: "",
    categoria: "",
    campeonato: "",
    fase: "",
    mandante: true,
    logoRival: null,
    logoRivalPreview: null
  });
  const [showNovaEquipe, setShowNovaEquipe] = useState(false);
  const [novaEquipe, setNovaEquipe] = useState({
    nome: "",
    categoria: "Sub-15",
    genero: "Masculino",
    modalidade: "Futebol de Campo",
    tecnico: "",
    atletasSelecionados: [],
    ativa: true,
    observacoes: ""
  });
  const formatCPF = (value) => {
    const cpf = value.replace(/\D/g, "");
    if (cpf.length <= 3) {
      return cpf;
    } else if (cpf.length <= 6) {
      return cpf.replace(/(\d{3})(\d+)/, "$1.$2");
    } else if (cpf.length <= 9) {
      return cpf.replace(/(\d{3})(\d{3})(\d+)/, "$1.$2.$3");
    } else {
      return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d+)/, "$1.$2.$3-$4");
    }
  };
  const handleCPFChange = (e) => {
    const formattedCPF = formatCPF(e.target.value);
    setLoginForm({ ...loginForm, cpf: formattedCPF });
  };
  const handleLogin = () => {
    setLoginError("");
    if (!loginForm.cpf || !loginForm.senha) {
      setLoginError("Por favor, preencha CPF e senha");
      return;
    }
    const cpfLimpo = loginForm.cpf.replace(/\D/g, "");
    const cpfFormatado = formatCPF(cpfLimpo);
    if (tipoUsuario === "admin") {
      if (cpfFormatado === usuarios.admin.cpf && loginForm.senha === usuarios.admin.senha) {
        setCurrentUser(usuarios.admin);
        setCurrentView("admin");
      } else {
        setLoginError("CPF ou senha de administrador incorretos!");
      }
    } else {
      const atleta = usuarios.atletas.find((a) => a.cpf === cpfFormatado && a.senha === loginForm.senha);
      if (atleta) {
        setCurrentUser(atleta);
        setCurrentView("atleta");
      } else {
        setLoginError("CPF ou senha de atleta incorretos!");
      }
    }
  };
  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView("login");
    setShowProfile(false);
  };
  const toggleProfile = () => {
    setShowProfile(!showProfile);
  };
  const toggleAdminProfile = () => {
    setShowAdminProfile(!showAdminProfile);
    setAdminProfileTab("perfil");
    setEditandoPerfil(false);
  };
  const handleCadastroNovoAdmin = () => {
    if (!novoAdmin.nome || !novoAdmin.cpf || !novoAdmin.email || !novoAdmin.senha) {
      alert("Por favor, preencha todos os campos obrigat\xF3rios");
      return;
    }
    if (novoAdmin.senha !== novoAdmin.confirmarSenha) {
      alert("As senhas n\xE3o conferem!");
      return;
    }
    if (novoAdmin.senha.length < 6) {
      alert("A senha deve ter pelo menos 6 caracteres");
      return;
    }
    alert(`Novo administrador cadastrado com sucesso!

Nome: ${novoAdmin.nome}
CPF: ${novoAdmin.cpf}
Email: ${novoAdmin.email}`);
    setNovoAdmin({
      nome: "",
      cpf: "",
      email: "",
      telefone: "",
      senha: "",
      confirmarSenha: ""
    });
  };
  const handleSalvarPerfil = () => {
    if (!perfilAdmin.nome || !perfilAdmin.cpf) {
      alert("Nome e CPF s\xE3o obrigat\xF3rios");
      return;
    }
    alert("Perfil atualizado com sucesso!");
    setEditandoPerfil(false);
  };
  const handleCadastrarEvento = () => {
    if (!novoEvento.titulo || !novoEvento.data || !novoEvento.horario || !novoEvento.local) {
      alert("Por favor, preencha todos os campos obrigat\xF3rios (t\xEDtulo, data, hor\xE1rio e local)");
      return;
    }
    if ((novoEvento.tipo === "Jogo" || novoEvento.tipo === "Amistoso") && !novoEvento.timeRival) {
      alert(`Para ${novoEvento.tipo.toLowerCase()}s, \xE9 obrigat\xF3rio informar o time advers\xE1rio`);
      return;
    }
    const evento = {
      id: Date.now(),
      ...novoEvento
    };
    setEventos([...eventos, evento]);
    setNovoEvento({
      titulo: "",
      data: "",
      horario: "",
      local: "",
      tipo: "Treino",
      equipes: [],
      status: "Agendado",
      timeRival: "",
      categoria: "",
      campeonato: "",
      fase: "",
      mandante: true,
      logoRival: null,
      logoRivalPreview: null
    });
    setShowNovoEvento(false);
    alert("\u2705 Evento cadastrado com sucesso!");
  };
  const handleCadastrarEquipe = () => {
    if (!novaEquipe.nome || !novaEquipe.tecnico) {
      alert("Por favor, preencha todos os campos obrigat\xF3rios (nome da equipe e t\xE9cnico)");
      return;
    }
    const equipeExistente = equipes.find((eq) => eq.nome.toLowerCase() === novaEquipe.nome.toLowerCase());
    if (equipeExistente) {
      alert("J\xE1 existe uma equipe com este nome. Por favor, escolha outro nome.");
      return;
    }
    const equipe = {
      id: Date.now(),
      nome: novaEquipe.nome,
      categoria: novaEquipe.categoria,
      genero: novaEquipe.genero,
      modalidade: novaEquipe.modalidade,
      tecnico: novaEquipe.tecnico,
      atletas: novaEquipe.atletasSelecionados,
      ativa: novaEquipe.ativa,
      observacoes: novaEquipe.observacoes,
      dataCriacao: (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR")
    };
    setEquipes([...equipes, equipe]);
    setNovaEquipe({
      nome: "",
      categoria: "Sub-15",
      genero: "Masculino",
      modalidade: "Futebol de Campo",
      tecnico: "",
      atletasSelecionados: [],
      ativa: true,
      observacoes: ""
    });
    setShowNovaEquipe(false);
    alert("\u2705 Equipe cadastrada com sucesso!");
  };
  const imprimirCarteirinhas = () => {
    if (carteirinhasSelecionadas.length === 0) {
      alert("Selecione pelo menos uma carteirinha para imprimir");
      return;
    }
    console.log("\u{1F50D} Iniciando impress\xE3o de carteirinhas...");
    console.log("\u{1F4CB} IDs selecionados:", carteirinhasSelecionadas);
    const atletasSelecionados = usuarios.atletas.filter((atleta) => {
      console.log(`\u{1F50D} Verificando atleta: ${atleta.nome} (ID: ${atleta.id})`);
      return carteirinhasSelecionadas.includes(atleta.id);
    });
    console.log("\u{1F465} Atletas encontrados para impress\xE3o:", atletasSelecionados.map((a) => a.nome));
    if (atletasSelecionados.length === 0) {
      alert("\u274C Erro: Nenhum atleta encontrado para impress\xE3o. Verifique a sele\xE7\xE3o.");
      console.error("\u274C Nenhum atleta encontrado com os IDs selecionados");
      return;
    }
    const printContent = `<!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Carteirinhas - Esporte Clube Jurema</title>
          <style>
            @page {
              size: A4;
              margin: 5mm;
            }
            
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: 'Arial', sans-serif;
              background: white;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            
            .print-container {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              grid-template-rows: repeat(5, 1fr);
              gap: 2mm;
              padding: 2mm;
              width: 100%;
              height: 100vh;
              page-break-after: always;
            }
            
            .carteirinha {
              width: calc((210mm - 10mm - 2mm) / 2);
              height: calc((297mm - 10mm - 8mm) / 5);
              position: relative;
              border: 2px solid #22c55e;
              border-radius: 8px;
              overflow: hidden;
              page-break-inside: avoid;
              background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
              box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            }
            
            .carteirinha-fundo {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background-size: cover;
              background-position: center;
              background-repeat: no-repeat;
              z-index: 1;
            }
            
            .carteirinha-conteudo {
              position: relative;
              z-index: 2;
              height: 100%;
              display: flex;
              flex-direction: column;
              background: rgba(255,255,255,0.95);
              backdrop-filter: blur(2px);
            }
            
            .carteirinha-header {
              background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
              color: white;
              padding: 3mm 2mm;
              text-align: center;
              border-radius: 6px 6px 0 0;
            }
            
            .clube-nome {
              font-size: 2.8mm;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 0.3mm;
              margin-bottom: 1mm;
            }
            
            .carteirinha-tipo {
              font-size: 1.8mm;
              opacity: 0.9;
              text-transform: uppercase;
              letter-spacing: 0.2mm;
            }
            
            .carteirinha-body {
              flex: 1;
              padding: 2.5mm;
              display: flex;
              gap: 2mm;
            }
            
            .dados-esquerda {
              flex: 1;
              display: flex;
              flex-direction: column;
              gap: 1.5mm;
            }
            
            .foto-container {
              width: 18mm;
              height: 24mm;
              border: 2px solid #22c55e;
              border-radius: 4px;
              background: white;
              display: flex;
              align-items: center;
              justify-content: center;
              overflow: hidden;
              flex-shrink: 0;
            }
            
            .foto-container img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
            
            .sem-foto {
              font-size: 1.5mm;
              color: #999;
              text-align: center;
              line-height: 1.2;
            }
            
            .campo-dados {
              margin-bottom: 1mm;
            }
            
            .campo-label {
              font-size: 1.4mm;
              color: #374151;
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.1mm;
              margin-bottom: 0.3mm;
            }
            
            .campo-valor {
              font-size: 1.8mm;
              color: #111827;
              font-weight: bold;
              line-height: 1.1;
            }
            
            .nome-completo {
              font-size: 2.2mm !important;
              color: #16a34a !important;
              text-transform: uppercase;
              letter-spacing: 0.2mm;
            }
            
            .categoria-badge {
              display: inline-block;
              background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
              color: white;
              padding: 0.8mm 1.5mm;
              border-radius: 3mm;
              font-size: 1.6mm;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 0.1mm;
            }
            
            .carteirinha-footer {
              background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
              padding: 2mm;
              border-top: 1px solid #d1d5db;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            
            .data-emissao {
              font-size: 1.3mm;
              color: #4b5563;
              font-weight: 500;
            }
            
            .data-validade {
              font-size: 1.4mm;
              color: #dc2626;
              font-weight: bold;
            }
            
            .numero-carteirinha {
              position: absolute;
              top: 2mm;
              right: 2mm;
              background: rgba(220, 38, 38, 0.1);
              color: #dc2626;
              padding: 0.8mm 1.2mm;
              border-radius: 2mm;
              font-size: 1.3mm;
              font-weight: bold;
              border: 1px solid #dc2626;
            }
            
            .debug-info {
              position: absolute;
              top: 1mm;
              left: 1mm;
              background: rgba(255,255,255,0.9);
              padding: 0.5mm;
              font-size: 1mm;
              border-radius: 1mm;
              z-index: 10;
              color: #000;
              border: 0.5px solid #ccc;
            }
            
            @media print {
              .carteirinha {
                break-inside: avoid;
              }
              .debug-info {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="print-container">
            ${atletasSelecionados.map((atleta, index) => {
      console.log(`\u{1F3AB} Gerando carteirinha ${index + 1}: ${atleta.nome}`);
      return `
                <div class="carteirinha">
                  <div class="debug-info">ID: ${atleta.id} | ${atleta.nome}</div>
                  
                  <!-- Plano de fundo da carteirinha -->
                  <div class="carteirinha-fundo" style="background-image: url('${planoFundoCarteirinha || "assets/iJS6IeSwmOtfeZAY_Jsl5.png"}');"></div>
                  
                  <div class="carteirinha-conteudo">
                    <!-- Header -->
                    <div class="carteirinha-header">
                      <div class="clube-nome">Esporte Clube Jurema</div>
                      <div class="carteirinha-tipo">Carteira de Atleta</div>
                    </div>
                    
                    <!-- Body -->
                    <div class="carteirinha-body">
                      <div class="dados-esquerda">
                        <div class="campo-dados">
                          <div class="campo-label">Nome Completo</div>
                          <div class="campo-valor nome-completo">${atleta.nome}</div>
                        </div>
                        
                        <div class="campo-dados">
                          <div class="campo-label">Data Nascimento</div>
                          <div class="campo-valor">${new Date(atleta.dataNascimento).toLocaleDateString("pt-BR")}</div>
                        </div>
                        
                        <div class="campo-dados">
                          <div class="campo-label">RG</div>
                          <div class="campo-valor">${atleta.rg || "N\xE3o informado"}</div>
                        </div>
                        
                        <div class="campo-dados">
                          <div class="campo-label">CPF</div>
                          <div class="campo-valor">${atleta.cpf}</div>
                        </div>
                        
                        <div class="campo-dados">
                          <div class="campo-label">Categoria</div>
                          <div class="categoria-badge">${atleta.categoria}</div>
                        </div>
                      </div>
                      
                      <div class="foto-container">
                        ${atleta.fotoPreview ? `<img src="${atleta.fotoPreview}" alt="${atleta.nome}" />` : `<div class="sem-foto">Foto<br/>3x4</div>`}
                      </div>
                    </div>
                    
                    <!-- Footer -->
                    <div class="carteirinha-footer">
                      <div class="data-emissao">
                        Emiss\xE3o: ${(/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR")}
                      </div>
                      <div class="data-validade">
                        V\xE1lida at\xE9: ${new Date(Date.now() + 2 * 365 * 24 * 60 * 60 * 1e3).toLocaleDateString("pt-BR")}
                      </div>
                    </div>
                  </div>
                  
                  <!-- N\xFAmero da carteirinha -->
                  <div class="numero-carteirinha">
                    N\xBA ${String(atleta.id).padStart(4, "0")}
                  </div>
                </div>
              `;
    }).join("")}
          </div>
          
          <script>
            console.log('\u{1F4C4} P\xE1gina de impress\xE3o carregada');
            console.log('\u{1F3AB} Total de carteirinhas: ${atletasSelecionados.length}');
            
            // Aguardar o carregamento das imagens
            window.addEventListener('load', function() {
              console.log('\u2705 Todas as imagens carregadas, iniciando impress\xE3o autom\xE1tica em 1 segundo...');
              setTimeout(function() {
                window.print();
              }, 1000);
            });
            
            // Log de erro caso alguma imagem n\xE3o carregue
            document.querySelectorAll('img').forEach(function(img, index) {
              img.onerror = function() {
                console.error('\u274C Erro ao carregar imagem ' + index + ':', img.src);
              };
              img.onload = function() {
                console.log('\u2705 Imagem ' + index + ' carregada:', img.src.substring(0, 50) + '...');
              };
            });
          <\/script>
        </body>
      </html>
    `;
    console.log("\u{1F5A5}\uFE0F Abrindo janela de impress\xE3o...");
    console.log("\u{1F4DD} Conte\xFAdo HTML gerado:", printContent.substring(0, 500) + "...");
    try {
      const printWindow = window.open("", "_blank", "width=800,height=600");
      if (!printWindow) {
        alert("\u274C Erro: N\xE3o foi poss\xEDvel abrir a janela de impress\xE3o. Verifique se o bloqueador de pop-ups est\xE1 desabilitado.");
        return;
      }
      printWindow.document.write(printContent);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.focus();
        console.log("\u2705 Janela de impress\xE3o aberta e focada");
      }, 500);
      printWindow.addEventListener("beforeunload", function() {
        console.log("\u{1F51A} Janela de impress\xE3o sendo fechada");
      });
    } catch (error) {
      console.error("\u274C Erro ao criar janela de impress\xE3o:", error);
      alert(`\u274C Erro ao abrir impress\xE3o: ${error.message}`);
    }
  };
  const imprimirFichas = (atletaIds = null) => {
    const atletasParaImprimir = atletaIds ? usuarios.atletas.filter((atleta) => atletaIds.includes(atleta.id)) : usuarios.atletas;
    if (atletasParaImprimir.length === 0) {
      alert("Nenhum atleta selecionado para impress\xE3o");
      return;
    }
    const printContent = `
      <html>
        <head>
          <title>Fichas dos Atletas - Esporte Clube Jurema</title>
          <style>
            @page {
              size: A4;
              margin: 15mm;
            }
            
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: Arial, sans-serif;
              background: white;
              color: #333;
              line-height: 1.4;
            }
            
            .ficha {
              page-break-after: always;
              padding: 20px;
              border: 2px solid #22c55e;
              border-radius: 10px;
              margin-bottom: 30px;
            }
            
            .ficha:last-child {
              page-break-after: auto;
            }
            
            .header {
              display: flex;
              align-items: center;
              margin-bottom: 20px;
              padding: 15px;
              background: linear-gradient(135deg, #22c55e, #16a34a);
              color: white;
              border-radius: 8px;
            }
            
            .logo {
              width: 60px;
              height: 60px;
              margin-right: 15px;
              border-radius: 8px;
              background: white;
              padding: 5px;
            }
            
            .header-text h1 {
              font-size: 18px;
              margin-bottom: 5px;
            }
            
            .header-text p {
              font-size: 12px;
              opacity: 0.9;
            }
            
            .conteudo {
              display: grid;
              grid-template-columns: 120px 1fr;
              gap: 20px;
              margin-bottom: 20px;
            }
            
            .foto-container {
              border: 2px solid #ddd;
              border-radius: 8px;
              height: 160px;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #f9f9f9;
            }
            
            .foto-container img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              border-radius: 6px;
            }
            
            .sem-foto {
              text-align: center;
              color: #999;
              font-size: 12px;
            }
            
            .dados-principais h2 {
              font-size: 22px;
              color: #22c55e;
              margin-bottom: 15px;
              border-bottom: 2px solid #22c55e;
              padding-bottom: 5px;
            }
            
            .dados-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 15px;
              margin-bottom: 20px;
            }
            
            .campo {
              margin-bottom: 8px;
            }
            
            .campo label {
              font-weight: bold;
              color: #555;
              display: inline-block;
              width: 80px;
            }
            
            .campo span {
              color: #333;
            }
            
            .secao {
              margin-bottom: 20px;
              padding: 15px;
              border-radius: 8px;
              border-left: 4px solid #22c55e;
            }
            
            .secao-esportiva {
              background: #eff6ff;
              border-left-color: #3b82f6;
            }
            
            .secao-contato {
              background: #f0fdf4;
              border-left-color: #22c55e;
            }
            
            .secao-endereco {
              background: #faf5ff;
              border-left-color: #a855f7;
            }
            
            .secao-familiar {
              background: #fff7ed;
              border-left-color: #f97316;
            }
            
            .secao h3 {
              font-size: 14px;
              margin-bottom: 10px;
              color: #555;
            }
            
            .categoria-badge {
              display: inline-block;
              background: #3b82f6;
              color: white;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 10px;
              font-weight: bold;
            }
            
            .rodape {
              border-top: 1px solid #ddd;
              padding-top: 15px;
              text-align: center;
              color: #666;
              font-size: 10px;
              margin-top: 20px;
            }
            
            @media print {
              .ficha {
                break-inside: avoid;
              }
            }
          </style>
        </head>
        <body>
          ${atletasParaImprimir.map((atleta) => `
            <div class="ficha">
              <div class="header">
                <img src="assets/QhAL9K6oDIcvbeFFc9ksg.png" alt="Logo" class="logo" />
                <div class="header-text">
                  <h1>Esporte Clube Jurema</h1>
                  <p>Ficha Completa do Atleta</p>
                </div>
              </div>
              
              <div class="conteudo">
                <div class="foto-container">
                  ${atleta.fotoPreview ? `<img src="${atleta.fotoPreview}" alt="${atleta.nome}" />` : `<div class="sem-foto">Foto 3x4<br/>n\xE3o dispon\xEDvel</div>`}
                </div>
                
                <div class="dados-principais">
                  <h2>${atleta.nome}</h2>
                  <div class="dados-grid">
                    <div class="campo">
                      <label>CPF:</label>
                      <span>${atleta.cpf}</span>
                    </div>
                    <div class="campo">
                      <label>RG:</label>
                      <span>${atleta.rg || "N\xE3o informado"}</span>
                    </div>
                    <div class="campo">
                      <label>Nascimento:</label>
                      <span>${new Date(atleta.dataNascimento).toLocaleDateString("pt-BR")}</span>
                    </div>
                    <div class="campo">
                      <label>Idade:</label>
                      <span>${calcularIdade(atleta.dataNascimento)} anos</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="secao secao-esportiva">
                <h3>\u{1F3C3} Informa\xE7\xF5es Esportivas</h3>
                <div class="dados-grid">
                  <div class="campo">
                    <label>Categoria:</label>
                    <span class="categoria-badge">${atleta.categoria}</span>
                  </div>
                  <div class="campo">
                    <label>Modalidade:</label>
                    <span>${atleta.modalidade}</span>
                  </div>
                </div>
              </div>
              
              <div class="secao secao-contato">
                <h3>\u{1F4DE} Contato</h3>
                <div class="dados-grid">
                  <div class="campo">
                    <label>Telefone:</label>
                    <span>${atleta.telefone || "N\xE3o informado"}</span>
                  </div>
                  <div class="campo">
                    <label>Email:</label>
                    <span>${atleta.email || "N\xE3o informado"}</span>
                  </div>
                </div>
              </div>
              
              <div class="secao secao-endereco">
                <h3>\u{1F3E0} Endere\xE7o</h3>
                <div class="campo">
                  <label>Logradouro:</label>
                  <span>${atleta.logradouro ? `${atleta.logradouro}, ${atleta.numero || "S/N"}${atleta.complemento ? ` - ${atleta.complemento}` : ""}` : "N\xE3o informado"}</span>
                </div>
                ${atleta.bairro ? `
                  <div class="campo">
                    <label>Bairro:</label>
                    <span>${atleta.bairro} - ${atleta.cidade}/${atleta.uf}</span>
                  </div>
                ` : ""}
                ${atleta.cep ? `
                  <div class="campo">
                    <label>CEP:</label>
                    <span>${atleta.cep}</span>
                  </div>
                ` : ""}
              </div>
              
              <div class="secao secao-familiar">
                <h3>\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466} Informa\xE7\xF5es Familiares</h3>
                <div class="dados-grid">
                  <div class="campo">
                    <label>Pai:</label>
                    <span>${atleta.nomePai || "N\xE3o informado"}</span>
                  </div>
                  <div class="campo">
                    <label>M\xE3e:</label>
                    <span>${atleta.nomeMae || "N\xE3o informado"}</span>
                  </div>
                  ${atleta.responsavel ? `
                    <div class="campo">
                      <label>Respons\xE1vel:</label>
                      <span>${atleta.responsavel}</span>
                    </div>
                    <div class="campo">
                      <label>CPF Resp.:</label>
                      <span>${atleta.cpfResponsavel || "N\xE3o informado"}</span>
                    </div>
                    <div class="campo">
                      <label>Tel. Resp.:</label>
                      <span>${atleta.telefoneResponsavel || "N\xE3o informado"}</span>
                    </div>
                  ` : ""}
                </div>
              </div>
              
              <div class="rodape">
                <p>Ficha gerada em ${(/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR")} \xE0s ${(/* @__PURE__ */ new Date()).toLocaleTimeString("pt-BR")}</p>
                <p><strong>Documento v\xE1lido apenas com assinatura da administra\xE7\xE3o</strong></p>
              </div>
            </div>
          `).join("")}
        </body>
      </html>
    `;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };
  const calcularIdade = (dataNascimento) => {
    const hoje = /* @__PURE__ */ new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || mes === 0 && hoje.getDate() < nascimento.getDate()) {
      idade--;
    }
    return idade;
  };
  const calcularCategoria = (dataNascimento) => {
    const anoNascimento = new Date(dataNascimento).getFullYear();
    if (anoNascimento >= 2014 && anoNascimento <= 2015) return "Sub-11";
    if (anoNascimento >= 2013 && anoNascimento <= 2014) return "Sub-12";
    if (anoNascimento >= 2012 && anoNascimento <= 2013) return "Sub-13";
    if (anoNascimento >= 2011 && anoNascimento <= 2012) return "Sub-14";
    if (anoNascimento >= 2010 && anoNascimento <= 2011) return "Sub-15";
    if (anoNascimento >= 2009 && anoNascimento <= 2010) return "Sub-16";
    if (anoNascimento >= 2008 && anoNascimento <= 2009) return "Sub-17";
    const idade = calcularIdade(dataNascimento);
    if (idade >= 18 && idade < 35) return "Amador";
    if (idade >= 35 && idade < 45) return "Veterano";
    if (idade >= 45 && idade < 50) return "Master";
    if (idade >= 50) return "HiperMaster";
    return "Indefinida";
  };
  const buscarCEP = async (cep) => {
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setCadastroForm((prev) => ({
            ...prev,
            logradouro: data.logradouro || "",
            bairro: data.bairro || "",
            cidade: data.localidade || "",
            uf: data.uf || ""
          }));
        } else {
          alert("CEP n\xE3o encontrado!");
        }
      } catch (error) {
        console.error("Erro ao buscar CEP:", error);
        alert("Erro ao buscar CEP. Tente novamente.");
      }
    }
  };
  const handleFotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione apenas arquivos de imagem");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no m\xE1ximo 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (e2) => {
        setCadastroForm((prev) => ({
          ...prev,
          foto3x4: file,
          fotoPreview: e2.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  const removeFoto = () => {
    setCadastroForm((prev) => ({
      ...prev,
      foto3x4: null,
      fotoPreview: null
    }));
  };
  const handleLogoRivalUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione apenas arquivos de imagem");
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        alert("A imagem deve ter no m\xE1ximo 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (e2) => {
        setNovoEvento((prev) => ({
          ...prev,
          logoRival: file,
          logoRivalPreview: e2.target.result
        }));
        console.log("\u2705 Logo do rival carregado com sucesso");
      };
      reader.readAsDataURL(file);
    }
  };
  const removeLogoRival = () => {
    setNovoEvento((prev) => ({
      ...prev,
      logoRival: null,
      logoRivalPreview: null
    }));
    console.log("\u{1F5D1}\uFE0F Logo do rival removido");
  };
  const handlePlanoFundoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione apenas arquivos de imagem");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no m\xE1ximo 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (e2) => {
        setPlanoFundoCarteirinha(e2.target.result);
        setShowUploadFundo(false);
        console.log("\u2705 Plano de fundo da carteirinha carregado");
      };
      reader.readAsDataURL(file);
    }
  };
  const removePlanoFundo = () => {
    setPlanoFundoCarteirinha(null);
    console.log("\u{1F5D1}\uFE0F Plano de fundo da carteirinha removido");
  };
  if (currentView === "login") {
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "min-h-screen flex items-center justify-center p-4",
        style: { background: `linear-gradient(135deg, ${cores.verde[50]} 0%, ${cores.verde[100]} 100%)` }
      },
      /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-8" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-center mb-4" }, /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement(
        "img",
        {
          src: "assets/QhAL9K6oDIcvbeFFc9ksg.png",
          alt: "Esporte Clube Jurema",
          className: "w-20 h-20 object-contain"
        }
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "absolute -inset-2 rounded-full opacity-20",
          style: { backgroundColor: cores.verde[200] }
        }
      ))), /* @__PURE__ */ React.createElement(
        "h1",
        {
          className: "text-3xl font-bold mb-2",
          style: { color: cores.verde[700] }
        },
        "Esporte Clube Jurema"
      ), /* @__PURE__ */ React.createElement("p", { style: { color: cores.gray[600] } }, "Sistema de Gest\xE3o Esportiva")), /* @__PURE__ */ React.createElement("div", { className: "mb-6" }, /* @__PURE__ */ React.createElement(
        "label",
        {
          className: "block text-sm font-medium mb-3 text-center",
          style: { color: cores.gray[700] }
        },
        "Tipo de Acesso"
      ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setTipoUsuario("atleta"),
          className: `flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${tipoUsuario === "atleta" ? "border-opacity-100 text-white shadow-lg" : "border-gray-300 bg-white hover:border-gray-400"}`,
          style: {
            borderColor: tipoUsuario === "atleta" ? cores.verde[500] : "",
            backgroundColor: tipoUsuario === "atleta" ? cores.verde[500] : "",
            color: tipoUsuario === "atleta" ? "white" : cores.gray[600]
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-center gap-2" }, /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "font-semibold" }, "Atleta"), /* @__PURE__ */ React.createElement("div", { className: "text-xs opacity-80" }, "Acesso do atleta")))
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setTipoUsuario("admin"),
          className: `flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${tipoUsuario === "admin" ? "border-opacity-100 text-white shadow-lg" : "border-gray-300 bg-white hover:border-gray-400"}`,
          style: {
            borderColor: tipoUsuario === "admin" ? cores.azul[500] : "",
            backgroundColor: tipoUsuario === "admin" ? cores.azul[500] : "",
            color: tipoUsuario === "admin" ? "white" : cores.gray[600]
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-center gap-2" }, /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "font-semibold" }, "Administrador"), /* @__PURE__ */ React.createElement("div", { className: "text-xs opacity-80" }, "Painel admin")))
      ))), /* @__PURE__ */ React.createElement("div", { className: "space-y-4 mb-6" }, loginError && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "px-4 py-3 rounded-lg border text-sm",
          style: {
            backgroundColor: cores.vermelho[50],
            borderColor: cores.vermelho[200],
            color: cores.vermelho[700]
          }
        },
        loginError
      ), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
        "label",
        {
          className: "block text-sm font-medium mb-2",
          style: { color: cores.gray[700] }
        },
        "CPF"
      ), /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "text",
          placeholder: "000.000.000-00",
          value: loginForm.cpf,
          onChange: handleCPFChange,
          maxLength: "14",
          className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
          style: {
            borderColor: cores.gray[300],
            focusRingColor: cores.verde[500]
          },
          onFocus: (e) => {
            e.target.style.borderColor = cores.verde[500];
            e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
          },
          onBlur: (e) => {
            e.target.style.borderColor = cores.gray[300];
            e.target.style.boxShadow = "none";
          }
        }
      )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
        "label",
        {
          className: "block text-sm font-medium mb-2",
          style: { color: cores.gray[700] }
        },
        "Senha"
      ), /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: showPassword ? "text" : "password",
          placeholder: "Digite sua senha",
          value: loginForm.senha,
          onChange: (e) => setLoginForm({ ...loginForm, senha: e.target.value }),
          onKeyPress: (e) => {
            if (e.key === "Enter") {
              handleLogin();
            }
          },
          className: "w-full p-3 pr-12 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
          style: {
            borderColor: cores.gray[300]
          },
          onFocus: (e) => {
            e.target.style.borderColor = cores.verde[500];
            e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
          },
          onBlur: (e) => {
            e.target.style.borderColor = cores.gray[300];
            e.target.style.boxShadow = "none";
          }
        }
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: () => setShowPassword(!showPassword),
          className: "absolute right-3 top-1/2 transform -translate-y-1/2 hover:opacity-70 focus:outline-none transition-opacity",
          style: { color: cores.gray[400] }
        },
        showPassword ? /* @__PURE__ */ React.createElement("svg", { className: "h-5 w-5", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" })) : /* @__PURE__ */ React.createElement("svg", { className: "h-5 w-5", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z" }), /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.543 7-1.275 4.057-5.065 7-9.543 7-4.477 0-8.268-2.943-9.542-7z" }))
      ))), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: handleLogin,
          className: "w-full py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
          style: {
            backgroundColor: tipoUsuario === "admin" ? cores.azul[600] : cores.verde[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = tipoUsuario === "admin" ? cores.azul[700] : cores.verde[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = tipoUsuario === "admin" ? cores.azul[600] : cores.verde[600];
          }
        },
        "Entrar como ",
        tipoUsuario === "admin" ? "Administrador" : "Atleta"
      )), /* @__PURE__ */ React.createElement("div", { className: "text-center space-y-3" }, /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[500] } }, "Primeiro acesso?"), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setCurrentView("cadastro"),
          className: "flex-1 py-2 px-4 rounded-lg transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.azul[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.azul[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.azul[600];
          }
        },
        "Cadastre-se"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => setCurrentView("cadastro-menor"),
          className: "flex-1 py-2 px-4 rounded-lg transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.laranja[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.laranja[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.laranja[600];
          }
        },
        "Cadastro de Menor"
      ))), /* @__PURE__ */ React.createElement("div", { className: "border-t pt-6 mt-6", style: { borderColor: cores.gray[200] } }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold mb-3", style: { color: cores.gray[700] } }, "Usu\xE1rios de Teste:"), tipoUsuario === "admin" ? /* @__PURE__ */ React.createElement("div", { className: "space-y-2 text-sm" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-3 rounded-lg border",
          style: {
            backgroundColor: cores.azul[50],
            borderColor: cores.azul[200]
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mb-2" }, /* @__PURE__ */ React.createElement(
          "svg",
          {
            className: "w-4 h-4",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            style: { color: cores.azul[600] }
          },
          /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" })
        ), /* @__PURE__ */ React.createElement("strong", { style: { color: cores.azul[800] } }, "Administrador")),
        /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "CPF:"), " 123.456.789-10"),
        /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Senha:"), " admin123"),
        /* @__PURE__ */ React.createElement("div", { className: "text-xs mt-1", style: { color: cores.azul[600] } }, "\u2022 Acesso total ao sistema")
      )) : /* @__PURE__ */ React.createElement("div", { className: "space-y-2 text-sm" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-3 rounded-lg border",
          style: {
            backgroundColor: cores.verde[50],
            borderColor: cores.verde[200]
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mb-2" }, /* @__PURE__ */ React.createElement(
          "svg",
          {
            className: "w-4 h-4",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            style: { color: cores.verde[600] }
          },
          /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" })
        ), /* @__PURE__ */ React.createElement("strong", { style: { color: cores.verde[800] } }, "Atletas Dispon\xEDveis"))
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-2 rounded",
          style: { backgroundColor: cores.gray[50] }
        },
        /* @__PURE__ */ React.createElement("strong", null, "Pedro (Sub-15):"),
        " CPF: 111.222.333-44 | Senha: pedro123"
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-2 rounded",
          style: { backgroundColor: cores.gray[50] }
        },
        /* @__PURE__ */ React.createElement("strong", null, "Ana (Sub-17):"),
        " CPF: 222.333.444-55 | Senha: ana123"
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-2 rounded",
          style: { backgroundColor: cores.gray[50] }
        },
        /* @__PURE__ */ React.createElement("strong", null, "Carlos (Veterano):"),
        " CPF: 333.444.555-66 | Senha: carlos123"
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-2 rounded",
          style: { backgroundColor: cores.gray[50] }
        },
        /* @__PURE__ */ React.createElement("strong", null, "Roberto (HiperMaster):"),
        " CPF: 444.555.666-77 | Senha: roberto123"
      ))))
    );
  }
  if (currentView === "atleta") {
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen", style: { backgroundColor: cores.gray[50] } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "text-white p-4 shadow-lg",
        style: {
          background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)`
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement(
        "img",
        {
          src: "assets/QhAL9K6oDIcvbeFFc9ksg.png",
          alt: "Logo",
          className: "w-10 h-10 object-contain"
        }
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "absolute -inset-1 rounded-full opacity-20",
          style: { backgroundColor: cores.verde[200] }
        }
      )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "text-xl font-bold" }, "Esporte Clube Jurema"), /* @__PURE__ */ React.createElement("p", { className: "text-sm opacity-90" }, "\xC1rea do Atleta"))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: toggleProfile,
          className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.verde[700],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.verde[800];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.verde[700];
          }
        },
        currentUser.nome
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: handleLogout,
          className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.vermelho[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.vermelho[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.vermelho[600];
          }
        },
        "Sair"
      )))
    ), showProfile && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white p-6 rounded-xl w-full max-w-md shadow-2xl" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-xl font-bold mb-4",
        style: { color: cores.gray[800] }
      },
      "Meu Perfil"
    ), /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Nome:"), " ", currentUser.nome), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "CPF:"), " ", currentUser.cpf), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Categoria:"), /* @__PURE__ */ React.createElement(
      "span",
      {
        className: "ml-2 px-2 py-1 rounded text-sm font-medium",
        style: {
          backgroundColor: cores.verde[100],
          color: cores.verde[800]
        }
      },
      currentUser.categoria
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Modalidade:"), " ", currentUser.modalidade), currentUser.responsavel && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Respons\xE1vel:"), " ", currentUser.responsavel), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Tel. Respons\xE1vel:"), " ", currentUser.telefoneResponsavel))), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: toggleProfile,
        className: "w-full mt-4 py-2 rounded-lg transition-all duration-200 font-medium",
        style: {
          backgroundColor: cores.gray[600],
          color: "white"
        },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.gray[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.gray[600];
        }
      },
      "Fechar"
    ))), /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement("div", { className: "mb-6" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-2xl font-bold",
        style: { color: cores.gray[800] }
      },
      "Bem-vindo, ",
      currentUser.nome,
      "!"
    ), /* @__PURE__ */ React.createElement("p", { style: { color: cores.gray[600] } }, "Categoria: ", currentUser.categoria, " | Modalidade: ", currentUser.modalidade)), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl shadow-lg p-6 border border-opacity-10", style: { borderColor: cores.azul[200] } }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold mb-4 flex items-center gap-2",
        style: { color: cores.azul[800] }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" })),
      "Pr\xF3ximos Jogos"
    ), /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, jogos.filter((jogo) => jogo.categoria === currentUser.categoria).map((jogo) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: jogo.id,
        className: "border-l-4 pl-4 p-3 rounded-r-lg transition-all duration-200 hover:shadow-md",
        style: {
          borderColor: cores.azul[500],
          backgroundColor: cores.azul[50]
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "font-medium", style: { color: cores.azul[800] } }, jogo.tipo),
      jogo.adversario && /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[600] } }, "vs ", jogo.adversario),
      /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[500] } }, new Date(jogo.data).toLocaleDateString("pt-BR"), " \xE0s ", jogo.horario),
      /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[500] } }, jogo.local)
    )), jogos.filter((jogo) => jogo.categoria === currentUser.categoria).length === 0 && /* @__PURE__ */ React.createElement("p", { className: "text-sm", style: { color: cores.gray[500] } }, "Nenhum jogo agendado para sua categoria"))), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl shadow-lg p-6 border border-opacity-10", style: { borderColor: cores.verde[200] } }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold mb-4 flex items-center gap-2",
        style: { color: cores.verde[800] }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" })),
      "Rifas Dispon\xEDveis"
    ), /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, rifas.filter((rifa) => rifa.ativa).map((rifa) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: rifa.id,
        className: "border rounded-xl p-3 transition-all duration-200 hover:shadow-md",
        style: {
          borderColor: cores.verde[200],
          backgroundColor: cores.verde[50]
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "font-medium", style: { color: cores.verde[800] } }, rifa.nome),
      /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[600] } }, rifa.premio),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-lg font-bold",
          style: { color: cores.verde[600] }
        },
        "R$ ",
        rifa.valor.toFixed(2)
      ),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "w-full mt-2 py-1 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.verde[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.verde[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.verde[600];
          }
        },
        "Comprar N\xFAmero"
      )
    )))), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl shadow-lg p-6 border border-opacity-10", style: { borderColor: cores.roxo[200] } }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold mb-4 flex items-center gap-2",
        style: { color: cores.roxo[800] }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" })),
      "Informa\xE7\xF5es"
    ), /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "border-l-4 pl-4 p-3 rounded-r-lg",
        style: {
          borderColor: cores.roxo[500],
          backgroundColor: cores.roxo[50]
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "font-medium", style: { color: cores.roxo[800] } }, "Hor\xE1rios de Treino"),
      /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[600] } }, currentUser.categoria.includes("Sub") ? "Ter\xE7as e Quintas: 15:00-17:00" : "Ter\xE7as e Quintas: 19:00-21:00")
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "border-l-4 pl-4 p-3 rounded-r-lg",
        style: {
          borderColor: cores.roxo[500],
          backgroundColor: cores.roxo[50]
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "font-medium", style: { color: cores.roxo[800] } }, "Local dos Treinos"),
      /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[600] } }, "Campo do Jurema")
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "border-l-4 pl-4 p-3 rounded-r-lg",
        style: {
          borderColor: cores.roxo[500],
          backgroundColor: cores.roxo[50]
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "font-medium", style: { color: cores.roxo[800] } }, "Contato"),
      /* @__PURE__ */ React.createElement("div", { className: "text-sm", style: { color: cores.gray[600] } }, "(11) 99999-0000")
    )))))));
  }
  if (currentView === "admin") {
    return /* @__PURE__ */ React.createElement("div", { className: "min-h-screen", style: { backgroundColor: cores.gray[50] } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "text-white p-4 shadow-lg",
        style: {
          background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)`
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement(
        "img",
        {
          src: "assets/QhAL9K6oDIcvbeFFc9ksg.png",
          alt: "Logo",
          className: "w-10 h-10 object-contain"
        }
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "absolute -inset-1 rounded-full opacity-20",
          style: { backgroundColor: cores.azul[200] }
        }
      )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "text-xl font-bold" }, "Esporte Clube Jurema"), /* @__PURE__ */ React.createElement("p", { className: "text-sm opacity-90" }, "Painel Administrativo"))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: toggleAdminProfile,
          className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.azul[700],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.azul[800];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.azul[700];
          }
        },
        currentUser.nome,
        " (Admin)"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: handleLogout,
          className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.vermelho[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.vermelho[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.vermelho[600];
          }
        },
        "Sair"
      )))
    ), /* @__PURE__ */ React.createElement("div", { className: "bg-white border-b shadow-sm", style: { borderColor: cores.gray[200] } }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement("div", { className: "flex overflow-x-auto" }, [
      { id: "dashboard", label: "Dashboard", icon: "\u{1F4CA}" },
      { id: "equipes", label: "Equipes", icon: "\u{1F465}" },
      { id: "eventos", label: "Eventos", icon: "\u{1F4C5}" },
      { id: "rifas", label: "Rifas", icon: "\u{1F3B2}" },
      { id: "chat", label: "Chat", icon: "\u{1F4AC}" },
      { id: "relatorios", label: "Relat\xF3rios", icon: "\u{1F4CB}" }
    ].map((tab) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: tab.id,
        onClick: () => setAdminTab(tab.id),
        className: `px-6 py-3 font-medium whitespace-nowrap transition-all duration-200 border-b-2 ${adminTab === tab.id ? "text-white shadow-sm" : "hover:opacity-80"}`,
        style: {
          borderBottomColor: adminTab === tab.id ? cores.azul[500] : "transparent",
          backgroundColor: adminTab === tab.id ? cores.azul[500] : "transparent",
          color: adminTab === tab.id ? "white" : cores.gray[600]
        }
      },
      /* @__PURE__ */ React.createElement("span", { className: "mr-2" }, tab.icon),
      tab.label
    ))))), adminTab === "dashboard" && /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-2xl font-bold mb-6",
        style: { color: cores.gray[800] }
      },
      "Dashboard"
    ), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6 mb-8" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.azul[500] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-3xl font-bold",
          style: { color: cores.azul[600] }
        },
        usuarios.atletas.length
      ),
      /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Total de Atletas")
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.verde[500] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-3xl font-bold",
          style: { color: cores.verde[600] }
        },
        usuarios.atletas.filter((a) => calcularIdade(a.dataNascimento) < 18).length
      ),
      /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Atletas Menores")
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.roxo[500] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-3xl font-bold",
          style: { color: cores.roxo[600] }
        },
        jogos.length
      ),
      /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Jogos Agendados")
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.laranja[500] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-3xl font-bold",
          style: { color: cores.laranja[600] }
        },
        rifas.filter((r) => r.ativa).length
      ),
      /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Rifas Ativas")
    )), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl shadow-lg overflow-hidden" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-6 border-b",
        style: {
          backgroundColor: cores.gray[50],
          borderColor: cores.gray[200]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h3",
        {
          className: "text-xl font-semibold",
          style: { color: cores.gray[800] }
        },
        "Atletas Cadastrados"
      )
    ), /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "w-full" }, /* @__PURE__ */ React.createElement("thead", { style: { backgroundColor: cores.gray[50] } }, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Nome"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "CPF"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Categoria"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Modalidade"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Respons\xE1vel"
    ))), /* @__PURE__ */ React.createElement("tbody", null, usuarios.atletas.map((atleta, index) => /* @__PURE__ */ React.createElement(
      "tr",
      {
        key: atleta.id,
        className: "border-b transition-colors duration-150 hover:bg-opacity-50",
        style: {
          borderColor: cores.gray[200],
          backgroundColor: index % 2 === 0 ? "transparent" : cores.gray[25]
        },
        onMouseEnter: (e) => {
          e.currentTarget.style.backgroundColor = cores.gray[50];
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.backgroundColor = index % 2 === 0 ? "transparent" : cores.gray[25];
        }
      },
      /* @__PURE__ */ React.createElement("td", { className: "p-4", style: { color: cores.gray[800] } }, atleta.nome),
      /* @__PURE__ */ React.createElement("td", { className: "p-4", style: { color: cores.gray[600] } }, atleta.cpf),
      /* @__PURE__ */ React.createElement("td", { className: "p-4" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "px-2 py-1 rounded text-sm font-medium",
          style: {
            backgroundColor: cores.azul[100],
            color: cores.azul[800]
          }
        },
        atleta.categoria
      )),
      /* @__PURE__ */ React.createElement("td", { className: "p-4", style: { color: cores.gray[600] } }, atleta.modalidade),
      /* @__PURE__ */ React.createElement("td", { className: "p-4", style: { color: cores.gray[600] } }, atleta.responsavel || "-")
    )))))))), adminTab === "equipes" && /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-6" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-2xl font-bold",
        style: { color: cores.gray[800] }
      },
      "Gerenciar Equipes"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setShowNovaEquipe(true),
        className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2",
        style: {
          backgroundColor: cores.azul[600],
          color: "white"
        },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.azul[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.azul[600];
        }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 6v6m0 0v6m0-6h6m-6 0H6" })),
      "Nova Equipe"
    )), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" }, equipes.map((equipe) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: equipe.id,
        className: "bg-white rounded-xl shadow-lg p-6 transition-all duration-200 hover:shadow-xl border border-opacity-20",
        style: { borderColor: cores.gray[200] }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-start mb-4" }, /* @__PURE__ */ React.createElement(
        "h3",
        {
          className: "text-xl font-semibold",
          style: { color: cores.gray[800] }
        },
        equipe.nome
      ), /* @__PURE__ */ React.createElement(
        "span",
        {
          className: `px-2 py-1 rounded text-xs font-bold ${equipe.ativa ? `text-white` : `text-white`}`,
          style: {
            backgroundColor: equipe.ativa ? cores.verde[500] : cores.vermelho[500]
          }
        },
        equipe.ativa ? "Ativa" : "Inativa"
      )),
      /* @__PURE__ */ React.createElement("div", { className: "space-y-2 text-sm" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Categoria:"), " ", equipe.categoria), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "G\xEAnero:"), " ", equipe.genero), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Modalidade:"), " ", equipe.modalidade), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "T\xE9cnico:"), " ", equipe.tecnico), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Atletas:"), " ", equipe.atletas.length)),
      /* @__PURE__ */ React.createElement("div", { className: "flex gap-2 mt-4" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.azul[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.azul[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.azul[600];
          }
        },
        "Editar"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md",
          style: {
            backgroundColor: cores.verde[600],
            color: "white"
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.verde[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.verde[600];
          }
        },
        "Ver Atletas"
      ))
    ))))), adminTab === "eventos" && /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-6" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-2xl font-bold",
        style: { color: cores.gray[800] }
      },
      "Gerenciar Eventos"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setShowNovoEvento(true),
        className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2",
        style: {
          backgroundColor: cores.verde[600],
          color: "white"
        },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.verde[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.verde[600];
        }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 6v6m0 0v6m0-6h6m-6 0H6" })),
      "Novo Evento"
    )), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl shadow-lg overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ React.createElement("table", { className: "w-full" }, /* @__PURE__ */ React.createElement("thead", { style: { backgroundColor: cores.gray[50] } }, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Evento"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Data/Hora"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Local"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Tipo"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "Status"
    ), /* @__PURE__ */ React.createElement(
      "th",
      {
        className: "text-left p-4 font-semibold",
        style: { color: cores.gray[700] }
      },
      "A\xE7\xF5es"
    ))), /* @__PURE__ */ React.createElement("tbody", null, eventos.map((evento, index) => /* @__PURE__ */ React.createElement(
      "tr",
      {
        key: evento.id,
        className: "border-b transition-colors duration-150",
        style: {
          borderColor: cores.gray[200],
          backgroundColor: index % 2 === 0 ? "transparent" : cores.gray[25]
        },
        onMouseEnter: (e) => {
          e.currentTarget.style.backgroundColor = cores.gray[50];
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.backgroundColor = index % 2 === 0 ? "transparent" : cores.gray[25];
        }
      },
      /* @__PURE__ */ React.createElement("td", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "font-medium",
          style: { color: cores.gray[800] }
        },
        evento.titulo
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-sm",
          style: { color: cores.gray[600] }
        },
        evento.descricao
      ))),
      /* @__PURE__ */ React.createElement("td", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[800] } }, new Date(evento.data).toLocaleDateString("pt-BR")), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-sm",
          style: { color: cores.gray[600] }
        },
        evento.horario
      )),
      /* @__PURE__ */ React.createElement("td", { className: "p-4", style: { color: cores.gray[600] } }, evento.local),
      /* @__PURE__ */ React.createElement("td", { className: "p-4" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "px-2 py-1 rounded text-xs font-bold text-white",
          style: {
            backgroundColor: evento.tipo === "Campeonato" ? cores.azul[500] : cores.gray[500]
          }
        },
        evento.tipo
      )),
      /* @__PURE__ */ React.createElement("td", { className: "p-4" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "px-2 py-1 rounded text-xs font-bold text-white",
          style: {
            backgroundColor: evento.status === "Confirmado" ? cores.verde[500] : cores.laranja[500]
          }
        },
        evento.status
      )),
      /* @__PURE__ */ React.createElement("td", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "px-3 py-1 rounded text-sm transition-all duration-200 font-medium text-white shadow-sm hover:shadow-md",
          style: { backgroundColor: cores.azul[600] },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.azul[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.azul[600];
          }
        },
        "Editar"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "px-3 py-1 rounded text-sm transition-all duration-200 font-medium text-white shadow-sm hover:shadow-md",
          style: { backgroundColor: cores.vermelho[600] },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.vermelho[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.vermelho[600];
          }
        },
        "Excluir"
      )))
    )))))))), showNovoEvento && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center", style: { zIndex: 5e4 } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-2xl w-full max-w-2xl max-h-90vh overflow-y-auto shadow-2xl",
        style: { border: `2px solid ${cores.verde[200]}` }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-white p-6 rounded-t-2xl",
          style: {
            background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)`
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold" }, "\u2705 Cadastrar Novo Evento"), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowNovoEvento(false),
            className: "text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }))
        )),
        /* @__PURE__ */ React.createElement("p", { className: "opacity-90 mt-2" }, "Preencha os dados do novo evento")
      ),
      /* @__PURE__ */ React.createElement("div", { className: "p-6 space-y-6" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 rounded-xl border",
          style: {
            backgroundColor: cores.verde[50],
            borderColor: cores.verde[200]
          }
        },
        /* @__PURE__ */ React.createElement(
          "h3",
          {
            className: "font-semibold mb-3",
            style: { color: cores.verde[800] }
          },
          "Informa\xE7\xF5es do Evento"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "T\xEDtulo do Evento *"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "text",
            value: novoEvento.titulo,
            onChange: (e) => setNovoEvento({ ...novoEvento, titulo: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            placeholder: "Ex: Treino Sub-15, Campeonato Municipal",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.verde[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Tipo de Evento *"
        ), /* @__PURE__ */ React.createElement(
          "select",
          {
            value: novoEvento.tipo,
            onChange: (e) => setNovoEvento({ ...novoEvento, tipo: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.verde[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "Treino" }, "Treino"),
          /* @__PURE__ */ React.createElement("option", { value: "Jogo" }, "Jogo"),
          /* @__PURE__ */ React.createElement("option", { value: "Amistoso" }, "Amistoso")
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Data *"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "date",
            value: novoEvento.data,
            onChange: (e) => setNovoEvento({ ...novoEvento, data: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.verde[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Hor\xE1rio *"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "time",
            value: novoEvento.horario,
            onChange: (e) => setNovoEvento({ ...novoEvento, horario: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.verde[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Local *"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "text",
            value: novoEvento.local,
            onChange: (e) => setNovoEvento({ ...novoEvento, local: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            placeholder: "Ex: Campo do Jurema, Est\xE1dio Municipal",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.verde[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Status"
        ), /* @__PURE__ */ React.createElement(
          "select",
          {
            value: novoEvento.status,
            onChange: (e) => setNovoEvento({ ...novoEvento, status: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.verde[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "Agendado" }, "Agendado"),
          /* @__PURE__ */ React.createElement("option", { value: "Confirmado" }, "Confirmado"),
          /* @__PURE__ */ React.createElement("option", { value: "Cancelado" }, "Cancelado"),
          /* @__PURE__ */ React.createElement("option", { value: "Adiado" }, "Adiado")
        )))
      ), (novoEvento.tipo === "Jogo" || novoEvento.tipo === "Amistoso") && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 rounded-xl border",
          style: {
            backgroundColor: cores.vermelho[50],
            borderColor: cores.vermelho[200]
          }
        },
        /* @__PURE__ */ React.createElement(
          "h4",
          {
            className: "font-semibold mb-3",
            style: { color: cores.vermelho[800] }
          },
          novoEvento.tipo === "Jogo" ? "Informa\xE7\xF5es da Partida" : "Informa\xE7\xF5es do Amistoso"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Time Advers\xE1rio *"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "text",
            value: novoEvento.timeRival,
            onChange: (e) => setNovoEvento({ ...novoEvento, timeRival: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            placeholder: "Ex: Atl\xE9tico Unidos, Santos FC",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.vermelho[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.vermelho[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )), novoEvento.tipo === "Jogo" && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Campeonato"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "text",
            value: novoEvento.campeonato,
            onChange: (e) => setNovoEvento({ ...novoEvento, campeonato: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            placeholder: "Ex: Municipal, Estadual",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.vermelho[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.vermelho[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        ))),
        /* @__PURE__ */ React.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-2",
            style: { color: cores.gray[700] }
          },
          "Logo do Time Rival"
        ), /* @__PURE__ */ React.createElement("div", { className: "flex items-start gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "file",
            accept: "image/*",
            onChange: handleLogoRivalUpload,
            className: "hidden",
            id: "logoRival"
          }
        ), /* @__PURE__ */ React.createElement(
          "label",
          {
            htmlFor: "logoRival",
            className: "cursor-pointer inline-flex items-center gap-2 bg-white border-2 border-dashed rounded-lg p-4 text-center transition-all duration-200 hover:border-opacity-80",
            style: {
              borderColor: cores.gray[300],
              "&:hover": {
                borderColor: cores.vermelho[400],
                backgroundColor: cores.vermelho[50]
              }
            },
            onMouseEnter: (e) => {
              e.target.style.borderColor = cores.vermelho[400];
              e.target.style.backgroundColor = cores.vermelho[50];
            },
            onMouseLeave: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.backgroundColor = "white";
            }
          },
          /* @__PURE__ */ React.createElement(
            "svg",
            {
              className: "w-6 h-6",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24",
              style: { color: cores.gray[400] }
            },
            /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" })
          ),
          /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "text-sm font-medium",
              style: { color: cores.gray[700] }
            },
            "Clique para fazer upload"
          ), /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "text-xs",
              style: { color: cores.gray[500] }
            },
            "PNG, JPG at\xE9 2MB"
          ))
        )), novoEvento.logoRivalPreview && /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: novoEvento.logoRivalPreview,
            alt: "Logo do rival",
            className: "w-16 h-16 object-contain bg-white rounded-lg p-1",
            style: { border: `1px solid ${cores.gray[200]}` }
          }
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            onClick: removeLogoRival,
            className: "absolute -top-2 -right-2 rounded-full p-1 transition-colors duration-200",
            style: {
              backgroundColor: cores.vermelho[500],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.vermelho[600];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.vermelho[500];
            }
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-3 h-3", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }))
        ))), /* @__PURE__ */ React.createElement(
          "p",
          {
            className: "text-xs mt-1",
            style: { color: cores.gray[500] }
          },
          "O logo ser\xE1 exibido nas fichas e relat\xF3rios do jogo"
        ))
      ), novoEvento.titulo && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 rounded-xl border-l-4",
          style: {
            backgroundColor: cores.gray[50],
            borderColor: cores.verde[500]
          }
        },
        /* @__PURE__ */ React.createElement(
          "h4",
          {
            className: "font-semibold mb-2",
            style: { color: cores.gray[800] }
          },
          "Preview do Evento"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "flex items-start gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1 text-sm space-y-1" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "T\xEDtulo:"), " ", novoEvento.titulo), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Tipo:"), " ", novoEvento.tipo), novoEvento.data && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Data:"), " ", new Date(novoEvento.data).toLocaleDateString("pt-BR")), novoEvento.horario && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Hor\xE1rio:"), " ", novoEvento.horario), novoEvento.local && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Local:"), " ", novoEvento.local), novoEvento.timeRival && /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("strong", null, "Advers\xE1rio:"), /* @__PURE__ */ React.createElement("span", null, novoEvento.timeRival), novoEvento.logoRivalPreview && /* @__PURE__ */ React.createElement(
          "img",
          {
            src: novoEvento.logoRivalPreview,
            alt: "Logo rival",
            className: "w-6 h-6 object-contain bg-white rounded p-0.5",
            style: { border: `1px solid ${cores.gray[200]}` }
          }
        ))), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col items-center gap-2" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: "assets/QhAL9K6oDIcvbeFFc9ksg.png",
            alt: "Clube Jurema",
            className: "w-12 h-12 object-contain"
          }
        ), (novoEvento.tipo === "Jogo" || novoEvento.tipo === "Amistoso") && novoEvento.timeRival && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-xs font-medium",
            style: { color: cores.gray[500] }
          },
          "VS"
        ), novoEvento.logoRivalPreview ? /* @__PURE__ */ React.createElement(
          "img",
          {
            src: novoEvento.logoRivalPreview,
            alt: "Logo rival",
            className: "w-12 h-12 object-contain bg-white rounded p-1",
            style: { border: `1px solid ${cores.gray[200]}` }
          }
        ) : /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "w-12 h-12 rounded flex items-center justify-center",
            style: {
              backgroundColor: cores.gray[200],
              border: `1px solid ${cores.gray[300]}`
            }
          },
          /* @__PURE__ */ React.createElement(
            "svg",
            {
              className: "w-6 h-6",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24",
              style: { color: cores.gray[400] }
            },
            /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" })
          )
        ))))
      )),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "flex gap-3 p-6 border-t",
          style: { borderColor: cores.gray[200] }
        },
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowNovoEvento(false),
            className: "flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
            style: {
              backgroundColor: cores.gray[500],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.gray[600];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.gray[500];
            }
          },
          "Cancelar"
        ),
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: handleCadastrarEvento,
            className: "flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
            style: {
              backgroundColor: cores.verde[600],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.verde[700];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.verde[600];
            }
          },
          "Cadastrar Evento"
        )
      )
    )), showNovaEquipe && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center", style: { zIndex: 5e4 } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-2xl w-full max-w-2xl max-h-90vh overflow-y-auto shadow-2xl",
        style: { border: `2px solid ${cores.azul[200]}` }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-white p-6 rounded-t-2xl",
          style: {
            background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)`
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold" }, "\u{1F465} Cadastrar Nova Equipe"), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowNovaEquipe(false),
            className: "text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }))
        )),
        /* @__PURE__ */ React.createElement("p", { className: "opacity-90 mt-2" }, "Crie uma nova equipe para organizar seus atletas")
      ),
      /* @__PURE__ */ React.createElement("div", { className: "p-6 space-y-6" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 rounded-xl border",
          style: {
            backgroundColor: cores.azul[50],
            borderColor: cores.azul[200]
          }
        },
        /* @__PURE__ */ React.createElement(
          "h3",
          {
            className: "font-semibold mb-3",
            style: { color: cores.azul[800] }
          },
          "Informa\xE7\xF5es da Equipe"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Nome da Equipe *"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "text",
            value: novaEquipe.nome,
            onChange: (e) => setNovaEquipe({ ...novaEquipe, nome: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            placeholder: "Ex: Sub-15 Masculino, Veterano FC",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Categoria *"
        ), /* @__PURE__ */ React.createElement(
          "select",
          {
            value: novaEquipe.categoria,
            onChange: (e) => setNovaEquipe({ ...novaEquipe, categoria: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "Sub-11" }, "Sub-11"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-12" }, "Sub-12"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-13" }, "Sub-13"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-14" }, "Sub-14"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-15" }, "Sub-15"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-16" }, "Sub-16"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-17" }, "Sub-17"),
          /* @__PURE__ */ React.createElement("option", { value: "Amador" }, "Amador"),
          /* @__PURE__ */ React.createElement("option", { value: "Veterano" }, "Veterano"),
          /* @__PURE__ */ React.createElement("option", { value: "Master" }, "Master"),
          /* @__PURE__ */ React.createElement("option", { value: "HiperMaster" }, "HiperMaster")
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "G\xEAnero *"
        ), /* @__PURE__ */ React.createElement(
          "select",
          {
            value: novaEquipe.genero,
            onChange: (e) => setNovaEquipe({ ...novaEquipe, genero: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "Masculino" }, "Masculino"),
          /* @__PURE__ */ React.createElement("option", { value: "Feminino" }, "Feminino"),
          /* @__PURE__ */ React.createElement("option", { value: "Misto" }, "Misto")
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Modalidade *"
        ), /* @__PURE__ */ React.createElement(
          "select",
          {
            value: novaEquipe.modalidade,
            onChange: (e) => setNovaEquipe({ ...novaEquipe, modalidade: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "Futebol de Campo" }, "Futebol de Campo"),
          /* @__PURE__ */ React.createElement("option", { value: "Futsal" }, "Futsal"),
          /* @__PURE__ */ React.createElement("option", { value: "Voleibol" }, "Voleibol"),
          /* @__PURE__ */ React.createElement("option", { value: "Basquetebol" }, "Basquetebol"),
          /* @__PURE__ */ React.createElement("option", { value: "Handebol" }, "Handebol"),
          /* @__PURE__ */ React.createElement("option", { value: "T\xEAnis de Mesa" }, "T\xEAnis de Mesa"),
          /* @__PURE__ */ React.createElement("option", { value: "Nata\xE7\xE3o" }, "Nata\xE7\xE3o"),
          /* @__PURE__ */ React.createElement("option", { value: "Atletismo" }, "Atletismo")
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "T\xE9cnico Respons\xE1vel *"
        ), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "text",
            value: novaEquipe.tecnico,
            onChange: (e) => setNovaEquipe({ ...novaEquipe, tecnico: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            placeholder: "Nome do t\xE9cnico",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Status"
        ), /* @__PURE__ */ React.createElement(
          "select",
          {
            value: novaEquipe.ativa ? "ativa" : "inativa",
            onChange: (e) => setNovaEquipe({ ...novaEquipe, ativa: e.target.value === "ativa" }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "ativa" }, "Ativa"),
          /* @__PURE__ */ React.createElement("option", { value: "inativa" }, "Inativa")
        )), /* @__PURE__ */ React.createElement("div", { className: "md:col-span-2" }, /* @__PURE__ */ React.createElement(
          "label",
          {
            className: "block text-sm font-medium mb-1",
            style: { color: cores.gray[700] }
          },
          "Observa\xE7\xF5es"
        ), /* @__PURE__ */ React.createElement(
          "textarea",
          {
            value: novaEquipe.observacoes,
            onChange: (e) => setNovaEquipe({ ...novaEquipe, observacoes: e.target.value }),
            className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            rows: "3",
            placeholder: "Observa\xE7\xF5es sobre a equipe, objetivos, etc...",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          }
        )))
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 rounded-xl border",
          style: {
            backgroundColor: cores.verde[50],
            borderColor: cores.verde[200]
          }
        },
        /* @__PURE__ */ React.createElement(
          "h3",
          {
            className: "font-semibold mb-3",
            style: { color: cores.verde[800] }
          },
          "Atletas da Equipe"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "space-y-2 max-h-40 overflow-y-auto" }, usuarios.atletas.filter((atleta) => atleta.categoria === novaEquipe.categoria).map((atleta) => /* @__PURE__ */ React.createElement(
          "label",
          {
            key: atleta.id,
            className: "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-opacity-80",
            style: { backgroundColor: cores.verde[100] }
          },
          /* @__PURE__ */ React.createElement(
            "input",
            {
              type: "checkbox",
              checked: novaEquipe.atletasSelecionados.includes(atleta.cpf),
              onChange: (e) => {
                if (e.target.checked) {
                  setNovaEquipe({
                    ...novaEquipe,
                    atletasSelecionados: [...novaEquipe.atletasSelecionados, atleta.cpf]
                  });
                } else {
                  setNovaEquipe({
                    ...novaEquipe,
                    atletasSelecionados: novaEquipe.atletasSelecionados.filter((cpf) => cpf !== atleta.cpf)
                  });
                }
              },
              className: "w-4 h-4 rounded",
              style: { accentColor: cores.verde[600] }
            }
          ),
          /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "font-medium",
              style: { color: cores.verde[800] }
            },
            atleta.nome
          ), /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "text-sm",
              style: { color: cores.gray[600] }
            },
            atleta.modalidade,
            " \u2022 ",
            atleta.categoria
          ))
        )), usuarios.atletas.filter((atleta) => atleta.categoria === novaEquipe.categoria).length === 0 && /* @__PURE__ */ React.createElement(
          "p",
          {
            className: "text-sm text-center py-4",
            style: { color: cores.gray[500] }
          },
          "Nenhum atleta encontrado para a categoria ",
          novaEquipe.categoria
        )),
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-sm mt-2",
            style: { color: cores.verde[600] }
          },
          novaEquipe.atletasSelecionados.length,
          " atleta(s) selecionado(s)"
        )
      ), novaEquipe.nome && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 rounded-xl border-l-4",
          style: {
            backgroundColor: cores.gray[50],
            borderColor: cores.azul[500]
          }
        },
        /* @__PURE__ */ React.createElement(
          "h4",
          {
            className: "font-semibold mb-2",
            style: { color: cores.gray[800] }
          },
          "Preview da Equipe"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "text-sm space-y-1" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Nome:"), " ", novaEquipe.nome), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Categoria:"), " ", novaEquipe.categoria), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "G\xEAnero:"), " ", novaEquipe.genero), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Modalidade:"), " ", novaEquipe.modalidade), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "T\xE9cnico:"), " ", novaEquipe.tecnico), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Status:"), " ", novaEquipe.ativa ? "Ativa" : "Inativa"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Atletas:"), " ", novaEquipe.atletasSelecionados.length), novaEquipe.observacoes && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Observa\xE7\xF5es:"), " ", novaEquipe.observacoes))
      )),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "flex gap-3 p-6 border-t",
          style: { borderColor: cores.gray[200] }
        },
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowNovaEquipe(false),
            className: "flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
            style: {
              backgroundColor: cores.gray[500],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.gray[600];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.gray[500];
            }
          },
          "Cancelar"
        ),
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: handleCadastrarEquipe,
            className: "flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
            style: {
              backgroundColor: cores.azul[600],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.azul[700];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.azul[600];
            }
          },
          "Cadastrar Equipe"
        )
      )
    )), adminTab === "rifas" && /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-6" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-2xl font-bold",
        style: { color: cores.gray[800] }
      },
      "Gerenciar Rifas"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
        style: {
          backgroundColor: cores.roxo[600],
          color: "white"
        },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.roxo[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.roxo[600];
        }
      },
      "+ Nova Rifa"
    )), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6" }, rifasAdmin.map((rifa) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: rifa.id,
        className: "bg-white rounded-xl shadow-lg p-6 transition-all duration-200 hover:shadow-xl border border-opacity-20",
        style: { borderColor: cores.gray[200] }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-start mb-4" }, /* @__PURE__ */ React.createElement(
        "h3",
        {
          className: "text-xl font-semibold",
          style: { color: cores.gray[800] }
        },
        rifa.nome
      ), /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "px-2 py-1 rounded text-xs font-bold text-white",
          style: {
            backgroundColor: rifa.ativa ? cores.verde[500] : cores.vermelho[500]
          }
        },
        rifa.ativa ? "Ativa" : "Encerrada"
      )),
      /* @__PURE__ */ React.createElement("div", { className: "space-y-3 mb-4" }, /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, rifa.descricao), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-4 text-sm" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Pr\xEAmio:"), " ", rifa.premio), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Valor:"), " R$ ", rifa.valor.toFixed(2)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Total N\xFAmeros:"), " ", rifa.totalNumeros), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Vendidos:"), " ", rifa.numerosVendidos.length), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Data Sorteio:"), " ", new Date(rifa.dataSorteio).toLocaleDateString("pt-BR")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Organizador:"), " ", rifa.organizador))),
      /* @__PURE__ */ React.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "flex justify-between text-sm mb-1",
          style: { color: cores.gray[600] }
        },
        /* @__PURE__ */ React.createElement("span", null, "Progresso de vendas"),
        /* @__PURE__ */ React.createElement("span", null, Math.round(rifa.numerosVendidos.length / rifa.totalNumeros * 100), "%")
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "w-full rounded-full h-2",
          style: { backgroundColor: cores.gray[200] }
        },
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "h-2 rounded-full transition-all duration-500",
            style: {
              backgroundColor: cores.verde[600],
              width: `${rifa.numerosVendidos.length / rifa.totalNumeros * 100}%`
            }
          }
        )
      )),
      /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
          style: { backgroundColor: cores.azul[600] },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.azul[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.azul[600];
          }
        },
        "Ver N\xFAmeros"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
          style: { backgroundColor: cores.verde[600] },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.verde[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.verde[600];
          }
        },
        "Relat\xF3rio"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
          style: { backgroundColor: cores.laranja[600] },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.laranja[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.laranja[600];
          }
        },
        "Sortear"
      ))
    ))))), adminTab === "chat" && /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-2xl font-bold mb-6",
        style: { color: cores.gray[800] }
      },
      "Central de Mensagens"
    ), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, /* @__PURE__ */ React.createElement("div", { className: "lg:col-span-1 bg-white rounded-xl shadow-lg" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-4 border-b rounded-t-xl",
        style: {
          backgroundColor: cores.gray[50],
          borderColor: cores.gray[200]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h3",
        {
          className: "font-semibold",
          style: { color: cores.gray[800] }
        },
        "Conversas"
      )
    ), /* @__PURE__ */ React.createElement("div", { className: "max-h-96 overflow-y-auto" }, mensagensChat.map((msg) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: msg.id,
        className: "p-4 border-b cursor-pointer transition-all duration-200",
        style: { borderColor: cores.gray[200] },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.gray[50];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = "transparent";
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-start mb-2" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "font-medium",
          style: { color: cores.gray[800] }
        },
        msg.usuario
      ), /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "px-2 py-1 rounded text-xs font-medium",
          style: {
            backgroundColor: msg.respondida ? cores.verde[100] : cores.laranja[100],
            color: msg.respondida ? cores.verde[800] : cores.laranja[800]
          }
        },
        msg.respondida ? "Respondida" : "Pendente"
      )),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-sm mb-2",
          style: { color: cores.gray[600] }
        },
        msg.mensagem.length > 50 ? msg.mensagem.substring(0, 50) + "..." : msg.mensagem
      ),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-xs",
          style: { color: cores.gray[400] }
        },
        msg.timestamp
      )
    )))), /* @__PURE__ */ React.createElement("div", { className: "lg:col-span-2 bg-white rounded-xl shadow-lg" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-4 border-b rounded-t-xl",
        style: {
          backgroundColor: cores.gray[50],
          borderColor: cores.gray[200]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h3",
        {
          className: "font-semibold",
          style: { color: cores.gray[800] }
        },
        "Mensagens Recentes"
      )
    ), /* @__PURE__ */ React.createElement("div", { className: "p-4 max-h-96 overflow-y-auto" }, mensagensChat.map((msg) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: msg.id,
        className: "mb-4 p-3 rounded-lg",
        style: { backgroundColor: cores.gray[50] }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-start mb-2" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "font-medium",
          style: { color: cores.azul[600] }
        },
        msg.usuario
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-xs",
          style: { color: cores.gray[500] }
        },
        msg.timestamp
      )),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "mb-2",
          style: { color: cores.gray[800] }
        },
        msg.mensagem
      ),
      msg.respondida && msg.resposta && /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-2 rounded mt-2 border-l-4",
          style: {
            backgroundColor: cores.azul[50],
            borderColor: cores.azul[500]
          }
        },
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-sm",
            style: { color: cores.azul[800] }
          },
          /* @__PURE__ */ React.createElement("strong", null, "Resposta do Admin:"),
          " ",
          msg.resposta
        )
      ),
      !msg.respondida && /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "px-3 py-1 rounded text-sm mt-2 transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
          style: { backgroundColor: cores.azul[600] },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.azul[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.azul[600];
          }
        },
        "Responder"
      )
    ))), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-4 border-t",
        style: { borderColor: cores.gray[200] }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "text",
          placeholder: "Digite uma mensagem para todos os atletas...",
          value: novaMensagem,
          onChange: (e) => setNovaMensagem(e.target.value),
          className: "flex-1 p-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
          style: { borderColor: cores.gray[300] },
          onFocus: (e) => {
            e.target.style.borderColor = cores.azul[500];
            e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
          },
          onBlur: (e) => {
            e.target.style.borderColor = cores.gray[300];
            e.target.style.boxShadow = "none";
          }
        }
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
          style: { backgroundColor: cores.azul[600] },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = cores.azul[700];
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = cores.azul[600];
          }
        },
        "Enviar"
      ))
    ))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-6" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.azul[500] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-3xl font-bold",
          style: { color: cores.azul[600] }
        },
        mensagensChat.length
      ),
      /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Total de Mensagens")
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.laranja[500] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-3xl font-bold",
          style: { color: cores.laranja[600] }
        },
        mensagensChat.filter((m) => !m.respondida).length
      ),
      /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Pendentes")
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.verde[500] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-3xl font-bold",
          style: { color: cores.verde[600] }
        },
        mensagensChat.filter((m) => m.respondida).length
      ),
      /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Respondidas")
    )))), adminTab === "relatorios" && /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "max-w-6xl mx-auto" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "text-2xl font-bold mb-6",
        style: { color: cores.gray[800] }
      },
      "Relat\xF3rios"
    ), /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-xl shadow-lg" }, /* @__PURE__ */ React.createElement("div", { className: "border-b", style: { borderColor: cores.gray[200] } }, /* @__PURE__ */ React.createElement("div", { className: "flex" }, [
      { id: "carteirinhas", label: "Impress\xE3o de Carteirinhas", icon: "\u{1F194}" },
      { id: "equipes", label: "Lista de Equipes", icon: "\u{1F465}" },
      { id: "fichas", label: "Fichas de Atletas", icon: "\u{1F4C4}" }
    ].map((tab) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: tab.id,
        onClick: () => setRelatorioTab(tab.id),
        className: `px-6 py-3 font-medium transition-all duration-200 ${relatorioTab === tab.id ? "border-b-2 text-white" : "hover:opacity-80"}`,
        style: {
          borderBottomColor: relatorioTab === tab.id ? cores.verde[500] : "transparent",
          backgroundColor: relatorioTab === tab.id ? cores.verde[500] : cores.gray[50],
          color: relatorioTab === tab.id ? "white" : cores.gray[600]
        },
        onMouseEnter: (e) => {
          if (relatorioTab !== tab.id) {
            e.target.style.backgroundColor = cores.gray[100];
          }
        },
        onMouseLeave: (e) => {
          if (relatorioTab !== tab.id) {
            e.target.style.backgroundColor = cores.gray[50];
          }
        }
      },
      /* @__PURE__ */ React.createElement("span", { className: "mr-2" }, tab.icon),
      tab.label
    )))), /* @__PURE__ */ React.createElement("div", { className: "p-6" }, relatorioTab === "equipes" && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-6" }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold",
        style: { color: cores.gray[800] }
      },
      "\u{1F465} Lista de Equipes e Atletas"
    ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
      "select",
      {
        className: "px-4 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.azul[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "" }, "Todas as equipes"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-11" }, "Sub-11"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-12" }, "Sub-12"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-13" }, "Sub-13"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-14" }, "Sub-14"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-15" }, "Sub-15"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-16" }, "Sub-16"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-17" }, "Sub-17"),
      /* @__PURE__ */ React.createElement("option", { value: "Amador" }, "Amador"),
      /* @__PURE__ */ React.createElement("option", { value: "Veterano" }, "Veterano"),
      /* @__PURE__ */ React.createElement("option", { value: "Master" }, "Master"),
      /* @__PURE__ */ React.createElement("option", { value: "HiperMaster" }, "HiperMaster")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setShowModalEquipes(true),
        className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2",
        style: { backgroundColor: cores.azul[600] },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.azul[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.azul[600];
        }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z" }), /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.543 7-1.275 4.057-5.065 7-9.543 7-4.477 0-8.268-2.943-9.542-7z" })),
      "Visualizar e Imprimir"
    ))), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-4 rounded-xl border-l-4 mb-6",
        style: {
          backgroundColor: cores.azul[50],
          borderColor: cores.azul[500]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h4",
        {
          className: "font-semibold mb-2",
          style: { color: cores.azul[800] }
        },
        "\u{1F4CB} Como usar o sistema de relat\xF3rios de equipes"
      ),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-sm space-y-1",
          style: { color: cores.gray[700] }
        },
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Filtrar por categoria:"), " Use o dropdown para visualizar apenas equipes de uma categoria espec\xEDfica"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Visualizar e selecionar:"), ' Clique no bot\xE3o "Visualizar e Imprimir" para abrir o modal de sele\xE7\xE3o'),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Impress\xE3o individual ou em lote:"), " Selecione os relat\xF3rios desejados e imprima"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Relat\xF3rio completo:"), " Todas as listas incluem dados completos dos atletas de cada equipe")
      )
    ), equipes.filter((equipe) => equipe.ativa).length > 0 && /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "mt-8 p-6 rounded-xl border-l-4",
        style: {
          backgroundColor: cores.verde[50],
          borderColor: cores.verde[500]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h4",
        {
          className: "text-lg font-semibold mb-4",
          style: { color: cores.verde[800] }
        },
        "\u{1F4CA} Resumo Geral das Equipes"
      ),
      /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4 text-sm" }, /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-2xl font-bold",
          style: { color: cores.verde[600] }
        },
        equipes.filter((equipe) => equipe.ativa).length
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Equipes Ativas")), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-2xl font-bold",
          style: { color: cores.azul[600] }
        },
        equipes.filter((equipe) => equipe.ativa).reduce((total, equipe) => total + equipe.atletas.length, 0)
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Total de Atletas")), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-2xl font-bold",
          style: { color: cores.roxo[600] }
        },
        [...new Set(equipes.filter((equipe) => equipe.ativa).map((eq) => eq.categoria))].length
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Categorias")), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-2xl font-bold",
          style: { color: cores.laranja[600] }
        },
        [...new Set(equipes.filter((equipe) => equipe.ativa).map((eq) => eq.modalidade))].length
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Modalidades")))
    )), relatorioTab === "carteirinhas" && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-6" }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold",
        style: { color: cores.gray[800] }
      },
      "\u{1F194} Impress\xE3o de Carteirinhas"
    ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
      "select",
      {
        value: filtroCategoria,
        onChange: (e) => setFiltroCategoria(e.target.value),
        className: "px-4 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.verde[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "" }, "Todos os atletas"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-11" }, "Sub-11"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-12" }, "Sub-12"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-13" }, "Sub-13"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-14" }, "Sub-14"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-15" }, "Sub-15"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-16" }, "Sub-16"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-17" }, "Sub-17"),
      /* @__PURE__ */ React.createElement("option", { value: "Amador" }, "Amador"),
      /* @__PURE__ */ React.createElement("option", { value: "Veterano" }, "Veterano"),
      /* @__PURE__ */ React.createElement("option", { value: "Master" }, "Master"),
      /* @__PURE__ */ React.createElement("option", { value: "HiperMaster" }, "HiperMaster")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setShowModalCarteirinhas(true),
        className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2",
        style: { backgroundColor: cores.verde[600] },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.verde[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.verde[600];
        }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z" }), /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.543 7-1.275 4.057-5.065 7-9.543 7-4.477 0-8.268-2.943-9.542-7z" })),
      "Visualizar e Imprimir"
    ))), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-4 rounded-xl border-l-4 mb-6",
        style: {
          backgroundColor: cores.verde[50],
          borderColor: cores.verde[500]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h4",
        {
          className: "font-semibold mb-2",
          style: { color: cores.verde[800] }
        },
        "\u{1F4CB} Como usar o sistema de carteirinhas"
      ),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-sm space-y-1",
          style: { color: cores.gray[700] }
        },
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Filtrar por categoria:"), " Use o dropdown para visualizar apenas atletas de uma categoria espec\xEDfica"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Visualizar e selecionar:"), ' Clique no bot\xE3o "Visualizar e Imprimir" para abrir o modal de sele\xE7\xE3o'),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Impress\xE3o individual ou em lote:"), " Selecione as carteirinhas desejadas e imprima"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Layout oficial:"), " Todas as carteirinhas usam o modelo oficial do Esporte Clube Jurema")
      )
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-4 rounded-xl border",
        style: {
          backgroundColor: cores.azul[50],
          borderColor: cores.azul[200]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h5",
        {
          className: "font-semibold mb-3 flex items-center gap-2",
          style: { color: cores.azul[800] }
        },
        /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" })),
        "Instru\xE7\xF5es para Impress\xE3o"
      ),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "space-y-2 text-sm",
          style: { color: cores.gray[700] }
        },
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Layout:"), " 2 colunas x 5 linhas = ", /* @__PURE__ */ React.createElement("strong", null, "10 carteirinhas por p\xE1gina A4")),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Espa\xE7amento:"), " 2mm entre carteirinhas + margem de corte"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Papel recomendado:"), " Papel fotogr\xE1fico ou cart\xE3o 300g/m\xB2"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Configura\xE7\xE3o:"), " Impress\xE3o em cores, qualidade alta, A4"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Corte:"), " Margem de seguran\xE7a de 2mm j\xE1 inclu\xEDda"),
        /* @__PURE__ */ React.createElement("div", null, "\u2022 ", /* @__PURE__ */ React.createElement("strong", null, "Verifica\xE7\xE3o:"), " Todas as carteirinhas precisam de assinatura e carimbo oficial")
      )
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "mt-6 p-4 rounded-xl border-l-4",
        style: {
          backgroundColor: cores.verde[50],
          borderColor: cores.verde[500]
        }
      },
      /* @__PURE__ */ React.createElement(
        "h5",
        {
          className: "font-semibold mb-2",
          style: { color: cores.verde[800] }
        },
        "\u{1F4CA} Resumo da Impress\xE3o"
      ),
      /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4 text-sm" }, /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-xl font-bold",
          style: { color: cores.verde[600] }
        },
        usuarios.atletas.length
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Total de Carteirinhas")), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-xl font-bold",
          style: { color: cores.azul[600] }
        },
        [...new Set(usuarios.atletas.map((a) => a.categoria))].length
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Categorias")), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-xl font-bold",
          style: { color: cores.roxo[600] }
        },
        usuarios.atletas.filter((a) => calcularIdade(a.dataNascimento) < 18).length
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Menores de Idade")), /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-xl font-bold",
          style: { color: cores.laranja[600] }
        },
        usuarios.atletas.filter((a) => a.fotoPreview).length
      ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[600] } }, "Com Foto")))
    )), relatorioTab === "fichas" && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center mb-6" }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold",
        style: { color: cores.gray[800] }
      },
      "Fichas dos Atletas"
    ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
      "select",
      {
        className: "px-4 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.azul[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "" }, "Todas as categorias"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-11" }, "Sub-11"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-12" }, "Sub-12"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-13" }, "Sub-13"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-14" }, "Sub-14"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-15" }, "Sub-15"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-16" }, "Sub-16"),
      /* @__PURE__ */ React.createElement("option", { value: "Sub-17" }, "Sub-17"),
      /* @__PURE__ */ React.createElement("option", { value: "Amador" }, "Amador"),
      /* @__PURE__ */ React.createElement("option", { value: "Veterano" }, "Veterano"),
      /* @__PURE__ */ React.createElement("option", { value: "Master" }, "Master"),
      /* @__PURE__ */ React.createElement("option", { value: "HiperMaster" }, "HiperMaster")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => imprimirFichas(),
        className: "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2",
        style: { backgroundColor: cores.azul[600] },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.azul[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.azul[600];
        }
      },
      /* @__PURE__ */ React.createElement("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" })),
      "Imprimir Todas (",
      usuarios.atletas.length,
      ")"
    ))), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6" }, usuarios.atletas.map((atleta) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: atleta.id,
        className: "bg-white rounded-xl shadow-lg overflow-hidden border transition-all duration-200 hover:shadow-xl",
        style: { borderColor: cores.gray[200] }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 text-white",
          style: {
            background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)`
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: "assets/QhAL9K6oDIcvbeFFc9ksg.png",
            alt: "Clube Jurema",
            className: "w-12 h-12 object-contain bg-white rounded p-1"
          }
        )), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("h4", { className: "text-lg font-bold" }, "Esporte Clube Jurema"), /* @__PURE__ */ React.createElement("p", { className: "text-sm opacity-90" }, "Ficha do Atleta")), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => imprimirFichas([atleta.id]),
            className: "p-2 rounded-lg transition-all duration-200 hover:bg-white hover:bg-opacity-20",
            title: "Imprimir ficha individual"
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" }))
        ))
      ),
      /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-6 mb-6" }, /* @__PURE__ */ React.createElement("div", { className: "flex-shrink-0" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "w-24 h-32 rounded-lg border-2 overflow-hidden flex items-center justify-center",
          style: {
            borderColor: cores.gray[300],
            backgroundColor: cores.gray[50]
          }
        },
        atleta.fotoPreview ? /* @__PURE__ */ React.createElement(
          "img",
          {
            src: atleta.fotoPreview,
            alt: atleta.nome,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ React.createElement("div", { className: "text-center" }, /* @__PURE__ */ React.createElement(
          "svg",
          {
            className: "w-8 h-8 mx-auto mb-1",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            style: { color: cores.gray[400] }
          },
          /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" })
        ), /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-xs",
            style: { color: cores.gray[500] }
          },
          "Foto 3x4"
        ))
      )), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement(
        "h4",
        {
          className: "text-xl font-bold mb-3",
          style: { color: cores.gray[800] }
        },
        atleta.nome
      ), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 gap-2 text-sm" }, /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "font-medium w-20",
          style: { color: cores.gray[600] }
        },
        "CPF:"
      ), /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "font-mono",
          style: { color: cores.gray[800] }
        },
        atleta.cpf
      )), /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "font-medium w-20",
          style: { color: cores.gray[600] }
        },
        "RG:"
      ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, atleta.rg || "N\xE3o informado")), /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "font-medium w-20",
          style: { color: cores.gray[600] }
        },
        "Nascimento:"
      ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, new Date(atleta.dataNascimento).toLocaleDateString("pt-BR"))), /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "font-medium w-20",
          style: { color: cores.gray[600] }
        },
        "Idade:"
      ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, calcularIdade(atleta.dataNascimento), " anos"))))), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-3 rounded-lg mb-4",
          style: { backgroundColor: cores.azul[50] }
        },
        /* @__PURE__ */ React.createElement(
          "h5",
          {
            className: "font-semibold mb-2 text-sm",
            style: { color: cores.azul[800] }
          },
          "Informa\xE7\xF5es Esportivas"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-2 text-xs" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium",
            style: { color: cores.gray[600] }
          },
          "Categoria:"
        ), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "px-2 py-1 rounded text-xs font-medium",
            style: {
              backgroundColor: cores.azul[200],
              color: cores.azul[800]
            }
          },
          atleta.categoria
        ))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium",
            style: { color: cores.gray[600] }
          },
          "Modalidade:"
        ), /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[800] } }, atleta.modalidade)))
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-3 rounded-lg mb-4",
          style: { backgroundColor: cores.verde[50] }
        },
        /* @__PURE__ */ React.createElement(
          "h5",
          {
            className: "font-semibold mb-2 text-sm",
            style: { color: cores.verde[800] }
          },
          "Contato"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "space-y-1 text-xs" }, /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium w-16",
            style: { color: cores.gray[600] }
          },
          "Telefone:"
        ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, atleta.telefone || "N\xE3o informado")), /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium w-16",
            style: { color: cores.gray[600] }
          },
          "Email:"
        ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, atleta.email || "N\xE3o informado")))
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-3 rounded-lg mb-4",
          style: { backgroundColor: cores.roxo[50] }
        },
        /* @__PURE__ */ React.createElement(
          "h5",
          {
            className: "font-semibold mb-2 text-sm",
            style: { color: cores.roxo[800] }
          },
          "Endere\xE7o"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "text-xs space-y-1" }, /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[800] } }, atleta.logradouro ? /* @__PURE__ */ React.createElement(React.Fragment, null, atleta.logradouro, ", ", atleta.numero || "S/N", atleta.complemento && ` - ${atleta.complemento}`) : "Endere\xE7o n\xE3o informado"), atleta.bairro && /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[800] } }, atleta.bairro, " - ", atleta.cidade, "/", atleta.uf), atleta.cep && /* @__PURE__ */ React.createElement("div", { style: { color: cores.gray[800] } }, "CEP: ", atleta.cep))
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-3 rounded-lg mb-4",
          style: { backgroundColor: cores.laranja[50] }
        },
        /* @__PURE__ */ React.createElement(
          "h5",
          {
            className: "font-semibold mb-2 text-sm",
            style: { color: cores.laranja[800] }
          },
          "Informa\xE7\xF5es Familiares"
        ),
        /* @__PURE__ */ React.createElement("div", { className: "text-xs space-y-1" }, /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium w-12",
            style: { color: cores.gray[600] }
          },
          "Pai:"
        ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, atleta.nomePai || "N\xE3o informado")), /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium w-12",
            style: { color: cores.gray[600] }
          },
          "M\xE3e:"
        ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, atleta.nomeMae || "N\xE3o informado")), atleta.responsavel && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium w-12",
            style: { color: cores.gray[600] }
          },
          "Resp.:"
        ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, atleta.responsavel)), /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium w-12",
            style: { color: cores.gray[600] }
          },
          "CPF:"
        ), /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-mono",
            style: { color: cores.gray[800] }
          },
          atleta.cpfResponsavel || "N\xE3o informado"
        )), /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
          "span",
          {
            className: "font-medium w-12",
            style: { color: cores.gray[600] }
          },
          "Tel.:"
        ), /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[800] } }, atleta.telefoneResponsavel || "N\xE3o informado"))))
      ), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "border-t pt-3 text-center",
          style: { borderColor: cores.gray[200] }
        },
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-xs",
            style: { color: cores.gray[500] }
          },
          "Ficha gerada em ",
          (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR"),
          " \xE0s ",
          (/* @__PURE__ */ new Date()).toLocaleTimeString("pt-BR")
        ),
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-xs mt-1",
            style: { color: cores.gray[400] }
          },
          "Documento v\xE1lido apenas com assinatura da administra\xE7\xE3o"
        )
      ))
    ))), usuarios.atletas.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "text-center py-12" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4",
        style: { backgroundColor: cores.gray[100] }
      },
      "\u{1F4C4}"
    ), /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold mb-2",
        style: { color: cores.gray[700] }
      },
      "Nenhum atleta cadastrado"
    ), /* @__PURE__ */ React.createElement("p", { style: { color: cores.gray[600] } }, "Cadastre atletas para visualizar suas fichas"))))))), showAdminProfile && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" }, /* @__PURE__ */ React.createElement("div", { className: "bg-white rounded-2xl w-full max-w-md max-h-90vh overflow-y-auto shadow-2xl" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "text-white p-6 rounded-t-2xl",
        style: {
          background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)`
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold" }, "Perfil do Administrador"), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: toggleAdminProfile,
          className: "text-white hover:text-gray-200 transition-colors duration-200"
        },
        /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }))
      ))
    ), /* @__PURE__ */ React.createElement("div", { className: "border-b", style: { borderColor: cores.gray[200] } }, /* @__PURE__ */ React.createElement("div", { className: "flex" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setAdminProfileTab("perfil"),
        className: `px-6 py-3 font-medium transition-all duration-200 ${adminProfileTab === "perfil" ? "border-b-2 text-white" : "hover:opacity-80"}`,
        style: {
          borderBottomColor: adminProfileTab === "perfil" ? cores.azul[500] : "transparent",
          backgroundColor: adminProfileTab === "perfil" ? cores.azul[500] : "transparent",
          color: adminProfileTab === "perfil" ? "white" : cores.gray[600]
        }
      },
      "Meu Perfil"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setAdminProfileTab("cadastrarAdmin"),
        className: `px-6 py-3 font-medium transition-all duration-200 ${adminProfileTab === "cadastrarAdmin" ? "border-b-2 text-white" : "hover:opacity-80"}`,
        style: {
          borderBottomColor: adminProfileTab === "cadastrarAdmin" ? cores.azul[500] : "transparent",
          backgroundColor: adminProfileTab === "cadastrarAdmin" ? cores.azul[500] : "transparent",
          color: adminProfileTab === "cadastrarAdmin" ? "white" : cores.gray[600]
        }
      },
      "Cadastrar Admin"
    ))), /* @__PURE__ */ React.createElement("div", { className: "p-6" }, adminProfileTab === "perfil" && /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold",
        style: { color: cores.gray[800] }
      },
      "Informa\xE7\xF5es Pessoais"
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "p-4 rounded-lg",
        style: { backgroundColor: cores.gray[50] }
      },
      /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Nome:"), " ", perfilAdmin.nome), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "CPF:"), " ", perfilAdmin.cpf), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Email:"), " ", perfilAdmin.email || "N\xE3o informado"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Telefone:"), " ", perfilAdmin.telefone || "N\xE3o informado"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "Tipo:"), /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "ml-2 px-2 py-1 rounded text-sm font-medium",
          style: {
            backgroundColor: cores.azul[100],
            color: cores.azul[800]
          }
        },
        "Administrador"
      )))
    )), adminProfileTab === "cadastrarAdmin" && /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ React.createElement(
      "h3",
      {
        className: "text-xl font-semibold",
        style: { color: cores.gray[800] }
      },
      "Cadastrar Novo Administrador"
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "rounded-lg p-3 border",
        style: {
          backgroundColor: cores.laranja[50],
          borderColor: cores.laranja[200]
        }
      },
      /* @__PURE__ */ React.createElement(
        "p",
        {
          className: "text-sm",
          style: { color: cores.laranja[700] }
        },
        "Novos administradores ter\xE3o acesso total ao sistema."
      )
    ), /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        placeholder: "Nome completo",
        value: novoAdmin.nome,
        onChange: (e) => setNovoAdmin({ ...novoAdmin, nome: e.target.value }),
        className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.azul[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "text",
        placeholder: "CPF",
        value: novoAdmin.cpf,
        onChange: (e) => setNovoAdmin({ ...novoAdmin, cpf: formatCPF(e.target.value) }),
        className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.azul[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "email",
        placeholder: "Email",
        value: novoAdmin.email,
        onChange: (e) => setNovoAdmin({ ...novoAdmin, email: e.target.value }),
        className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.azul[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "password",
        placeholder: "Senha",
        value: novoAdmin.senha,
        onChange: (e) => setNovoAdmin({ ...novoAdmin, senha: e.target.value }),
        className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.azul[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "password",
        placeholder: "Confirmar Senha",
        value: novoAdmin.confirmarSenha,
        onChange: (e) => setNovoAdmin({ ...novoAdmin, confirmarSenha: e.target.value }),
        className: "w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
        style: { borderColor: cores.gray[300] },
        onFocus: (e) => {
          e.target.style.borderColor = cores.azul[500];
          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
        },
        onBlur: (e) => {
          e.target.style.borderColor = cores.gray[300];
          e.target.style.boxShadow = "none";
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: handleCadastroNovoAdmin,
        className: "w-full py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white",
        style: { backgroundColor: cores.verde[600] },
        onMouseEnter: (e) => {
          e.target.style.backgroundColor = cores.verde[700];
        },
        onMouseLeave: (e) => {
          e.target.style.backgroundColor = cores.verde[600];
        }
      },
      "Cadastrar Administrador"
    )))))), showModalCarteirinhas && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center", style: { zIndex: 5e4 } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-2xl w-full max-w-6xl max-h-90vh overflow-y-auto shadow-2xl",
        style: { border: `2px solid ${cores.verde[200]}` }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-white p-6 rounded-t-2xl",
          style: {
            background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)`
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold" }, "\u{1F194} Visualiza\xE7\xE3o e Impress\xE3o de Carteirinhas"), /* @__PURE__ */ React.createElement("p", { className: "opacity-90 mt-1" }, "Selecione as carteirinhas que deseja imprimir")), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowModalCarteirinhas(false),
            className: "text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }))
        ))
      ),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 border-b",
          style: {
            backgroundColor: cores.gray[50],
            borderColor: cores.gray[200]
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-4 items-center" }, /* @__PURE__ */ React.createElement(
          "select",
          {
            value: filtroCategoria,
            onChange: (e) => setFiltroCategoria(e.target.value),
            className: "px-3 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.verde[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "" }, "Todas as categorias"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-11" }, "Sub-11"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-12" }, "Sub-12"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-13" }, "Sub-13"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-14" }, "Sub-14"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-15" }, "Sub-15"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-16" }, "Sub-16"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-17" }, "Sub-17"),
          /* @__PURE__ */ React.createElement("option", { value: "Amador" }, "Amador"),
          /* @__PURE__ */ React.createElement("option", { value: "Veterano" }, "Veterano"),
          /* @__PURE__ */ React.createElement("option", { value: "Master" }, "Master"),
          /* @__PURE__ */ React.createElement("option", { value: "HiperMaster" }, "HiperMaster")
        ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => {
              console.log('\u{1F518} Clique em "Selecionar Todas"');
              console.log("\u{1F3AF} Filtro categoria atual:", filtroCategoria);
              const atletasFiltrados = usuarios.atletas.filter(
                (atleta) => !filtroCategoria || atleta.categoria === filtroCategoria
              );
              console.log("\u{1F465} Atletas filtrados:", atletasFiltrados.map((a) => `${a.nome} (ID: ${a.id})`));
              const idsParaSelecionar = atletasFiltrados.map((a) => a.id);
              setCarteirinhasSelecionadas(idsParaSelecionar);
              console.log("\u2705 IDs selecionados:", idsParaSelecionar);
            },
            className: "px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
            style: { backgroundColor: cores.azul[600] },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.azul[700];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.azul[600];
            }
          },
          "Selecionar Todas"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setCarteirinhasSelecionadas([]),
            className: "px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md",
            style: {
              backgroundColor: cores.gray[600],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.gray[700];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.gray[600];
            }
          },
          "Limpar Sele\xE7\xE3o"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => {
              console.log("\u{1F9EA} Teste espec\xEDfico: Ana Costa");
              const anaCosta = usuarios.atletas.find((a) => a.nome === "Ana Costa");
              if (anaCosta) {
                console.log("\u{1F464} Ana Costa encontrada:", anaCosta);
                setCarteirinhasSelecionadas([anaCosta.id]);
                console.log("\u2705 Ana Costa selecionada para teste");
              } else {
                console.error("\u274C Ana Costa n\xE3o encontrada");
                alert("\u274C Ana Costa n\xE3o encontrada na base de dados");
              }
            },
            className: "px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
            style: { backgroundColor: cores.roxo[600] },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.roxo[700];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.roxo[600];
            }
          },
          "\u{1F9EA} Teste Ana Costa"
        ))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-sm font-medium",
            style: { color: cores.verde[700] }
          },
          carteirinhasSelecionadas.length,
          " selecionada(s)"
        ), carteirinhasSelecionadas.length > 0 && /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-xs p-2 rounded border",
            style: {
              backgroundColor: cores.azul[50],
              borderColor: cores.azul[200],
              color: cores.azul[800]
            }
          },
          /* @__PURE__ */ React.createElement("strong", null, "Debug:"),
          " IDs selecionados: [",
          carteirinhasSelecionadas.join(", "),
          "]",
          /* @__PURE__ */ React.createElement("br", null),
          /* @__PURE__ */ React.createElement("strong", null, "Nomes:"),
          " ",
          usuarios.atletas.filter((a) => carteirinhasSelecionadas.includes(a.id)).map((a) => a.nome).join(", ")
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: imprimirCarteirinhas,
            disabled: carteirinhasSelecionadas.length === 0,
            className: `px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2 ${carteirinhasSelecionadas.length === 0 ? "opacity-50 cursor-not-allowed" : ""}`,
            style: { backgroundColor: cores.verde[600] },
            onMouseEnter: (e) => {
              if (carteirinhasSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.verde[700];
              }
            },
            onMouseLeave: (e) => {
              if (carteirinhasSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.verde[600];
              }
            }
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" })),
          "Imprimir Selecionadas (",
          carteirinhasSelecionadas.length,
          ")"
        )))
      ),
      /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" }, usuarios.atletas.filter((atleta) => !filtroCategoria || atleta.categoria === filtroCategoria).map((atleta) => /* @__PURE__ */ React.createElement(
        "div",
        {
          key: atleta.id,
          className: `relative border-2 rounded-lg p-2 transition-all duration-200 cursor-pointer ${carteirinhasSelecionadas.includes(atleta.id) ? "shadow-lg transform scale-105" : "hover:shadow-md"}`,
          style: {
            borderColor: carteirinhasSelecionadas.includes(atleta.id) ? cores.verde[500] : cores.gray[200],
            backgroundColor: carteirinhasSelecionadas.includes(atleta.id) ? cores.verde[50] : "white"
          },
          onClick: () => {
            console.log(`\u{1F5B1}\uFE0F Clique na carteirinha: ${atleta.nome} (ID: ${atleta.id})`);
            console.log("\u{1F4CB} Selecionadas antes:", carteirinhasSelecionadas);
            if (carteirinhasSelecionadas.includes(atleta.id)) {
              const novaSelecao = carteirinhasSelecionadas.filter((id) => id !== atleta.id);
              setCarteirinhasSelecionadas(novaSelecao);
              console.log("\u2796 Removido da sele\xE7\xE3o. Nova sele\xE7\xE3o:", novaSelecao);
            } else {
              const novaSelecao = [...carteirinhasSelecionadas, atleta.id];
              setCarteirinhasSelecionadas(novaSelecao);
              console.log("\u2795 Adicionado \xE0 sele\xE7\xE3o. Nova sele\xE7\xE3o:", novaSelecao);
            }
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "absolute top-1 left-1 z-10" }, /* @__PURE__ */ React.createElement(
          "div",
          {
            className: `w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200 ${carteirinhasSelecionadas.includes(atleta.id) ? "" : "bg-white"}`,
            style: {
              borderColor: carteirinhasSelecionadas.includes(atleta.id) ? cores.verde[500] : cores.gray[300],
              backgroundColor: carteirinhasSelecionadas.includes(atleta.id) ? cores.verde[500] : "white"
            }
          },
          carteirinhasSelecionadas.includes(atleta.id) && /* @__PURE__ */ React.createElement("svg", { className: "w-4 h-4 text-white", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 13l4 4L19 7" }))
        )),
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "relative mx-auto",
            style: {
              width: "200px",
              height: "120px",
              transform: "scale(0.8)",
              transformOrigin: "center"
            }
          },
          /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "w-full h-full relative border-2 rounded-lg overflow-hidden",
              style: {
                borderColor: cores.verde[500],
                background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)"
              }
            },
            planoFundoCarteirinha && /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  backgroundImage: `url(${planoFundoCarteirinha})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: 0.3,
                  zIndex: 1
                }
              }
            ),
            /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "relative z-10 h-full flex flex-col",
                style: {
                  background: planoFundoCarteirinha ? "rgba(255,255,255,0.95)" : "transparent"
                }
              },
              /* @__PURE__ */ React.createElement(
                "div",
                {
                  className: "text-white px-2 py-1 text-center",
                  style: {
                    background: `linear-gradient(135deg, ${cores.verde[500]} 0%, ${cores.verde[600]} 100%)`,
                    fontSize: "7px",
                    fontWeight: "bold"
                  }
                },
                /* @__PURE__ */ React.createElement("div", { style: { fontSize: "8px", marginBottom: "1px" } }, "ESPORTE CLUBE JUREMA"),
                /* @__PURE__ */ React.createElement("div", { style: { fontSize: "5px", opacity: 0.9 } }, "CARTEIRA DE ATLETA")
              ),
              /* @__PURE__ */ React.createElement("div", { className: "flex-1 flex p-2 gap-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex-1 space-y-1" }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: "6px", color: cores.verde[700], fontWeight: "bold" } }, atleta.nome.toUpperCase()), /* @__PURE__ */ React.createElement("div", { style: { fontSize: "4px", color: cores.gray[600] } }, /* @__PURE__ */ React.createElement("div", null, "Nasc.: ", new Date(atleta.dataNascimento).toLocaleDateString("pt-BR")), /* @__PURE__ */ React.createElement("div", null, "RG: ", atleta.rg || "N\xE3o inf."), /* @__PURE__ */ React.createElement("div", null, "CPF: ", atleta.cpf)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
                "span",
                {
                  className: "inline-block px-1 py-0.5 rounded text-white",
                  style: {
                    backgroundColor: cores.azul[500],
                    fontSize: "4px",
                    fontWeight: "bold"
                  }
                },
                atleta.categoria
              ))), /* @__PURE__ */ React.createElement(
                "div",
                {
                  className: "w-12 h-14 border rounded flex items-center justify-center bg-white overflow-hidden",
                  style: { borderColor: cores.verde[300] }
                },
                atleta.fotoPreview ? /* @__PURE__ */ React.createElement(
                  "img",
                  {
                    src: atleta.fotoPreview,
                    alt: atleta.nome,
                    className: "w-full h-full object-cover"
                  }
                ) : /* @__PURE__ */ React.createElement("div", { className: "text-center", style: { fontSize: "4px", color: cores.gray[400] } }, /* @__PURE__ */ React.createElement("div", null, "Foto"), /* @__PURE__ */ React.createElement("div", null, "3x4"))
              )),
              /* @__PURE__ */ React.createElement(
                "div",
                {
                  className: "px-2 py-1 border-t text-center flex justify-between",
                  style: {
                    backgroundColor: cores.gray[50],
                    borderColor: cores.gray[200],
                    fontSize: "4px"
                  }
                },
                /* @__PURE__ */ React.createElement("span", { style: { color: cores.gray[600] } }, "Emiss\xE3o: ", (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR")),
                /* @__PURE__ */ React.createElement("span", { style: { color: cores.vermelho[600], fontWeight: "bold" } }, "V\xE1lida at\xE9: ", new Date(Date.now() + 2 * 365 * 24 * 60 * 60 * 1e3).toLocaleDateString("pt-BR"))
              )
            ),
            /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "absolute top-1 right-1 px-1 py-0.5 rounded border",
                style: {
                  backgroundColor: "rgba(220, 38, 38, 0.1)",
                  borderColor: cores.vermelho[500],
                  color: cores.vermelho[600],
                  fontSize: "4px",
                  fontWeight: "bold"
                }
              },
              "N\xBA ",
              String(atleta.id).padStart(4, "0")
            )
          )
        ),
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-center mt-2 text-sm font-medium",
            style: { color: cores.gray[800] }
          },
          atleta.nome
        ),
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-center text-xs",
            style: { color: cores.gray[600] }
          },
          atleta.categoria,
          " \u2022 ",
          atleta.modalidade
        )
      ))), usuarios.atletas.filter((atleta) => !filtroCategoria || atleta.categoria === filtroCategoria).length === 0 && /* @__PURE__ */ React.createElement("div", { className: "text-center py-12" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4",
          style: { backgroundColor: cores.gray[100] }
        },
        "\u{1F194}"
      ), /* @__PURE__ */ React.createElement(
        "h3",
        {
          className: "text-xl font-semibold mb-2",
          style: { color: cores.gray[700] }
        },
        filtroCategoria ? `Nenhum atleta encontrado na categoria ${filtroCategoria}` : "Nenhum atleta cadastrado"
      ), /* @__PURE__ */ React.createElement("p", { style: { color: cores.gray[600] } }, filtroCategoria ? "Tente selecionar uma categoria diferente" : "Cadastre atletas para gerar suas carteirinhas"))),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "flex gap-3 p-6 border-t",
          style: { borderColor: cores.gray[200] }
        },
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowModalCarteirinhas(false),
            className: "flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
            style: {
              backgroundColor: cores.gray[500],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.gray[600];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.gray[500];
            }
          },
          "Cancelar"
        ),
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: imprimirCarteirinhas,
            disabled: carteirinhasSelecionadas.length === 0,
            className: `flex-2 py-3 px-6 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center justify-center gap-2 ${carteirinhasSelecionadas.length === 0 ? "opacity-50 cursor-not-allowed" : "transform hover:-translate-y-0.5"}`,
            style: { backgroundColor: cores.verde[600] },
            onMouseEnter: (e) => {
              if (carteirinhasSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.verde[700];
              }
            },
            onMouseLeave: (e) => {
              if (carteirinhasSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.verde[600];
              }
            }
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" })),
          "Imprimir ",
          carteirinhasSelecionadas.length,
          " Carteirinha",
          carteirinhasSelecionadas.length !== 1 ? "s" : ""
        )
      )
    )), showModalEquipes && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center", style: { zIndex: 5e4 } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-white rounded-2xl w-full max-w-6xl max-h-90vh overflow-y-auto shadow-2xl",
        style: { border: `2px solid ${cores.azul[200]}` }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "text-white p-6 rounded-t-2xl",
          style: {
            background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)`
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold" }, "\u{1F465} Relat\xF3rios de Equipes e Atletas"), /* @__PURE__ */ React.createElement("p", { className: "opacity-90 mt-1" }, "Selecione as equipes que deseja incluir no relat\xF3rio")), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowModalEquipes(false),
            className: "text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }))
        ))
      ),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "p-4 border-b",
          style: {
            backgroundColor: cores.gray[50],
            borderColor: cores.gray[200]
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ React.createElement("div", { className: "flex gap-4 items-center" }, /* @__PURE__ */ React.createElement(
          "select",
          {
            className: "px-3 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent",
            style: { borderColor: cores.gray[300] },
            onFocus: (e) => {
              e.target.style.borderColor = cores.azul[500];
              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
            },
            onBlur: (e) => {
              e.target.style.borderColor = cores.gray[300];
              e.target.style.boxShadow = "none";
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: "" }, "Todas as categorias"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-11" }, "Sub-11"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-12" }, "Sub-12"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-13" }, "Sub-13"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-14" }, "Sub-14"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-15" }, "Sub-15"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-16" }, "Sub-16"),
          /* @__PURE__ */ React.createElement("option", { value: "Sub-17" }, "Sub-17"),
          /* @__PURE__ */ React.createElement("option", { value: "Amador" }, "Amador"),
          /* @__PURE__ */ React.createElement("option", { value: "Veterano" }, "Veterano"),
          /* @__PURE__ */ React.createElement("option", { value: "Master" }, "Master"),
          /* @__PURE__ */ React.createElement("option", { value: "HiperMaster" }, "HiperMaster")
        ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => {
              const equipesAtivas = equipes.filter((equipe) => equipe.ativa);
              setEquipesSelecionadas(equipesAtivas.map((e) => e.id));
            },
            className: "px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white",
            style: { backgroundColor: cores.verde[600] },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.verde[700];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.verde[600];
            }
          },
          "Selecionar Todas"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setEquipesSelecionadas([]),
            className: "px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md",
            style: {
              backgroundColor: cores.gray[600],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.gray[700];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.gray[600];
            }
          },
          "Limpar Sele\xE7\xE3o"
        ))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "text-sm font-medium",
            style: { color: cores.azul[700] }
          },
          equipesSelecionadas.length,
          " equipe(s) selecionada(s)"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => window.print(),
            disabled: equipesSelecionadas.length === 0,
            className: `px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2 ${equipesSelecionadas.length === 0 ? "opacity-50 cursor-not-allowed" : ""}`,
            style: { backgroundColor: cores.azul[600] },
            onMouseEnter: (e) => {
              if (equipesSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.azul[700];
              }
            },
            onMouseLeave: (e) => {
              if (equipesSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.azul[600];
              }
            }
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" })),
          "Imprimir Selecionadas (",
          equipesSelecionadas.length,
          ")"
        )))
      ),
      /* @__PURE__ */ React.createElement("div", { className: "p-6" }, /* @__PURE__ */ React.createElement("div", { className: "space-y-6" }, equipes.filter((equipe) => equipe.ativa).map((equipe) => {
        const atletasEquipe = equipe.atletas.map((cpfAtleta) => usuarios.atletas.find((atleta) => atleta.cpf === cpfAtleta)).filter((atleta) => atleta !== void 0);
        const isSelected = equipesSelecionadas.includes(equipe.id);
        return /* @__PURE__ */ React.createElement(
          "div",
          {
            key: equipe.id,
            className: `relative border-2 rounded-xl p-4 transition-all duration-200 cursor-pointer ${isSelected ? "shadow-lg transform scale-102" : "hover:shadow-md"}`,
            style: {
              borderColor: isSelected ? cores.azul[500] : cores.gray[200],
              backgroundColor: isSelected ? cores.azul[50] : "white"
            },
            onClick: () => {
              if (isSelected) {
                setEquipesSelecionadas((prev) => prev.filter((id) => id !== equipe.id));
              } else {
                setEquipesSelecionadas((prev) => [...prev, equipe.id]);
              }
            }
          },
          /* @__PURE__ */ React.createElement("div", { className: "absolute top-3 right-3" }, /* @__PURE__ */ React.createElement(
            "div",
            {
              className: `w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200 ${isSelected ? "" : "bg-white"}`,
              style: {
                borderColor: isSelected ? cores.azul[500] : cores.gray[300],
                backgroundColor: isSelected ? cores.azul[500] : "white"
              }
            },
            isSelected && /* @__PURE__ */ React.createElement("svg", { className: "w-4 h-4 text-white", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 13l4 4L19 7" }))
          )),
          /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "text-white p-4 rounded-xl mb-4 mr-8",
              style: {
                background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)`
              }
            },
            /* @__PURE__ */ React.createElement("div", { className: "flex justify-between items-start" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h4", { className: "text-xl font-bold mb-1" }, equipe.nome), /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap gap-4 text-sm opacity-90" }, /* @__PURE__ */ React.createElement("span", null, "\u{1F4CA} ", /* @__PURE__ */ React.createElement("strong", null, "Categoria:"), " ", equipe.categoria), /* @__PURE__ */ React.createElement("span", null, "\u26BD ", /* @__PURE__ */ React.createElement("strong", null, "Modalidade:"), " ", equipe.modalidade), /* @__PURE__ */ React.createElement("span", null, "\u{1F464} ", /* @__PURE__ */ React.createElement("strong", null, "G\xEAnero:"), " ", equipe.genero), /* @__PURE__ */ React.createElement("span", null, "\u{1F3C3}\u200D\u2642\uFE0F ", /* @__PURE__ */ React.createElement("strong", null, "T\xE9cnico:"), " ", equipe.tecnico))), /* @__PURE__ */ React.createElement("div", { className: "text-right" }, /* @__PURE__ */ React.createElement("div", { className: "text-2xl font-bold" }, atletasEquipe.length), /* @__PURE__ */ React.createElement("div", { className: "text-sm opacity-90" }, "Atletas")))
          ),
          atletasEquipe.length > 0 ? /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React.createElement(
            "h5",
            {
              className: "font-semibold text-sm mb-3",
              style: { color: cores.gray[700] }
            },
            "Lista de Atletas (",
            atletasEquipe.length,
            "):"
          ), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-40 overflow-y-auto" }, atletasEquipe.map((atleta, index) => /* @__PURE__ */ React.createElement(
            "div",
            {
              key: atleta.id,
              className: "flex items-center gap-2 p-2 rounded",
              style: { backgroundColor: cores.gray[50] }
            },
            /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "text-xs font-medium w-6 h-6 rounded-full flex items-center justify-center text-white",
                style: { backgroundColor: cores.azul[500] }
              },
              index + 1
            ),
            /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "text-sm font-medium truncate",
                style: { color: cores.gray[800] }
              },
              atleta.nome
            ), /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "text-xs font-mono",
                style: { color: cores.gray[500] }
              },
              atleta.cpf
            ))
          )))) : /* @__PURE__ */ React.createElement("div", { className: "text-center py-6" }, /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "w-12 h-12 mx-auto rounded-full flex items-center justify-center text-xl mb-2",
              style: { backgroundColor: cores.gray[100] }
            },
            "\u{1F465}"
          ), /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "text-sm font-medium",
              style: { color: cores.gray[600] }
            },
            "Nenhum atleta cadastrado"
          ), /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "text-xs",
              style: { color: cores.gray[500] }
            },
            "Esta equipe ainda n\xE3o possui atletas"
          )),
          /* @__PURE__ */ React.createElement(
            "div",
            {
              className: "mt-4 pt-3 border-t text-center",
              style: { borderColor: cores.gray[200] }
            },
            /* @__PURE__ */ React.createElement(
              "div",
              {
                className: "text-xs",
                style: { color: cores.gray[500] }
              },
              "Clique para ",
              isSelected ? "remover da" : "incluir na",
              " sele\xE7\xE3o de impress\xE3o"
            )
          )
        );
      }), equipes.filter((equipe) => equipe.ativa).length === 0 && /* @__PURE__ */ React.createElement("div", { className: "text-center py-12" }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4",
          style: { backgroundColor: cores.gray[100] }
        },
        "\u{1F465}"
      ), /* @__PURE__ */ React.createElement(
        "h3",
        {
          className: "text-xl font-semibold mb-2",
          style: { color: cores.gray[700] }
        },
        "Nenhuma equipe ativa encontrada"
      ), /* @__PURE__ */ React.createElement("p", { style: { color: cores.gray[600] } }, 'Cadastre equipes na aba "Equipes" para visualizar os relat\xF3rios')))),
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "flex gap-3 p-6 border-t",
          style: { borderColor: cores.gray[200] }
        },
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => setShowModalEquipes(false),
            className: "flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md",
            style: {
              backgroundColor: cores.gray[500],
              color: "white"
            },
            onMouseEnter: (e) => {
              e.target.style.backgroundColor = cores.gray[600];
            },
            onMouseLeave: (e) => {
              e.target.style.backgroundColor = cores.gray[500];
            }
          },
          "Cancelar"
        ),
        /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => window.print(),
            disabled: equipesSelecionadas.length === 0,
            className: `flex-2 py-3 px-6 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center justify-center gap-2 ${equipesSelecionadas.length === 0 ? "opacity-50 cursor-not-allowed" : "transform hover:-translate-y-0.5"}`,
            style: { backgroundColor: cores.azul[600] },
            onMouseEnter: (e) => {
              if (equipesSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.azul[700];
              }
            },
            onMouseLeave: (e) => {
              if (equipesSelecionadas.length > 0) {
                e.target.style.backgroundColor = cores.azul[600];
              }
            }
          },
          /* @__PURE__ */ React.createElement("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" }, /* @__PURE__ */ React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" })),
          "Imprimir ",
          equipesSelecionadas.length,
          " Relat\xF3rio",
          equipesSelecionadas.length !== 1 ? "s" : ""
        )
      )
    )));
  }
  return /* @__PURE__ */ React.createElement("div", null, "Erro: View n\xE3o encontrada");
};
var stdin_default = ClubJuremaDemo;
export {
  stdin_default as default
};
