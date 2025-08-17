
import React, { useState, useRef } from 'react';

const ClubJuremaDemo = () => {
  // 🎨 PALETA DE CORES OFICIAL DO SISTEMA
  const cores = {
    // Cores Principais do Clube
    verde: {
      50: '#f0fdf4',
      100: '#dcfce7', 
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',  // Verde principal
      600: '#16a34a',  // Verde escuro
      700: '#15803d',
      800: '#166534',
      900: '#14532d'
    },
    // Cores Secundárias
    azul: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd', 
      400: '#60a5fa',
      500: '#3b82f6',  // Azul principal
      600: '#2563eb',  // Azul admin
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a'
    },
    // Cores de Status
    vermelho: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca', 
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444',  // Vermelho principal
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d'
    },
    laranja: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74', 
      400: '#fb923c',
      500: '#f97316',  // Laranja principal
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12'
    },
    roxo: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc', 
      500: '#a855f7',  // Roxo principal
      600: '#9333ea',
      700: '#7c3aed',
      800: '#6b21a8',
      900: '#581c87'
    },
    // Tons Neutros
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827'
    }
  };

  // Base de dados de usuários (deve vir antes dos estados que dependem dela)
  const usuarios = {
    admin: {
      id: 1,
      nome: "João Silva",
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
        responsavel: "José Costa",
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

  // Estados da aplicação
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [adminTab, setAdminTab] = useState('dashboard');
  const [relatorioTab, setRelatorioTab] = useState('carteirinhas');
  const [showProfile, setShowProfile] = useState(false);
  const [showAdminProfile, setShowAdminProfile] = useState(false);
  const [adminProfileTab, setAdminProfileTab] = useState('perfil');
  const [novoAdmin, setNovoAdmin] = useState({
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    senha: '',
    confirmarSenha: ''
  });
  const [editandoPerfil, setEditandoPerfil] = useState(false);
  const [cadastroForm, setCadastroForm] = useState({
    nome: '',
    cpf: '',
    rg: '',
    dataNascimento: '',
    telefone: '',
    email: '',
    modalidade: 'Futebol de Campo',
    senha: '',
    confirmarSenha: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: '',
    nomePai: '',
    nomeMae: '',
    foto3x4: null,
    fotoPreview: null,
    nomeResponsavel: '',
    cpfResponsavel: '',
    telefoneResponsavel: ''
  });

  // Base de dados de responsáveis (simulando um backend)
  const responsaveisDB = {
    "555.666.777-88": {
      nome: "Maria Santos",
      cpf: "555.666.777-88",
      telefone: "(11) 99999-5555",
      email: "maria.santos@email.com",
      atletas: ["111.222.333-44"]
    },
    "666.777.888-99": {
      nome: "José Costa", 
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
      adversario: "União FC",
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
      valor: 10.00,
      numerosSorteados: [],
      ativa: true
    }
  ];

  const [loginForm, setLoginForm] = useState({ cpf: '', senha: '' });
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [tipoUsuario, setTipoUsuario] = useState('atleta');
  const [responsavelEncontrado, setResponsavelEncontrado] = useState(null);
  const [atletasDoResponsavel, setAtletasDoResponsavel] = useState([]);
  
  // Novo fluxo de cadastro de menor
  const [etapaCadastroMenor, setEtapaCadastroMenor] = useState('responsavel');
  const [dadosResponsavel, setDadosResponsavel] = useState({
    nome: '',
    cpf: '',
    telefone: '',
    email: '',
    senha: '',
    confirmarSenha: ''
  });
  const [enderecoResponsavel, setEnderecoResponsavel] = useState({
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: ''
  });
  const [quantidadeAtletas, setQuantidadeAtletas] = useState(1);
  const [atletasParaCadastro, setAtletasParaCadastro] = useState([]);
  const [atletaAtual, setAtletaAtual] = useState(0);
  
  // Estados para as novas abas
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
      tecnico: "João Silva",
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
      local: "Estádio Municipal",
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
      valor: 10.00,
      totalNumeros: 100,
      numerosSorteados: [],
      numerosVendidos: [1, 5, 10, 23, 45],
      dataInicio: "2025-07-20",
      dataFim: "2025-08-20",
      dataSorteio: "2025-08-25",
      ativa: true,
      organizador: "João Silva"
    },
    {
      id: 2,
      nome: "Rifa do Kit Esportivo",
      descricao: "Kit completo de equipamentos esportivos",
      premio: "Kit com bola, chuteira e uniforme",
      valor: 5.00,
      totalNumeros: 200,
      numerosSorteados: [],
      numerosVendidos: [12, 34, 67, 89],
      dataInicio: "2025-07-25",
      dataFim: "2025-08-30",
      dataSorteio: "2025-09-05",
      ativa: true,
      organizador: "João Silva"
    }
  ]);
  
  const [mensagensChat, setMensagensChat] = useState([
    {
      id: 1,
      usuario: "Pedro Santos",
      tipoUsuario: "atleta",
      mensagem: "Olá, gostaria de saber o horário do treino de amanhã",
      timestamp: "2025-07-26 14:30",
      respondida: false
    },
    {
      id: 2,
      usuario: "Ana Costa", 
      tipoUsuario: "atleta",
      mensagem: "Há alguma alteração no local do jogo?",
      timestamp: "2025-07-26 15:15",
      respondida: true,
      resposta: "Não, o jogo será no local já informado"
    }
  ]);
  
  const [novaMensagem, setNovaMensagem] = useState('');
  
  // Estados para modal de carteirinhas
  const [showModalCarteirinhas, setShowModalCarteirinhas] = useState(false);
  const [carteirinhasSelecionadas, setCarteirinhasSelecionadas] = useState([]);
  const [filtroCategoria, setFiltroCategoria] = useState('');
  
  // Estados para plano de fundo personalizado da carteirinha
  const [planoFundoCarteirinha, setPlanoFundoCarteirinha] = useState(null);
  const [showUploadFundo, setShowUploadFundo] = useState(false);
  
  // Estados para modal de equipes
  const [showModalEquipes, setShowModalEquipes] = useState(false);
  const [equipesSelecionadas, setEquipesSelecionadas] = useState([]);
  
  // Refs para impressão
  const carteirinhasRef = useRef(null);
  const fichasRef = useRef(null);
  
  // Estado para o perfil do administrador
  const [perfilAdmin, setPerfilAdmin] = useState({
    nome: usuarios.admin.nome,
    cpf: usuarios.admin.cpf,
    email: usuarios.admin.email || '',
    telefone: usuarios.admin.telefone || ''
  });

  // Estados para modal de novo evento
  const [showNovoEvento, setShowNovoEvento] = useState(false);
  const [novoEvento, setNovoEvento] = useState({
    titulo: '',
    data: '',
    horario: '',
    local: '',
    tipo: 'Treino',
    equipes: [],
    status: 'Agendado',
    timeRival: '',
    categoria: '',
    campeonato: '',
    fase: '',
    mandante: true,
    logoRival: null,
    logoRivalPreview: null
  });

  // Estados para modal de nova equipe
  const [showNovaEquipe, setShowNovaEquipe] = useState(false);
  const [novaEquipe, setNovaEquipe] = useState({
    nome: '',
    categoria: 'Sub-15',
    genero: 'Masculino',
    modalidade: 'Futebol de Campo',
    tecnico: '',
    atletasSelecionados: [],
    ativa: true,
    observacoes: ''
  });

  // Função para formatar CPF automaticamente
  const formatCPF = (value) => {
    const cpf = value.replace(/\D/g, '');
    if (cpf.length <= 3) {
      return cpf;
    } else if (cpf.length <= 6) {
      return cpf.replace(/(\d{3})(\d+)/, '$1.$2');
    } else if (cpf.length <= 9) {
      return cpf.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
    } else {
      return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d+)/, '$1.$2.$3-$4');
    }
  };

  const handleCPFChange = (e) => {
    const formattedCPF = formatCPF(e.target.value);
    setLoginForm({...loginForm, cpf: formattedCPF});
  };

  const handleLogin = () => {
    setLoginError('');
    
    if (!loginForm.cpf || !loginForm.senha) {
      setLoginError('Por favor, preencha CPF e senha');
      return;
    }

    const cpfLimpo = loginForm.cpf.replace(/\D/g, '');
    const cpfFormatado = formatCPF(cpfLimpo);

    if (tipoUsuario === 'admin') {
      if (cpfFormatado === usuarios.admin.cpf && loginForm.senha === usuarios.admin.senha) {
        setCurrentUser(usuarios.admin);
        setCurrentView('admin');
      } else {
        setLoginError('CPF ou senha de administrador incorretos!');
      }
    } else {
      const atleta = usuarios.atletas.find(a => a.cpf === cpfFormatado && a.senha === loginForm.senha);
      if (atleta) {
        setCurrentUser(atleta);
        setCurrentView('atleta');
      } else {
        setLoginError('CPF ou senha de atleta incorretos!');
      }
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
    setShowProfile(false);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
  };

  const toggleAdminProfile = () => {
    setShowAdminProfile(!showAdminProfile);
    setAdminProfileTab('perfil');
    setEditandoPerfil(false);
  };

  const handleCadastroNovoAdmin = () => {
    if (!novoAdmin.nome || !novoAdmin.cpf || !novoAdmin.email || !novoAdmin.senha) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    if (novoAdmin.senha !== novoAdmin.confirmarSenha) {
      alert('As senhas não conferem!');
      return;
    }

    if (novoAdmin.senha.length < 6) {
      alert('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    alert(`Novo administrador cadastrado com sucesso!\n\nNome: ${novoAdmin.nome}\nCPF: ${novoAdmin.cpf}\nEmail: ${novoAdmin.email}`);
    
    setNovoAdmin({
      nome: '',
      cpf: '',
      email: '',
      telefone: '',
      senha: '',
      confirmarSenha: ''
    });
  };

  const handleSalvarPerfil = () => {
    if (!perfilAdmin.nome || !perfilAdmin.cpf) {
      alert('Nome e CPF são obrigatórios');
      return;
    }

    alert('Perfil atualizado com sucesso!');
    setEditandoPerfil(false);
  };

  // Função para cadastrar novo evento
  const handleCadastrarEvento = () => {
    if (!novoEvento.titulo || !novoEvento.data || !novoEvento.horario || !novoEvento.local) {
      alert('Por favor, preencha todos os campos obrigatórios (título, data, horário e local)');
      return;
    }

    if ((novoEvento.tipo === 'Jogo' || novoEvento.tipo === 'Amistoso') && !novoEvento.timeRival) {
      alert(`Para ${novoEvento.tipo.toLowerCase()}s, é obrigatório informar o time adversário`);
      return;
    }

    const evento = {
      id: Date.now(),
      ...novoEvento
    };

    setEventos([...eventos, evento]);
    
    // Reset form
    setNovoEvento({
      titulo: '',
      data: '',
      horario: '',
      local: '',
      tipo: 'Treino',
      equipes: [],
      status: 'Agendado',
      timeRival: '',
      categoria: '',
      campeonato: '',
      fase: '',
      mandante: true,
      logoRival: null,
      logoRivalPreview: null
    });
    
    setShowNovoEvento(false);
    alert('✅ Evento cadastrado com sucesso!');
  };

  // Função para cadastrar nova equipe
  const handleCadastrarEquipe = () => {
    if (!novaEquipe.nome || !novaEquipe.tecnico) {
      alert('Por favor, preencha todos os campos obrigatórios (nome da equipe e técnico)');
      return;
    }

    // Verificar se já existe uma equipe com o mesmo nome
    const equipeExistente = equipes.find(eq => eq.nome.toLowerCase() === novaEquipe.nome.toLowerCase());
    if (equipeExistente) {
      alert('Já existe uma equipe com este nome. Por favor, escolha outro nome.');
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
      dataCriacao: new Date().toLocaleDateString('pt-BR')
    };

    setEquipes([...equipes, equipe]);
    
    // Reset form
    setNovaEquipe({
      nome: '',
      categoria: 'Sub-15',
      genero: 'Masculino',
      modalidade: 'Futebol de Campo',
      tecnico: '',
      atletasSelecionados: [],
      ativa: true,
      observacoes: ''
    });
    
    setShowNovaEquipe(false);
    alert('✅ Equipe cadastrada com sucesso!');
  };

  // Função para imprimir carteirinhas selecionadas
  const imprimirCarteirinhas = () => {
    if (carteirinhasSelecionadas.length === 0) {
      alert('Selecione pelo menos uma carteirinha para imprimir');
      return;
    }

    console.log('🔍 Iniciando impressão de carteirinhas...');
    console.log('📋 IDs selecionados:', carteirinhasSelecionadas);
    
    const atletasSelecionados = usuarios.atletas.filter(atleta => {
      console.log(`🔍 Verificando atleta: ${atleta.nome} (ID: ${atleta.id})`);
      return carteirinhasSelecionadas.includes(atleta.id);
    });

    console.log('👥 Atletas encontrados para impressão:', atletasSelecionados.map(a => a.nome));

    if (atletasSelecionados.length === 0) {
      alert('❌ Erro: Nenhum atleta encontrado para impressão. Verifique a seleção.');
      console.error('❌ Nenhum atleta encontrado com os IDs selecionados');
      return;
    }

    // Criar conteúdo de impressão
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
              console.log(`🎫 Gerando carteirinha ${index + 1}: ${atleta.nome}`);
              return `
                <div class="carteirinha">
                  <div class="debug-info">ID: ${atleta.id} | ${atleta.nome}</div>
                  
                  <!-- Plano de fundo da carteirinha -->
                  <div class="carteirinha-fundo" style="background-image: url('${planoFundoCarteirinha || 'assets/iJS6IeSwmOtfeZAY_Jsl5.png'}');"></div>
                  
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
                          <div class="campo-valor">${new Date(atleta.dataNascimento).toLocaleDateString('pt-BR')}</div>
                        </div>
                        
                        <div class="campo-dados">
                          <div class="campo-label">RG</div>
                          <div class="campo-valor">${atleta.rg || 'Não informado'}</div>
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
                        ${atleta.fotoPreview ? 
                          `<img src="${atleta.fotoPreview}" alt="${atleta.nome}" />` :
                          `<div class="sem-foto">Foto<br/>3x4</div>`
                        }
                      </div>
                    </div>
                    
                    <!-- Footer -->
                    <div class="carteirinha-footer">
                      <div class="data-emissao">
                        Emissão: ${new Date().toLocaleDateString('pt-BR')}
                      </div>
                      <div class="data-validade">
                        Válida até: ${new Date(Date.now() + (2 * 365 * 24 * 60 * 60 * 1000)).toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                  </div>
                  
                  <!-- Número da carteirinha -->
                  <div class="numero-carteirinha">
                    Nº ${String(atleta.id).padStart(4, '0')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          
          <script>
            console.log('📄 Página de impressão carregada');
            console.log('🎫 Total de carteirinhas: ${atletasSelecionados.length}');
            
            // Aguardar o carregamento das imagens
            window.addEventListener('load', function() {
              console.log('✅ Todas as imagens carregadas, iniciando impressão automática em 1 segundo...');
              setTimeout(function() {
                window.print();
              }, 1000);
            });
            
            // Log de erro caso alguma imagem não carregue
            document.querySelectorAll('img').forEach(function(img, index) {
              img.onerror = function() {
                console.error('❌ Erro ao carregar imagem ' + index + ':', img.src);
              };
              img.onload = function() {
                console.log('✅ Imagem ' + index + ' carregada:', img.src.substring(0, 50) + '...');
              };
            });
          </script>
        </body>
      </html>
    `;

    console.log('🖥️ Abrindo janela de impressão...');
    console.log('📝 Conteúdo HTML gerado:', printContent.substring(0, 500) + '...');

    try {
      // Abrir janela de impressão
      const printWindow = window.open('', '_blank', 'width=800,height=600');
      
      if (!printWindow) {
        alert('❌ Erro: Não foi possível abrir a janela de impressão. Verifique se o bloqueador de pop-ups está desabilitado.');
        return;
      }
      
      printWindow.document.write(printContent);
      printWindow.document.close();
      
      // Aguardar um pouco antes de focar
      setTimeout(() => {
        printWindow.focus();
        console.log('✅ Janela de impressão aberta e focada');
      }, 500);
      
      // Adicionar event listener para quando a janela for fechada
      printWindow.addEventListener('beforeunload', function() {
        console.log('🔚 Janela de impressão sendo fechada');
      });
      
    } catch (error) {
      console.error('❌ Erro ao criar janela de impressão:', error);
      alert(`❌ Erro ao abrir impressão: ${error.message}`);
    }
  };

  // Função para imprimir fichas selecionadas
  const imprimirFichas = (atletaIds = null) => {
    const atletasParaImprimir = atletaIds ? 
      usuarios.atletas.filter(atleta => atletaIds.includes(atleta.id)) :
      usuarios.atletas;

    if (atletasParaImprimir.length === 0) {
      alert('Nenhum atleta selecionado para impressão');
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
          ${atletasParaImprimir.map(atleta => `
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
                  ${atleta.fotoPreview ? 
                    `<img src="${atleta.fotoPreview}" alt="${atleta.nome}" />` :
                    `<div class="sem-foto">Foto 3x4<br/>não disponível</div>`
                  }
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
                      <span>${atleta.rg || 'Não informado'}</span>
                    </div>
                    <div class="campo">
                      <label>Nascimento:</label>
                      <span>${new Date(atleta.dataNascimento).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div class="campo">
                      <label>Idade:</label>
                      <span>${calcularIdade(atleta.dataNascimento)} anos</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="secao secao-esportiva">
                <h3>🏃 Informações Esportivas</h3>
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
                <h3>📞 Contato</h3>
                <div class="dados-grid">
                  <div class="campo">
                    <label>Telefone:</label>
                    <span>${atleta.telefone || 'Não informado'}</span>
                  </div>
                  <div class="campo">
                    <label>Email:</label>
                    <span>${atleta.email || 'Não informado'}</span>
                  </div>
                </div>
              </div>
              
              <div class="secao secao-endereco">
                <h3>🏠 Endereço</h3>
                <div class="campo">
                  <label>Logradouro:</label>
                  <span>${atleta.logradouro ? `${atleta.logradouro}, ${atleta.numero || 'S/N'}${atleta.complemento ? ` - ${atleta.complemento}` : ''}` : 'Não informado'}</span>
                </div>
                ${atleta.bairro ? `
                  <div class="campo">
                    <label>Bairro:</label>
                    <span>${atleta.bairro} - ${atleta.cidade}/${atleta.uf}</span>
                  </div>
                ` : ''}
                ${atleta.cep ? `
                  <div class="campo">
                    <label>CEP:</label>
                    <span>${atleta.cep}</span>
                  </div>
                ` : ''}
              </div>
              
              <div class="secao secao-familiar">
                <h3>👨‍👩‍👧‍👦 Informações Familiares</h3>
                <div class="dados-grid">
                  <div class="campo">
                    <label>Pai:</label>
                    <span>${atleta.nomePai || 'Não informado'}</span>
                  </div>
                  <div class="campo">
                    <label>Mãe:</label>
                    <span>${atleta.nomeMae || 'Não informado'}</span>
                  </div>
                  ${atleta.responsavel ? `
                    <div class="campo">
                      <label>Responsável:</label>
                      <span>${atleta.responsavel}</span>
                    </div>
                    <div class="campo">
                      <label>CPF Resp.:</label>
                      <span>${atleta.cpfResponsavel || 'Não informado'}</span>
                    </div>
                    <div class="campo">
                      <label>Tel. Resp.:</label>
                      <span>${atleta.telefoneResponsavel || 'Não informado'}</span>
                    </div>
                  ` : ''}
                </div>
              </div>
              
              <div class="rodape">
                <p>Ficha gerada em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
                <p><strong>Documento válido apenas com assinatura da administração</strong></p>
              </div>
            </div>
          `).join('')}
        </body>
      </html>
    `;

    // Abrir janela de impressão
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  const calcularIdade = (dataNascimento) => {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    return idade;
  };

  const calcularCategoria = (dataNascimento) => {
    const anoNascimento = new Date(dataNascimento).getFullYear();
    
    if (anoNascimento >= 2014 && anoNascimento <= 2015) return 'Sub-11';
    if (anoNascimento >= 2013 && anoNascimento <= 2014) return 'Sub-12';
    if (anoNascimento >= 2012 && anoNascimento <= 2013) return 'Sub-13';
    if (anoNascimento >= 2011 && anoNascimento <= 2012) return 'Sub-14';
    if (anoNascimento >= 2010 && anoNascimento <= 2011) return 'Sub-15';
    if (anoNascimento >= 2009 && anoNascimento <= 2010) return 'Sub-16';
    if (anoNascimento >= 2008 && anoNascimento <= 2009) return 'Sub-17';
    
    const idade = calcularIdade(dataNascimento);
    
    if (idade >= 18 && idade < 35) return 'Amador';
    if (idade >= 35 && idade < 45) return 'Veterano';
    if (idade >= 45 && idade < 50) return 'Master';
    if (idade >= 50) return 'HiperMaster';
    
    return 'Indefinida';
  };

  const buscarCEP = async (cep) => {
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        
        if (!data.erro) {
          setCadastroForm(prev => ({
            ...prev,
            logradouro: data.logradouro || '',
            bairro: data.bairro || '',
            cidade: data.localidade || '',
            uf: data.uf || ''
          }));
        } else {
          alert('CEP não encontrado!');
        }
      } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        alert('Erro ao buscar CEP. Tente novamente.');
      }
    }
  };

  const handleFotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione apenas arquivos de imagem');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('A imagem deve ter no máximo 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setCadastroForm(prev => ({
          ...prev,
          foto3x4: file,
          fotoPreview: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFoto = () => {
    setCadastroForm(prev => ({
      ...prev,
      foto3x4: null,
      fotoPreview: null
    }));
  };

  const handleLogoRivalUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione apenas arquivos de imagem');
        return;
      }
      
      if (file.size > 2 * 1024 * 1024) {
        alert('A imagem deve ter no máximo 2MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setNovoEvento(prev => ({
          ...prev,
          logoRival: file,
          logoRivalPreview: e.target.result
        }));
        console.log('✅ Logo do rival carregado com sucesso');
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogoRival = () => {
    setNovoEvento(prev => ({
      ...prev,
      logoRival: null,
      logoRivalPreview: null
    }));
    console.log('🗑️ Logo do rival removido');
  };

  const handlePlanoFundoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione apenas arquivos de imagem');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('A imagem deve ter no máximo 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setPlanoFundoCarteirinha(e.target.result);
        setShowUploadFundo(false);
        console.log('✅ Plano de fundo da carteirinha carregado');
      };
      reader.readAsDataURL(file);
    }
  };

  const removePlanoFundo = () => {
    setPlanoFundoCarteirinha(null);
    console.log('🗑️ Plano de fundo da carteirinha removido');
  };

  // 🎨 TELA DE LOGIN COM NOVA PALETA
  if (currentView === 'login') {
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4"
        style={{ background: `linear-gradient(135deg, ${cores.verde[50]} 0%, ${cores.verde[100]} 100%)` }}
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-gray-100">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <img 
                  src="assets/QhAL9K6oDIcvbeFFc9ksg.png" 
                  alt="Esporte Clube Jurema" 
                  className="w-20 h-20 object-contain"
                />
                <div 
                  className="absolute -inset-2 rounded-full opacity-20"
                  style={{ backgroundColor: cores.verde[200] }}
                ></div>
              </div>
            </div>
            <h1 
              className="text-3xl font-bold mb-2"
              style={{ color: cores.verde[700] }}
            >
              Esporte Clube Jurema
            </h1>
            <p style={{ color: cores.gray[600] }}>Sistema de Gestão Esportiva</p>
          </div>

          {/* Seletor de Tipo de Usuário */}
          <div className="mb-6">
            <label 
              className="block text-sm font-medium mb-3 text-center"
              style={{ color: cores.gray[700] }}
            >
              Tipo de Acesso
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => setTipoUsuario('atleta')}
                className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                  tipoUsuario === 'atleta'
                    ? 'border-opacity-100 text-white shadow-lg'
                    : 'border-gray-300 bg-white hover:border-gray-400'
                }`}
                style={{
                  borderColor: tipoUsuario === 'atleta' ? cores.verde[500] : '',
                  backgroundColor: tipoUsuario === 'atleta' ? cores.verde[500] : '',
                  color: tipoUsuario === 'atleta' ? 'white' : cores.gray[600]
                }}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <div>
                    <div className="font-semibold">Atleta</div>
                    <div className="text-xs opacity-80">Acesso do atleta</div>
                  </div>
                </div>
              </button>
              <button
                onClick={() => setTipoUsuario('admin')}
                className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                  tipoUsuario === 'admin'
                    ? 'border-opacity-100 text-white shadow-lg'
                    : 'border-gray-300 bg-white hover:border-gray-400'
                }`}
                style={{
                  borderColor: tipoUsuario === 'admin' ? cores.azul[500] : '',
                  backgroundColor: tipoUsuario === 'admin' ? cores.azul[500] : '',
                  color: tipoUsuario === 'admin' ? 'white' : cores.gray[600]
                }}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <div className="font-semibold">Administrador</div>
                    <div className="text-xs opacity-80">Painel admin</div>
                  </div>
                </div>
              </button>
            </div>
          </div>
          
          <div className="space-y-4 mb-6">
            {loginError && (
              <div 
                className="px-4 py-3 rounded-lg border text-sm"
                style={{ 
                  backgroundColor: cores.vermelho[50], 
                  borderColor: cores.vermelho[200], 
                  color: cores.vermelho[700] 
                }}
              >
                {loginError}
              </div>
            )}
            
            <div>
              <label 
                className="block text-sm font-medium mb-2"
                style={{ color: cores.gray[700] }}
              >
                CPF
              </label>
              <input 
                type="text" 
                placeholder="000.000.000-00"
                value={loginForm.cpf}
                onChange={handleCPFChange}
                maxLength="14"
                className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                style={{ 
                  borderColor: cores.gray[300],
                  focusRingColor: cores.verde[500]
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = cores.verde[500];
                  e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = cores.gray[300];
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            <div>
              <label 
                className="block text-sm font-medium mb-2"
                style={{ color: cores.gray[700] }}
              >
                Senha
              </label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha"
                  value={loginForm.senha}
                  onChange={(e) => setLoginForm({...loginForm, senha: e.target.value})}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleLogin();
                    }
                  }}
                  className="w-full p-3 pr-12 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                  style={{ 
                    borderColor: cores.gray[300]
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = cores.verde[500];
                    e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = cores.gray[300];
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 hover:opacity-70 focus:outline-none transition-opacity"
                  style={{ color: cores.gray[400] }}
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.543 7-1.275 4.057-5.065 7-9.543 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            
            <button 
              onClick={handleLogin}
              className="w-full py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              style={{
                backgroundColor: tipoUsuario === 'admin' ? cores.azul[600] : cores.verde[600],
                color: 'white'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = tipoUsuario === 'admin' ? cores.azul[700] : cores.verde[700];
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = tipoUsuario === 'admin' ? cores.azul[600] : cores.verde[600];
              }}
            >
              Entrar como {tipoUsuario === 'admin' ? 'Administrador' : 'Atleta'}
            </button>
          </div>

          <div className="text-center space-y-3">
            <div className="text-sm" style={{ color: cores.gray[500] }}>Primeiro acesso?</div>
            <div className="flex gap-3">
              <button 
                onClick={() => setCurrentView('cadastro')}
                className="flex-1 py-2 px-4 rounded-lg transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md"
                style={{ 
                  backgroundColor: cores.azul[600], 
                  color: 'white' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = cores.azul[700];
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = cores.azul[600];
                }}
              >
                Cadastre-se
              </button>
              <button 
                onClick={() => setCurrentView('cadastro-menor')}
                className="flex-1 py-2 px-4 rounded-lg transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md"
                style={{ 
                  backgroundColor: cores.laranja[600], 
                  color: 'white' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = cores.laranja[700];
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = cores.laranja[600];
                }}
              >
                Cadastro de Menor
              </button>
            </div>
          </div>

          <div className="border-t pt-6 mt-6" style={{ borderColor: cores.gray[200] }}>
            <h3 className="font-semibold mb-3" style={{ color: cores.gray[700] }}>Usuários de Teste:</h3>
            
            {tipoUsuario === 'admin' ? (
              <div className="space-y-2 text-sm">
                <div 
                  className="p-3 rounded-lg border"
                  style={{ 
                    backgroundColor: cores.azul[50], 
                    borderColor: cores.azul[200] 
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      style={{ color: cores.azul[600] }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <strong style={{ color: cores.azul[800] }}>Administrador</strong>
                  </div>
                  <div><strong>CPF:</strong> 123.456.789-10</div>
                  <div><strong>Senha:</strong> admin123</div>
                  <div className="text-xs mt-1" style={{ color: cores.azul[600] }}>• Acesso total ao sistema</div>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <div 
                  className="p-3 rounded-lg border"
                  style={{ 
                    backgroundColor: cores.verde[50], 
                    borderColor: cores.verde[200] 
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      style={{ color: cores.verde[600] }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <strong style={{ color: cores.verde[800] }}>Atletas Disponíveis</strong>
                  </div>
                </div>
                <div 
                  className="p-2 rounded"
                  style={{ backgroundColor: cores.gray[50] }}
                >
                  <strong>Pedro (Sub-15):</strong> CPF: 111.222.333-44 | Senha: pedro123
                </div>
                <div 
                  className="p-2 rounded"
                  style={{ backgroundColor: cores.gray[50] }}
                >
                  <strong>Ana (Sub-17):</strong> CPF: 222.333.444-55 | Senha: ana123
                </div>
                <div 
                  className="p-2 rounded"
                  style={{ backgroundColor: cores.gray[50] }}
                >
                  <strong>Carlos (Veterano):</strong> CPF: 333.444.555-66 | Senha: carlos123
                </div>
                <div 
                  className="p-2 rounded"
                  style={{ backgroundColor: cores.gray[50] }}
                >
                  <strong>Roberto (HiperMaster):</strong> CPF: 444.555.666-77 | Senha: roberto123
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 🎨 ÁREA DO ATLETA COM NOVA PALETA
  if (currentView === 'atleta') {
    return (
      <div className="min-h-screen" style={{ backgroundColor: cores.gray[50] }}>
        {/* Header */}
        <div 
          className="text-white p-4 shadow-lg"
          style={{ 
            background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)` 
          }}
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src="assets/QhAL9K6oDIcvbeFFc9ksg.png" 
                  alt="Logo" 
                  className="w-10 h-10 object-contain"
                />
                <div 
                  className="absolute -inset-1 rounded-full opacity-20"
                  style={{ backgroundColor: cores.verde[200] }}
                ></div>
              </div>
              <div>
                <h1 className="text-xl font-bold">Esporte Clube Jurema</h1>
                <p className="text-sm opacity-90">Área do Atleta</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleProfile}
                className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                style={{ 
                  backgroundColor: cores.verde[700],
                  color: 'white'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = cores.verde[800];
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = cores.verde[700];
                }}
              >
                {currentUser.nome}
              </button>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                style={{ 
                  backgroundColor: cores.vermelho[600],
                  color: 'white'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = cores.vermelho[700];
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = cores.vermelho[600];
                }}
              >
                Sair
              </button>
            </div>
          </div>
        </div>

        {/* Profile Modal */}
        {showProfile && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl">
              <h2 
                className="text-xl font-bold mb-4"
                style={{ color: cores.gray[800] }}
              >
                Meu Perfil
              </h2>
              <div className="space-y-3">
                <div><strong>Nome:</strong> {currentUser.nome}</div>
                <div><strong>CPF:</strong> {currentUser.cpf}</div>
                <div>
                  <strong>Categoria:</strong> 
                  <span 
                    className="ml-2 px-2 py-1 rounded text-sm font-medium"
                    style={{ 
                      backgroundColor: cores.verde[100], 
                      color: cores.verde[800] 
                    }}
                  >
                    {currentUser.categoria}
                  </span>
                </div>
                <div><strong>Modalidade:</strong> {currentUser.modalidade}</div>
                {currentUser.responsavel && (
                  <>
                    <div><strong>Responsável:</strong> {currentUser.responsavel}</div>
                    <div><strong>Tel. Responsável:</strong> {currentUser.telefoneResponsavel}</div>
                  </>
                )}
              </div>
              <button 
                onClick={toggleProfile}
                className="w-full mt-4 py-2 rounded-lg transition-all duration-200 font-medium"
                style={{ 
                  backgroundColor: cores.gray[600], 
                  color: 'white' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = cores.gray[700];
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = cores.gray[600];
                }}
              >
                Fechar
              </button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h2 
                className="text-2xl font-bold"
                style={{ color: cores.gray[800] }}
              >
                Bem-vindo, {currentUser.nome}!
              </h2>
              <p style={{ color: cores.gray[600] }}>
                Categoria: {currentUser.categoria} | Modalidade: {currentUser.modalidade}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Próximos Jogos */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-opacity-10" style={{ borderColor: cores.azul[200] }}>
                <h3 
                  className="text-xl font-semibold mb-4 flex items-center gap-2"
                  style={{ color: cores.azul[800] }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Próximos Jogos
                </h3>
                <div className="space-y-3">
                  {jogos
                    .filter(jogo => jogo.categoria === currentUser.categoria)
                    .map(jogo => (
                      <div 
                        key={jogo.id} 
                        className="border-l-4 pl-4 p-3 rounded-r-lg transition-all duration-200 hover:shadow-md"
                        style={{ 
                          borderColor: cores.azul[500],
                          backgroundColor: cores.azul[50]
                        }}
                      >
                        <div className="font-medium" style={{ color: cores.azul[800] }}>{jogo.tipo}</div>
                        {jogo.adversario && (
                          <div className="text-sm" style={{ color: cores.gray[600] }}>
                            vs {jogo.adversario}
                          </div>
                        )}
                        <div className="text-sm" style={{ color: cores.gray[500] }}>
                          {new Date(jogo.data).toLocaleDateString('pt-BR')} às {jogo.horario}
                        </div>
                        <div className="text-sm" style={{ color: cores.gray[500] }}>{jogo.local}</div>
                      </div>
                    ))
                  }
                  {jogos.filter(jogo => jogo.categoria === currentUser.categoria).length === 0 && (
                    <p className="text-sm" style={{ color: cores.gray[500] }}>
                      Nenhum jogo agendado para sua categoria
                    </p>
                  )}
                </div>
              </div>

              {/* Rifas Disponíveis */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-opacity-10" style={{ borderColor: cores.verde[200] }}>
                <h3 
                  className="text-xl font-semibold mb-4 flex items-center gap-2"
                  style={{ color: cores.verde[800] }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  Rifas Disponíveis
                </h3>
                <div className="space-y-3">
                  {rifas
                    .filter(rifa => rifa.ativa)
                    .map(rifa => (
                      <div 
                        key={rifa.id} 
                        className="border rounded-xl p-3 transition-all duration-200 hover:shadow-md"
                        style={{ 
                          borderColor: cores.verde[200],
                          backgroundColor: cores.verde[50]
                        }}
                      >
                        <div className="font-medium" style={{ color: cores.verde[800] }}>{rifa.nome}</div>
                        <div className="text-sm" style={{ color: cores.gray[600] }}>{rifa.premio}</div>
                        <div 
                          className="text-lg font-bold"
                          style={{ color: cores.verde[600] }}
                        >
                          R$ {rifa.valor.toFixed(2)}
                        </div>
                        <button 
                          className="w-full mt-2 py-1 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                          style={{ 
                            backgroundColor: cores.verde[600], 
                            color: 'white' 
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = cores.verde[700];
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = cores.verde[600];
                          }}
                        >
                          Comprar Número
                        </button>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* Informações Úteis */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-opacity-10" style={{ borderColor: cores.roxo[200] }}>
                <h3 
                  className="text-xl font-semibold mb-4 flex items-center gap-2"
                  style={{ color: cores.roxo[800] }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Informações
                </h3>
                <div className="space-y-3">
                  <div 
                    className="border-l-4 pl-4 p-3 rounded-r-lg"
                    style={{ 
                      borderColor: cores.roxo[500],
                      backgroundColor: cores.roxo[50]
                    }}
                  >
                    <div className="font-medium" style={{ color: cores.roxo[800] }}>Horários de Treino</div>
                    <div className="text-sm" style={{ color: cores.gray[600] }}>
                      {currentUser.categoria.includes('Sub') 
                        ? 'Terças e Quintas: 15:00-17:00' 
                        : 'Terças e Quintas: 19:00-21:00'
                      }
                    </div>
                  </div>
                  <div 
                    className="border-l-4 pl-4 p-3 rounded-r-lg"
                    style={{ 
                      borderColor: cores.roxo[500],
                      backgroundColor: cores.roxo[50]
                    }}
                  >
                    <div className="font-medium" style={{ color: cores.roxo[800] }}>Local dos Treinos</div>
                    <div className="text-sm" style={{ color: cores.gray[600] }}>Campo do Jurema</div>
                  </div>
                  <div 
                    className="border-l-4 pl-4 p-3 rounded-r-lg"
                    style={{ 
                      borderColor: cores.roxo[500],
                      backgroundColor: cores.roxo[50]
                    }}
                  >
                    <div className="font-medium" style={{ color: cores.roxo[800] }}>Contato</div>
                    <div className="text-sm" style={{ color: cores.gray[600] }}>(11) 99999-0000</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 🎨 ÁREA DO ADMINISTRADOR COM NOVA PALETA
  if (currentView === 'admin') {
    return (
      <div className="min-h-screen" style={{ backgroundColor: cores.gray[50] }}>
        {/* Header */}
        <div 
          className="text-white p-4 shadow-lg"
          style={{ 
            background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)` 
          }}
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src="assets/QhAL9K6oDIcvbeFFc9ksg.png" 
                  alt="Logo" 
                  className="w-10 h-10 object-contain"
                />
                <div 
                  className="absolute -inset-1 rounded-full opacity-20"
                  style={{ backgroundColor: cores.azul[200] }}
                ></div>
              </div>
              <div>
                <h1 className="text-xl font-bold">Esporte Clube Jurema</h1>
                <p className="text-sm opacity-90">Painel Administrativo</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleAdminProfile}
                className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                style={{ 
                  backgroundColor: cores.azul[700],
                  color: 'white'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = cores.azul[800];
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = cores.azul[700];
                }}
              >
                {currentUser.nome} (Admin)
              </button>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                style={{ 
                  backgroundColor: cores.vermelho[600],
                  color: 'white'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = cores.vermelho[700];
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = cores.vermelho[600];
                }}
              >
                Sair
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b shadow-sm" style={{ borderColor: cores.gray[200] }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex overflow-x-auto">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: '📊' },
                { id: 'equipes', label: 'Equipes', icon: '👥' },
                { id: 'eventos', label: 'Eventos', icon: '📅' },
                { id: 'rifas', label: 'Rifas', icon: '🎲' },
                { id: 'chat', label: 'Chat', icon: '💬' },
                { id: 'relatorios', label: 'Relatórios', icon: '📋' }
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id)}
                  className={`px-6 py-3 font-medium whitespace-nowrap transition-all duration-200 border-b-2 ${
                    adminTab === tab.id 
                      ? 'text-white shadow-sm' 
                      : 'hover:opacity-80'
                  }`}
                  style={{
                    borderBottomColor: adminTab === tab.id ? cores.azul[500] : 'transparent',
                    backgroundColor: adminTab === tab.id ? cores.azul[500] : 'transparent',
                    color: adminTab === tab.id ? 'white' : cores.gray[600]
                  }}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dashboard */}
        {adminTab === 'dashboard' && (
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              <h2 
                className="text-2xl font-bold mb-6"
                style={{ color: cores.gray[800] }}
              >
                Dashboard
              </h2>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div 
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl"
                  style={{ borderColor: cores.azul[500] }}
                >
                  <div 
                    className="text-3xl font-bold"
                    style={{ color: cores.azul[600] }}
                  >
                    {usuarios.atletas.length}
                  </div>
                  <div style={{ color: cores.gray[600] }}>Total de Atletas</div>
                </div>
                <div 
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl"
                  style={{ borderColor: cores.verde[500] }}
                >
                  <div 
                    className="text-3xl font-bold"
                    style={{ color: cores.verde[600] }}
                  >
                    {usuarios.atletas.filter(a => calcularIdade(a.dataNascimento) < 18).length}
                  </div>
                  <div style={{ color: cores.gray[600] }}>Atletas Menores</div>
                </div>
                <div 
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl"
                  style={{ borderColor: cores.roxo[500] }}
                >
                  <div 
                    className="text-3xl font-bold"
                    style={{ color: cores.roxo[600] }}
                  >
                    {jogos.length}
                  </div>
                  <div style={{ color: cores.gray[600] }}>Jogos Agendados</div>
                </div>
                <div 
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl"
                  style={{ borderColor: cores.laranja[500] }}
                >
                  <div 
                    className="text-3xl font-bold"
                    style={{ color: cores.laranja[600] }}
                  >
                    {rifas.filter(r => r.ativa).length}
                  </div>
                  <div style={{ color: cores.gray[600] }}>Rifas Ativas</div>
                </div>
              </div>

              {/* Atletas Table */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div 
                  className="p-6 border-b"
                  style={{ 
                    backgroundColor: cores.gray[50], 
                    borderColor: cores.gray[200] 
                  }}
                >
                  <h3 
                    className="text-xl font-semibold"
                    style={{ color: cores.gray[800] }}
                  >
                    Atletas Cadastrados
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead style={{ backgroundColor: cores.gray[50] }}>
                      <tr>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Nome
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          CPF
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Categoria
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Modalidade
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Responsável
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {usuarios.atletas.map((atleta, index) => (
                        <tr 
                          key={atleta.id} 
                          className="border-b transition-colors duration-150 hover:bg-opacity-50"
                          style={{ 
                            borderColor: cores.gray[200],
                            backgroundColor: index % 2 === 0 ? 'transparent' : cores.gray[25]
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = cores.gray[50];
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'transparent' : cores.gray[25];
                          }}
                        >
                          <td className="p-4" style={{ color: cores.gray[800] }}>{atleta.nome}</td>
                          <td className="p-4" style={{ color: cores.gray[600] }}>{atleta.cpf}</td>
                          <td className="p-4">
                            <span 
                              className="px-2 py-1 rounded text-sm font-medium"
                              style={{ 
                                backgroundColor: cores.azul[100], 
                                color: cores.azul[800] 
                              }}
                            >
                              {atleta.categoria}
                            </span>
                          </td>
                          <td className="p-4" style={{ color: cores.gray[600] }}>{atleta.modalidade}</td>
                          <td className="p-4" style={{ color: cores.gray[600] }}>{atleta.responsavel || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Equipes */}
        {adminTab === 'equipes' && (
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 
                  className="text-2xl font-bold"
                  style={{ color: cores.gray[800] }}
                >
                  Gerenciar Equipes
                </h2>
                <button 
                  onClick={() => setShowNovaEquipe(true)}
                  className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2"
                  style={{ 
                    backgroundColor: cores.azul[600], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.azul[700];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.azul[600];
                  }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Nova Equipe
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {equipes.map(equipe => (
                  <div 
                    key={equipe.id} 
                    className="bg-white rounded-xl shadow-lg p-6 transition-all duration-200 hover:shadow-xl border border-opacity-20"
                    style={{ borderColor: cores.gray[200] }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 
                        className="text-xl font-semibold"
                        style={{ color: cores.gray[800] }}
                      >
                        {equipe.nome}
                      </h3>
                      <span 
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          equipe.ativa 
                            ? `text-white` 
                            : `text-white`
                        }`}
                        style={{
                          backgroundColor: equipe.ativa ? cores.verde[500] : cores.vermelho[500]
                        }}
                      >
                        {equipe.ativa ? 'Ativa' : 'Inativa'}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div><strong>Categoria:</strong> {equipe.categoria}</div>
                      <div><strong>Gênero:</strong> {equipe.genero}</div>
                      <div><strong>Modalidade:</strong> {equipe.modalidade}</div>
                      <div><strong>Técnico:</strong> {equipe.tecnico}</div>
                      <div><strong>Atletas:</strong> {equipe.atletas.length}</div>
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <button 
                        className="flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                        style={{ 
                          backgroundColor: cores.azul[600], 
                          color: 'white' 
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.azul[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.azul[600];
                        }}
                      >
                        Editar
                      </button>
                      <button 
                        className="flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                        style={{ 
                          backgroundColor: cores.verde[600], 
                          color: 'white' 
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.verde[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.verde[600];
                        }}
                      >
                        Ver Atletas
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Eventos */}
        {adminTab === 'eventos' && (
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 
                  className="text-2xl font-bold"
                  style={{ color: cores.gray[800] }}
                >
                  Gerenciar Eventos
                </h2>
                
                <button 
                  onClick={() => setShowNovoEvento(true)}
                  className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2"
                  style={{ 
                    backgroundColor: cores.verde[600], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.verde[700];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.verde[600];
                  }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Novo Evento
                </button>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead style={{ backgroundColor: cores.gray[50] }}>
                      <tr>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Evento
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Data/Hora
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Local
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Tipo
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Status
                        </th>
                        <th 
                          className="text-left p-4 font-semibold"
                          style={{ color: cores.gray[700] }}
                        >
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {eventos.map((evento, index) => (
                        <tr 
                          key={evento.id} 
                          className="border-b transition-colors duration-150"
                          style={{ 
                            borderColor: cores.gray[200],
                            backgroundColor: index % 2 === 0 ? 'transparent' : cores.gray[25]
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = cores.gray[50];
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'transparent' : cores.gray[25];
                          }}
                        >
                          <td className="p-4">
                            <div>
                              <div 
                                className="font-medium"
                                style={{ color: cores.gray[800] }}
                              >
                                {evento.titulo}
                              </div>
                              <div 
                                className="text-sm"
                                style={{ color: cores.gray[600] }}
                              >
                                {evento.descricao}
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <div style={{ color: cores.gray[800] }}>
                              {new Date(evento.data).toLocaleDateString('pt-BR')}
                            </div>
                            <div 
                              className="text-sm"
                              style={{ color: cores.gray[600] }}
                            >
                              {evento.horario}
                            </div>
                          </td>
                          <td className="p-4" style={{ color: cores.gray[600] }}>{evento.local}</td>
                          <td className="p-4">
                            <span 
                              className="px-2 py-1 rounded text-xs font-bold text-white"
                              style={{
                                backgroundColor: evento.tipo === 'Campeonato' 
                                  ? cores.azul[500] 
                                  : cores.gray[500]
                              }}
                            >
                              {evento.tipo}
                            </span>
                          </td>
                          <td className="p-4">
                            <span 
                              className="px-2 py-1 rounded text-xs font-bold text-white"
                              style={{
                                backgroundColor: evento.status === 'Confirmado' 
                                  ? cores.verde[500] 
                                  : cores.laranja[500]
                              }}
                            >
                              {evento.status}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              <button 
                                className="px-3 py-1 rounded text-sm transition-all duration-200 font-medium text-white shadow-sm hover:shadow-md"
                                style={{ backgroundColor: cores.azul[600] }}
                                onMouseEnter={(e) => {
                                  e.target.style.backgroundColor = cores.azul[700];
                                }}
                                onMouseLeave={(e) => {
                                  e.target.style.backgroundColor = cores.azul[600];
                                }}
                              >
                                Editar
                              </button>
                              <button 
                                className="px-3 py-1 rounded text-sm transition-all duration-200 font-medium text-white shadow-sm hover:shadow-md"
                                style={{ backgroundColor: cores.vermelho[600] }}
                                onMouseEnter={(e) => {
                                  e.target.style.backgroundColor = cores.vermelho[700];
                                }}
                                onMouseLeave={(e) => {
                                  e.target.style.backgroundColor = cores.vermelho[600];
                                }}
                              >
                                Excluir
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal Novo Evento */}
        {showNovoEvento && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center" style={{ zIndex: 50000 }}>
            <div 
              className="bg-white rounded-2xl w-full max-w-2xl max-h-90vh overflow-y-auto shadow-2xl"
              style={{ border: `2px solid ${cores.verde[200]}` }}
            >
              {/* Header */}
              <div 
                className="text-white p-6 rounded-t-2xl"
                style={{ 
                  background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)` 
                }}
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">✅ Cadastrar Novo Evento</h2>
                  <button 
                    onClick={() => setShowNovoEvento(false)}
                    className="text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="opacity-90 mt-2">Preencha os dados do novo evento</p>
              </div>

              {/* Conteúdo */}
              <div className="p-6 space-y-6">
                {/* Informações Básicas */}
                <div 
                  className="p-4 rounded-xl border"
                  style={{ 
                    backgroundColor: cores.verde[50], 
                    borderColor: cores.verde[200] 
                  }}
                >
                  <h3 
                    className="font-semibold mb-3"
                    style={{ color: cores.verde[800] }}
                  >
                    Informações do Evento
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Título do Evento *
                      </label>
                      <input 
                        type="text" 
                        value={novoEvento.titulo}
                        onChange={(e) => setNovoEvento({...novoEvento, titulo: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        placeholder="Ex: Treino Sub-15, Campeonato Municipal"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.verde[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Tipo de Evento *
                      </label>
                      <select 
                        value={novoEvento.tipo}
                        onChange={(e) => setNovoEvento({...novoEvento, tipo: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.verde[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="Treino">Treino</option>
                        <option value="Jogo">Jogo</option>
                        <option value="Amistoso">Amistoso</option>
                      </select>
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Data *
                      </label>
                      <input 
                        type="date" 
                        value={novoEvento.data}
                        onChange={(e) => setNovoEvento({...novoEvento, data: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.verde[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Horário *
                      </label>
                      <input 
                        type="time" 
                        value={novoEvento.horario}
                        onChange={(e) => setNovoEvento({...novoEvento, horario: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.verde[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Local *
                      </label>
                      <input 
                        type="text" 
                        value={novoEvento.local}
                        onChange={(e) => setNovoEvento({...novoEvento, local: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        placeholder="Ex: Campo do Jurema, Estádio Municipal"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.verde[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Status
                      </label>
                      <select 
                        value={novoEvento.status}
                        onChange={(e) => setNovoEvento({...novoEvento, status: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.verde[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="Agendado">Agendado</option>
                        <option value="Confirmado">Confirmado</option>
                        <option value="Cancelado">Cancelado</option>
                        <option value="Adiado">Adiado</option>
                      </select>
                    </div>

                  </div>
                </div>

                {/* Campos específicos para jogos e amistosos */}
                {(novoEvento.tipo === 'Jogo' || novoEvento.tipo === 'Amistoso') && (
                  <div 
                    className="p-4 rounded-xl border"
                    style={{ 
                      backgroundColor: cores.vermelho[50], 
                      borderColor: cores.vermelho[200] 
                    }}
                  >
                    <h4 
                      className="font-semibold mb-3"
                      style={{ color: cores.vermelho[800] }}
                    >
                      {novoEvento.tipo === 'Jogo' ? 'Informações da Partida' : 'Informações do Amistoso'}
                    </h4>
                    {/* Layout otimizado: Time Adversário e Logo na mesma linha para Amistosos */}
                    {novoEvento.tipo === 'Amistoso' ? (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-end">
                        {/* Campo Time Adversário - ocupa 2 colunas */}
                        <div className="lg:col-span-2">
                          <label 
                            className="block text-sm font-medium mb-1"
                            style={{ color: cores.gray[700] }}
                          >
                            Time Adversário *
                          </label>
                          <input 
                            type="text" 
                            value={novoEvento.timeRival}
                            onChange={(e) => setNovoEvento({...novoEvento, timeRival: e.target.value})}
                            className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                            placeholder="Ex: Atlético Unidos, Santos FC"
                            style={{ borderColor: cores.gray[300] }}
                            onFocus={(e) => {
                              e.target.style.borderColor = cores.vermelho[500];
                              e.target.style.boxShadow = `0 0 0 3px ${cores.vermelho[100]}`;
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = cores.gray[300];
                              e.target.style.boxShadow = 'none';
                            }}
                          />
                        </div>
                        
                        {/* Upload do Logo - ocupa 1 coluna */}
                        <div>
                          <label 
                            className="block text-sm font-medium mb-1"
                            style={{ color: cores.gray[700] }}
                          >
                            Logo do Time Rival
                          </label>
                          <div className="flex items-center gap-2">
                            <input 
                              type="file"
                              accept="image/*"
                              onChange={handleLogoRivalUpload}
                              className="hidden"
                              id="logoRival"
                            />
                            <label 
                              htmlFor="logoRival"
                              className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 bg-white border-2 border-dashed rounded-lg p-3 text-center transition-all duration-200 hover:border-opacity-80"
                              style={{ 
                                borderColor: cores.gray[300],
                                minHeight: '52px'
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.borderColor = cores.vermelho[400];
                                e.target.style.backgroundColor = cores.vermelho[50];
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.borderColor = cores.gray[300];
                                e.target.style.backgroundColor = 'white';
                              }}
                            >
                              <svg 
                                className="w-5 h-5"
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                                style={{ color: cores.gray[400] }}
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                              </svg>
                              <span 
                                className="text-xs font-medium"
                                style={{ color: cores.gray[700] }}
                              >
                                Carregar
                              </span>
                            </label>
                            
                            {novoEvento.logoRivalPreview && (
                              <div className="relative">
                                <img 
                                  src={novoEvento.logoRivalPreview} 
                                  alt="Logo do rival" 
                                  className="w-12 h-12 object-contain bg-white rounded-lg p-1"
                                  style={{ border: `1px solid ${cores.gray[200]}` }}
                                />
                                <button
                                  type="button"
                                  onClick={removeLogoRival}
                                  className="absolute -top-1 -right-1 rounded-full p-1 transition-colors duration-200"
                                  style={{ 
                                    backgroundColor: cores.vermelho[500],
                                    color: 'white'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = cores.vermelho[600];
                                  }}
                                  onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = cores.vermelho[500];
                                  }}
                                >
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </div>
                            )}
                          </div>
                          <p 
                            className="text-xs mt-1"
                            style={{ color: cores.gray[500] }}
                          >
                            PNG/JPG até 2MB
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* Layout original para Jogos */
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label 
                              className="block text-sm font-medium mb-1"
                              style={{ color: cores.gray[700] }}
                            >
                              Time Adversário *
                            </label>
                            <input 
                              type="text" 
                              value={novoEvento.timeRival}
                              onChange={(e) => setNovoEvento({...novoEvento, timeRival: e.target.value})}
                              className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                              placeholder="Ex: Atlético Unidos, Santos FC"
                              style={{ borderColor: cores.gray[300] }}
                              onFocus={(e) => {
                                e.target.style.borderColor = cores.vermelho[500];
                                e.target.style.boxShadow = `0 0 0 3px ${cores.vermelho[100]}`;
                              }}
                              onBlur={(e) => {
                                e.target.style.borderColor = cores.gray[300];
                                e.target.style.boxShadow = 'none';
                              }}
                            />
                          </div>
                          <div>
                            <label 
                              className="block text-sm font-medium mb-1"
                              style={{ color: cores.gray[700] }}
                            >
                              Campeonato
                            </label>
                            <input 
                              type="text" 
                              value={novoEvento.campeonato}
                              onChange={(e) => setNovoEvento({...novoEvento, campeonato: e.target.value})}
                              className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                              placeholder="Ex: Municipal, Estadual"
                              style={{ borderColor: cores.gray[300] }}
                              onFocus={(e) => {
                                e.target.style.borderColor = cores.vermelho[500];
                                e.target.style.boxShadow = `0 0 0 3px ${cores.vermelho[100]}`;
                              }}
                              onBlur={(e) => {
                                e.target.style.borderColor = cores.gray[300];
                                e.target.style.boxShadow = 'none';
                              }}
                            />
                          </div>
                        </div>
                        
                        {/* Upload do Logo do Rival para Jogos */}
                        <div className="mt-4">
                          <label 
                            className="block text-sm font-medium mb-2"
                            style={{ color: cores.gray[700] }}
                          >
                            Logo do Time Rival
                          </label>
                            <div className="flex-1">
                              <input 
                                type="file"
                                accept="image/*"
                                onChange={handleLogoRivalUpload}
                                className="hidden"
                                id="logoRivalJogo"
                              />
                              <label 
                                htmlFor="logoRivalJogo"
                                className="cursor-pointer inline-flex items-center gap-2 bg-white border-2 border-dashed rounded-lg p-4 text-center transition-all duration-200 hover:border-opacity-80"
                                style={{ 
                                  borderColor: cores.gray[300]
                                }}
                                onMouseEnter={(e) => {
                                  e.target.style.borderColor = cores.vermelho[400];
                                  e.target.style.backgroundColor = cores.vermelho[50];
                                }}
                                onMouseLeave={(e) => {
                                  e.target.style.borderColor = cores.gray[300];
                                  e.target.style.backgroundColor = 'white';
                                }}
                              >
                                <svg 
                                  className="w-6 h-6"
                                  fill="none" 
                                  stroke="currentColor" 
                                  viewBox="0 0 24 24"
                                  style={{ color: cores.gray[400] }}
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <div>
                                  <div 
                                    className="text-sm font-medium"
                                    style={{ color: cores.gray[700] }}
                                  >
                                    Clique para fazer upload
                                  </div>
                                  <div 
                                    className="text-xs"
                                    style={{ color: cores.gray[500] }}
                                  >
                                    PNG, JPG até 2MB
                                  </div>
                                </div>
                              </label>
                            </div>
                            
                            {novoEvento.logoRivalPreview && (
                              <div className="relative">
                                <img 
                                  src={novoEvento.logoRivalPreview} 
                                  alt="Logo do rival" 
                                  className="w-16 h-16 object-contain bg-white rounded-lg p-1"
                                  style={{ border: `1px solid ${cores.gray[200]}` }}
                                />
                                <button
                                  type="button"
                                  onClick={removeLogoRival}
                                  className="absolute -top-2 -right-2 rounded-full p-1 transition-colors duration-200"
                                  style={{ 
                                    backgroundColor: cores.vermelho[500],
                                    color: 'white'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = cores.vermelho[600];
                                  }}
                                  onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = cores.vermelho[500];
                                  }}
                                >
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </div>
                            )}
                          </div>
                          <p 
                            className="text-xs mt-1"
                            style={{ color: cores.gray[500] }}
                          >
                            O logo será exibido nas fichas e relatórios do jogo
                          </p>
                          </div>
                          <p 
                            className="text-xs mt-1"
                            style={{ color: cores.gray[500] }}
                          >
                            O logo será exibido nas fichas e relatórios do jogo
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                )}
                  </div>
                )}

                {/* Preview */}
                {novoEvento.titulo && (
                  <div 
                    className="p-4 rounded-xl border-l-4"
                    style={{ 
                      backgroundColor: cores.gray[50],
                      borderColor: cores.verde[500]
                    }}
                  >
                    <h4 
                      className="font-semibold mb-2"
                      style={{ color: cores.gray[800] }}
                    >
                      Preview do Evento
                    </h4>
                    <div className="flex items-start gap-4">
                      <div className="flex-1 text-sm space-y-1">
                        <div><strong>Título:</strong> {novoEvento.titulo}</div>
                        <div><strong>Tipo:</strong> {novoEvento.tipo}</div>
                        {novoEvento.data && <div><strong>Data:</strong> {new Date(novoEvento.data).toLocaleDateString('pt-BR')}</div>}
                        {novoEvento.horario && <div><strong>Horário:</strong> {novoEvento.horario}</div>}
                        {novoEvento.local && <div><strong>Local:</strong> {novoEvento.local}</div>}
                        {novoEvento.timeRival && (
                          <div className="flex items-center gap-2">
                            <strong>Adversário:</strong> 
                            <span>{novoEvento.timeRival}</span>
                            {novoEvento.logoRivalPreview && (
                              <img 
                                src={novoEvento.logoRivalPreview} 
                                alt="Logo rival" 
                                className="w-6 h-6 object-contain bg-white rounded p-0.5"
                                style={{ border: `1px solid ${cores.gray[200]}` }}
                              />
                            )}
                          </div>
                        )}
                      </div>
                      
                      {/* Logo do clube (fixo) */}
                      <div className="flex flex-col items-center gap-2">
                        <img 
                          src="assets/QhAL9K6oDIcvbeFFc9ksg.png" 
                          alt="Clube Jurema" 
                          className="w-12 h-12 object-contain"
                        />
                        {(novoEvento.tipo === 'Jogo' || novoEvento.tipo === 'Amistoso') && novoEvento.timeRival && (
                          <>
                            <div 
                              className="text-xs font-medium"
                              style={{ color: cores.gray[500] }}
                            >
                              VS
                            </div>
                            {novoEvento.logoRivalPreview ? (
                              <img 
                                src={novoEvento.logoRivalPreview} 
                                alt="Logo rival" 
                                className="w-12 h-12 object-contain bg-white rounded p-1"
                                style={{ border: `1px solid ${cores.gray[200]}` }}
                              />
                            ) : (
                              <div 
                                className="w-12 h-12 rounded flex items-center justify-center"
                                style={{ 
                                  backgroundColor: cores.gray[200],
                                  border: `1px solid ${cores.gray[300]}`
                                }}
                              >
                                <svg 
                                  className="w-6 h-6"
                                  fill="none" 
                                  stroke="currentColor" 
                                  viewBox="0 0 24 24"
                                  style={{ color: cores.gray[400] }}
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Botões */}
              <div 
                className="flex gap-3 p-6 border-t"
                style={{ borderColor: cores.gray[200] }}
              >
                <button 
                  onClick={() => setShowNovoEvento(false)}
                  className="flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  style={{ 
                    backgroundColor: cores.gray[500], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.gray[600];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.gray[500];
                  }}
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleCadastrarEvento}
                  className="flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  style={{ 
                    backgroundColor: cores.verde[600], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.verde[700];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.verde[600];
                  }}
                >
                  Cadastrar Evento
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Nova Equipe */}
        {showNovaEquipe && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center" style={{ zIndex: 50000 }}>
            <div 
              className="bg-white rounded-2xl w-full max-w-2xl max-h-90vh overflow-y-auto shadow-2xl"
              style={{ border: `2px solid ${cores.azul[200]}` }}
            >
              {/* Header */}
              <div 
                className="text-white p-6 rounded-t-2xl"
                style={{ 
                  background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)` 
                }}
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">👥 Cadastrar Nova Equipe</h2>
                  <button 
                    onClick={() => setShowNovaEquipe(false)}
                    className="text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="opacity-90 mt-2">Crie uma nova equipe para organizar seus atletas</p>
              </div>

              {/* Conteúdo */}
              <div className="p-6 space-y-6">
                {/* Informações Básicas da Equipe */}
                <div 
                  className="p-4 rounded-xl border"
                  style={{ 
                    backgroundColor: cores.azul[50], 
                    borderColor: cores.azul[200] 
                  }}
                >
                  <h3 
                    className="font-semibold mb-3"
                    style={{ color: cores.azul[800] }}
                  >
                    Informações da Equipe
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Nome da Equipe *
                      </label>
                      <input 
                        type="text" 
                        value={novaEquipe.nome}
                        onChange={(e) => setNovaEquipe({...novaEquipe, nome: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        placeholder="Ex: Sub-15 Masculino, Veterano FC"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Categoria *
                      </label>
                      <select 
                        value={novaEquipe.categoria}
                        onChange={(e) => setNovaEquipe({...novaEquipe, categoria: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="Sub-11">Sub-11</option>
                        <option value="Sub-12">Sub-12</option>
                        <option value="Sub-13">Sub-13</option>
                        <option value="Sub-14">Sub-14</option>
                        <option value="Sub-15">Sub-15</option>
                        <option value="Sub-16">Sub-16</option>
                        <option value="Sub-17">Sub-17</option>
                        <option value="Amador">Amador</option>
                        <option value="Veterano">Veterano</option>
                        <option value="Master">Master</option>
                        <option value="HiperMaster">HiperMaster</option>
                      </select>
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Gênero *
                      </label>
                      <select 
                        value={novaEquipe.genero}
                        onChange={(e) => setNovaEquipe({...novaEquipe, genero: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="Masculino">Masculino</option>
                        <option value="Feminino">Feminino</option>
                        <option value="Misto">Misto</option>
                      </select>
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Modalidade *
                      </label>
                      <select 
                        value={novaEquipe.modalidade}
                        onChange={(e) => setNovaEquipe({...novaEquipe, modalidade: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="Futebol de Campo">Futebol de Campo</option>
                        <option value="Futsal">Futsal</option>
                        <option value="Voleibol">Voleibol</option>
                        <option value="Basquetebol">Basquetebol</option>
                        <option value="Handebol">Handebol</option>
                        <option value="Tênis de Mesa">Tênis de Mesa</option>
                        <option value="Natação">Natação</option>
                        <option value="Atletismo">Atletismo</option>
                      </select>
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Técnico Responsável *
                      </label>
                      <input 
                        type="text" 
                        value={novaEquipe.tecnico}
                        onChange={(e) => setNovaEquipe({...novaEquipe, tecnico: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        placeholder="Nome do técnico"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Status
                      </label>
                      <select 
                        value={novaEquipe.ativa ? 'ativa' : 'inativa'}
                        onChange={(e) => setNovaEquipe({...novaEquipe, ativa: e.target.value === 'ativa'})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        <option value="ativa">Ativa</option>
                        <option value="inativa">Inativa</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label 
                        className="block text-sm font-medium mb-1"
                        style={{ color: cores.gray[700] }}
                      >
                        Observações
                      </label>
                      <textarea 
                        value={novaEquipe.observacoes}
                        onChange={(e) => setNovaEquipe({...novaEquipe, observacoes: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        rows="3"
                        placeholder="Observações sobre a equipe, objetivos, etc..."
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Seleção de Atletas */}
                <div 
                  className="p-4 rounded-xl border"
                  style={{ 
                    backgroundColor: cores.verde[50], 
                    borderColor: cores.verde[200] 
                  }}
                >
                  <h3 
                    className="font-semibold mb-3"
                    style={{ color: cores.verde[800] }}
                  >
                    Atletas da Equipe
                  </h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {usuarios.atletas
                      .filter(atleta => atleta.categoria === novaEquipe.categoria)
                      .map(atleta => (
                        <label 
                          key={atleta.id}
                          className="flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-opacity-80"
                          style={{ backgroundColor: cores.verde[100] }}
                        >
                          <input 
                            type="checkbox"
                            checked={novaEquipe.atletasSelecionados.includes(atleta.cpf)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNovaEquipe({
                                  ...novaEquipe, 
                                  atletasSelecionados: [...novaEquipe.atletasSelecionados, atleta.cpf]
                                });
                              } else {
                                setNovaEquipe({
                                  ...novaEquipe, 
                                  atletasSelecionados: novaEquipe.atletasSelecionados.filter(cpf => cpf !== atleta.cpf)
                                });
                              }
                            }}
                            className="w-4 h-4 rounded"
                            style={{ accentColor: cores.verde[600] }}
                          />
                          <div className="flex-1">
                            <div 
                              className="font-medium"
                              style={{ color: cores.verde[800] }}
                            >
                              {atleta.nome}
                            </div>
                            <div 
                              className="text-sm"
                              style={{ color: cores.gray[600] }}
                            >
                              {atleta.modalidade} • {atleta.categoria}
                            </div>
                          </div>
                        </label>
                      ))
                    }
                    {usuarios.atletas.filter(atleta => atleta.categoria === novaEquipe.categoria).length === 0 && (
                      <p 
                        className="text-sm text-center py-4"
                        style={{ color: cores.gray[500] }}
                      >
                        Nenhum atleta encontrado para a categoria {novaEquipe.categoria}
                      </p>
                    )}
                  </div>
                  <div 
                    className="text-sm mt-2"
                    style={{ color: cores.verde[600] }}
                  >
                    {novaEquipe.atletasSelecionados.length} atleta(s) selecionado(s)
                  </div>
                </div>

                {/* Preview da Equipe */}
                {novaEquipe.nome && (
                  <div 
                    className="p-4 rounded-xl border-l-4"
                    style={{ 
                      backgroundColor: cores.gray[50],
                      borderColor: cores.azul[500]
                    }}
                  >
                    <h4 
                      className="font-semibold mb-2"
                      style={{ color: cores.gray[800] }}
                    >
                      Preview da Equipe
                    </h4>
                    <div className="text-sm space-y-1">
                      <div><strong>Nome:</strong> {novaEquipe.nome}</div>
                      <div><strong>Categoria:</strong> {novaEquipe.categoria}</div>
                      <div><strong>Gênero:</strong> {novaEquipe.genero}</div>
                      <div><strong>Modalidade:</strong> {novaEquipe.modalidade}</div>
                      <div><strong>Técnico:</strong> {novaEquipe.tecnico}</div>
                      <div><strong>Status:</strong> {novaEquipe.ativa ? 'Ativa' : 'Inativa'}</div>
                      <div><strong>Atletas:</strong> {novaEquipe.atletasSelecionados.length}</div>
                      {novaEquipe.observacoes && (
                        <div><strong>Observações:</strong> {novaEquipe.observacoes}</div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Botões */}
              <div 
                className="flex gap-3 p-6 border-t"
                style={{ borderColor: cores.gray[200] }}
              >
                <button 
                  onClick={() => setShowNovaEquipe(false)}
                  className="flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  style={{ 
                    backgroundColor: cores.gray[500], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.gray[600];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.gray[500];
                  }}
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleCadastrarEquipe}
                  className="flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  style={{ 
                    backgroundColor: cores.azul[600], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.azul[700];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.azul[600];
                  }}
                >
                  Cadastrar Equipe
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Rifas */}
        {adminTab === 'rifas' && (
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 
                  className="text-2xl font-bold"
                  style={{ color: cores.gray[800] }}
                >
                  Gerenciar Rifas
                </h2>
                <button 
                  className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  style={{ 
                    backgroundColor: cores.roxo[600], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.roxo[700];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.roxo[600];
                  }}
                >
                  + Nova Rifa
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {rifasAdmin.map(rifa => (
                  <div 
                    key={rifa.id} 
                    className="bg-white rounded-xl shadow-lg p-6 transition-all duration-200 hover:shadow-xl border border-opacity-20"
                    style={{ borderColor: cores.gray[200] }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 
                        className="text-xl font-semibold"
                        style={{ color: cores.gray[800] }}
                      >
                        {rifa.nome}
                      </h3>
                      <span 
                        className="px-2 py-1 rounded text-xs font-bold text-white"
                        style={{
                          backgroundColor: rifa.ativa ? cores.verde[500] : cores.vermelho[500]
                        }}
                      >
                        {rifa.ativa ? 'Ativa' : 'Encerrada'}
                      </span>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div style={{ color: cores.gray[600] }}>{rifa.descricao}</div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><strong>Prêmio:</strong> {rifa.premio}</div>
                        <div><strong>Valor:</strong> R$ {rifa.valor.toFixed(2)}</div>
                        <div><strong>Total Números:</strong> {rifa.totalNumeros}</div>
                        <div><strong>Vendidos:</strong> {rifa.numerosVendidos.length}</div>
                        <div><strong>Data Sorteio:</strong> {new Date(rifa.dataSorteio).toLocaleDateString('pt-BR')}</div>
                        <div><strong>Organizador:</strong> {rifa.organizador}</div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div 
                        className="flex justify-between text-sm mb-1"
                        style={{ color: cores.gray[600] }}
                      >
                        <span>Progresso de vendas</span>
                        <span>{Math.round((rifa.numerosVendidos.length / rifa.totalNumeros) * 100)}%</span>
                      </div>
                      <div 
                        className="w-full rounded-full h-2"
                        style={{ backgroundColor: cores.gray[200] }}
                      >
                        <div 
                          className="h-2 rounded-full transition-all duration-500" 
                          style={{ 
                            backgroundColor: cores.verde[600],
                            width: `${(rifa.numerosVendidos.length / rifa.totalNumeros) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        className="flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                        style={{ backgroundColor: cores.azul[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.azul[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.azul[600];
                        }}
                      >
                        Ver Números
                      </button>
                      <button 
                        className="flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                        style={{ backgroundColor: cores.verde[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.verde[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.verde[600];
                        }}
                      >
                        Relatório
                      </button>
                      <button 
                        className="flex-1 py-2 px-3 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                        style={{ backgroundColor: cores.laranja[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.laranja[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.laranja[600];
                        }}
                      >
                        Sortear
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Chat */}
        {adminTab === 'chat' && (
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              <h2 
                className="text-2xl font-bold mb-6"
                style={{ color: cores.gray[800] }}
              >
                Central de Mensagens
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 bg-white rounded-xl shadow-lg">
                  <div 
                    className="p-4 border-b rounded-t-xl"
                    style={{ 
                      backgroundColor: cores.gray[50], 
                      borderColor: cores.gray[200] 
                    }}
                  >
                    <h3 
                      className="font-semibold"
                      style={{ color: cores.gray[800] }}
                    >
                      Conversas
                    </h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {mensagensChat.map(msg => (
                      <div 
                        key={msg.id} 
                        className="p-4 border-b cursor-pointer transition-all duration-200"
                        style={{ borderColor: cores.gray[200] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.gray[50];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'transparent';
                        }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div 
                            className="font-medium"
                            style={{ color: cores.gray[800] }}
                          >
                            {msg.usuario}
                          </div>
                          <span 
                            className="px-2 py-1 rounded text-xs font-medium"
                            style={{
                              backgroundColor: msg.respondida ? cores.verde[100] : cores.laranja[100],
                              color: msg.respondida ? cores.verde[800] : cores.laranja[800]
                            }}
                          >
                            {msg.respondida ? 'Respondida' : 'Pendente'}
                          </span>
                        </div>
                        <div 
                          className="text-sm mb-2"
                          style={{ color: cores.gray[600] }}
                        >
                          {msg.mensagem.length > 50 ? msg.mensagem.substring(0, 50) + '...' : msg.mensagem}
                        </div>
                        <div 
                          className="text-xs"
                          style={{ color: cores.gray[400] }}
                        >
                          {msg.timestamp}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="lg:col-span-2 bg-white rounded-xl shadow-lg">
                  <div 
                    className="p-4 border-b rounded-t-xl"
                    style={{ 
                      backgroundColor: cores.gray[50], 
                      borderColor: cores.gray[200] 
                    }}
                  >
                    <h3 
                      className="font-semibold"
                      style={{ color: cores.gray[800] }}
                    >
                      Mensagens Recentes
                    </h3>
                  </div>
                  
                  <div className="p-4 max-h-96 overflow-y-auto">
                    {mensagensChat.map(msg => (
                      <div 
                        key={msg.id} 
                        className="mb-4 p-3 rounded-lg"
                        style={{ backgroundColor: cores.gray[50] }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div 
                            className="font-medium"
                            style={{ color: cores.azul[600] }}
                          >
                            {msg.usuario}
                          </div>
                          <div 
                            className="text-xs"
                            style={{ color: cores.gray[500] }}
                          >
                            {msg.timestamp}
                          </div>
                        </div>
                        <div 
                          className="mb-2"
                          style={{ color: cores.gray[800] }}
                        >
                          {msg.mensagem}
                        </div>
                        {msg.respondida && msg.resposta && (
                          <div 
                            className="p-2 rounded mt-2 border-l-4"
                            style={{ 
                              backgroundColor: cores.azul[50],
                              borderColor: cores.azul[500]
                            }}
                          >
                            <div 
                              className="text-sm"
                              style={{ color: cores.azul[800] }}
                            >
                              <strong>Resposta do Admin:</strong> {msg.resposta}
                            </div>
                          </div>
                        )}
                        {!msg.respondida && (
                          <button 
                            className="px-3 py-1 rounded text-sm mt-2 transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                            style={{ backgroundColor: cores.azul[600] }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = cores.azul[700];
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor = cores.azul[600];
                            }}
                          >
                            Responder
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div 
                    className="p-4 border-t"
                    style={{ borderColor: cores.gray[200] }}
                  >
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        placeholder="Digite uma mensagem para todos os atletas..."
                        value={novaMensagem}
                        onChange={(e) => setNovaMensagem(e.target.value)}
                        className="flex-1 p-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      <button 
                        className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                        style={{ backgroundColor: cores.azul[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.azul[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.azul[600];
                        }}
                      >
                        Enviar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div 
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl"
                  style={{ borderColor: cores.azul[500] }}
                >
                  <div 
                    className="text-3xl font-bold"
                    style={{ color: cores.azul[600] }}
                  >
                    {mensagensChat.length}
                  </div>
                  <div style={{ color: cores.gray[600] }}>Total de Mensagens</div>
                </div>
                <div 
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl"
                  style={{ borderColor: cores.laranja[500] }}
                >
                  <div 
                    className="text-3xl font-bold"
                    style={{ color: cores.laranja[600] }}
                  >
                    {mensagensChat.filter(m => !m.respondida).length}
                  </div>
                  <div style={{ color: cores.gray[600] }}>Pendentes</div>
                </div>
                <div 
                  className="bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all duration-200 hover:shadow-xl"
                  style={{ borderColor: cores.verde[500] }}
                >
                  <div 
                    className="text-3xl font-bold"
                    style={{ color: cores.verde[600] }}
                  >
                    {mensagensChat.filter(m => m.respondida).length}
                  </div>
                  <div style={{ color: cores.gray[600] }}>Respondidas</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Relatórios */}
        {adminTab === 'relatorios' && (
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              <h2 
                className="text-2xl font-bold mb-6"
                style={{ color: cores.gray[800] }}
              >
                Relatórios
              </h2>
              
              <div className="bg-white rounded-xl shadow-lg">
                <div className="border-b" style={{ borderColor: cores.gray[200] }}>
                  <div className="flex">
                    {[
                      { id: 'carteirinhas', label: 'Impressão de Carteirinhas', icon: '🆔' },
                      { id: 'equipes', label: 'Lista de Equipes', icon: '👥' },
                      { id: 'fichas', label: 'Fichas de Atletas', icon: '📄' }
                    ].map(tab => (
                      <button 
                        key={tab.id}
                        onClick={() => setRelatorioTab(tab.id)}
                        className={`px-6 py-3 font-medium transition-all duration-200 ${
                          relatorioTab === tab.id 
                            ? 'border-b-2 text-white' 
                            : 'hover:opacity-80'
                        }`}
                        style={{
                          borderBottomColor: relatorioTab === tab.id ? cores.verde[500] : 'transparent',
                          backgroundColor: relatorioTab === tab.id ? cores.verde[500] : cores.gray[50],
                          color: relatorioTab === tab.id ? 'white' : cores.gray[600]
                        }}
                        onMouseEnter={(e) => {
                          if (relatorioTab !== tab.id) {
                            e.target.style.backgroundColor = cores.gray[100];
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (relatorioTab !== tab.id) {
                            e.target.style.backgroundColor = cores.gray[50];
                          }
                        }}
                      >
                        <span className="mr-2">{tab.icon}</span>
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  {relatorioTab === 'equipes' && (
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <h3 
                          className="text-xl font-semibold"
                          style={{ color: cores.gray[800] }}
                        >
                          👥 Lista de Equipes e Atletas
                        </h3>
                        <div className="flex gap-3">
                          <select 
                            className="px-4 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                            style={{ borderColor: cores.gray[300] }}
                            onFocus={(e) => {
                              e.target.style.borderColor = cores.azul[500];
                              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = cores.gray[300];
                              e.target.style.boxShadow = 'none';
                            }}
                          >
                            <option value="">Todas as equipes</option>
                            <option value="Sub-11">Sub-11</option>
                            <option value="Sub-12">Sub-12</option>
                            <option value="Sub-13">Sub-13</option>
                            <option value="Sub-14">Sub-14</option>
                            <option value="Sub-15">Sub-15</option>
                            <option value="Sub-16">Sub-16</option>
                            <option value="Sub-17">Sub-17</option>
                            <option value="Amador">Amador</option>
                            <option value="Veterano">Veterano</option>
                            <option value="Master">Master</option>
                            <option value="HiperMaster">HiperMaster</option>
                          </select>
                          <button 
                            onClick={() => setShowModalEquipes(true)}
                            className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2"
                            style={{ backgroundColor: cores.azul[600] }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = cores.azul[700];
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor = cores.azul[600];
                            }}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.543 7-1.275 4.057-5.065 7-9.543 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Visualizar e Imprimir
                          </button>
                        </div>
                      </div>

                      {/* Informações sobre seleção */}
                      <div 
                        className="p-4 rounded-xl border-l-4 mb-6"
                        style={{ 
                          backgroundColor: cores.azul[50],
                          borderColor: cores.azul[500]
                        }}
                      >
                        <h4 
                          className="font-semibold mb-2"
                          style={{ color: cores.azul[800] }}
                        >
                          📋 Como usar o sistema de relatórios de equipes
                        </h4>
                        <div 
                          className="text-sm space-y-1"
                          style={{ color: cores.gray[700] }}
                        >
                          <div>• <strong>Filtrar por categoria:</strong> Use o dropdown para visualizar apenas equipes de uma categoria específica</div>
                          <div>• <strong>Visualizar e selecionar:</strong> Clique no botão "Visualizar e Imprimir" para abrir o modal de seleção</div>
                          <div>• <strong>Impressão individual ou em lote:</strong> Selecione os relatórios desejados e imprima</div>
                          <div>• <strong>Relatório completo:</strong> Todas as listas incluem dados completos dos atletas de cada equipe</div>
                        </div>
                      </div>

                      {/* Resumo Geral */}
                      {equipes.filter(equipe => equipe.ativa).length > 0 && (
                        <div 
                          className="mt-8 p-6 rounded-xl border-l-4"
                          style={{ 
                            backgroundColor: cores.verde[50],
                            borderColor: cores.verde[500] 
                          }}
                        >
                          <h4 
                            className="text-lg font-semibold mb-4"
                            style={{ color: cores.verde[800] }}
                          >
                            📊 Resumo Geral das Equipes
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                            <div className="text-center">
                              <div 
                                className="text-2xl font-bold"
                                style={{ color: cores.verde[600] }}
                              >
                                {equipes.filter(equipe => equipe.ativa).length}
                              </div>
                              <div style={{ color: cores.gray[600] }}>Equipes Ativas</div>
                            </div>
                            <div className="text-center">
                              <div 
                                className="text-2xl font-bold"
                                style={{ color: cores.azul[600] }}
                              >
                                {equipes.filter(equipe => equipe.ativa).reduce((total, equipe) => total + equipe.atletas.length, 0)}
                              </div>
                              <div style={{ color: cores.gray[600] }}>Total de Atletas</div>
                            </div>
                            <div className="text-center">
                              <div 
                                className="text-2xl font-bold"
                                style={{ color: cores.roxo[600] }}
                              >
                                {[...new Set(equipes.filter(equipe => equipe.ativa).map(eq => eq.categoria))].length}
                              </div>
                              <div style={{ color: cores.gray[600] }}>Categorias</div>
                            </div>
                            <div className="text-center">
                              <div 
                                className="text-2xl font-bold"
                                style={{ color: cores.laranja[600] }}
                              >
                                {[...new Set(equipes.filter(equipe => equipe.ativa).map(eq => eq.modalidade))].length}
                              </div>
                              <div style={{ color: cores.gray[600] }}>Modalidades</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {relatorioTab === 'carteirinhas' && (
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <h3 
                          className="text-xl font-semibold"
                          style={{ color: cores.gray[800] }}
                        >
                          🆔 Impressão de Carteirinhas
                        </h3>
                        <div className="flex gap-3">
                          <select 
                            value={filtroCategoria}
                            onChange={(e) => setFiltroCategoria(e.target.value)}
                            className="px-4 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                            style={{ borderColor: cores.gray[300] }}
                            onFocus={(e) => {
                              e.target.style.borderColor = cores.verde[500];
                              e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = cores.gray[300];
                              e.target.style.boxShadow = 'none';
                            }}
                          >
                            <option value="">Todos os atletas</option>
                            <option value="Sub-11">Sub-11</option>
                            <option value="Sub-12">Sub-12</option>
                            <option value="Sub-13">Sub-13</option>
                            <option value="Sub-14">Sub-14</option>
                            <option value="Sub-15">Sub-15</option>
                            <option value="Sub-16">Sub-16</option>
                            <option value="Sub-17">Sub-17</option>
                            <option value="Amador">Amador</option>
                            <option value="Veterano">Veterano</option>
                            <option value="Master">Master</option>
                            <option value="HiperMaster">HiperMaster</option>
                          </select>
                          <button 
                            onClick={() => setShowModalCarteirinhas(true)}
                            className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2"
                            style={{ backgroundColor: cores.verde[600] }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = cores.verde[700];
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor = cores.verde[600];
                            }}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.543 7-1.275 4.057-5.065 7-9.543 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Visualizar e Imprimir
                          </button>
                        </div>
                      </div>

                      {/* Informações sobre seleção */}
                      <div 
                        className="p-4 rounded-xl border-l-4 mb-6"
                        style={{ 
                          backgroundColor: cores.verde[50],
                          borderColor: cores.verde[500]
                        }}
                      >
                        <h4 
                          className="font-semibold mb-2"
                          style={{ color: cores.verde[800] }}
                        >
                          📋 Como usar o sistema de carteirinhas
                        </h4>
                        <div 
                          className="text-sm space-y-1"
                          style={{ color: cores.gray[700] }}
                        >
                          <div>• <strong>Filtrar por categoria:</strong> Use o dropdown para visualizar apenas atletas de uma categoria específica</div>
                          <div>• <strong>Visualizar e selecionar:</strong> Clique no botão "Visualizar e Imprimir" para abrir o modal de seleção</div>
                          <div>• <strong>Impressão individual ou em lote:</strong> Selecione as carteirinhas desejadas e imprima</div>
                          <div>• <strong>Layout oficial:</strong> Todas as carteirinhas usam o modelo oficial do Esporte Clube Jurema</div>
                        </div>
                      </div>

                      {/* Informações sobre o processo de impressão */}
                      <div 
                        className="p-4 rounded-xl border"
                        style={{ 
                          backgroundColor: cores.azul[50],
                          borderColor: cores.azul[200]
                        }}
                      >
                        <h5 
                          className="font-semibold mb-3 flex items-center gap-2"
                          style={{ color: cores.azul[800] }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Instruções para Impressão
                        </h5>
                        <div 
                          className="space-y-2 text-sm"
                          style={{ color: cores.gray[700] }}
                        >
                          <div>• <strong>Layout:</strong> 2 colunas x 5 linhas = <strong>10 carteirinhas por página A4</strong></div>
                          <div>• <strong>Espaçamento:</strong> 2mm entre carteirinhas + margem de corte</div>
                          <div>• <strong>Papel recomendado:</strong> Papel fotográfico ou cartão 300g/m²</div>
                          <div>• <strong>Configuração:</strong> Impressão em cores, qualidade alta, A4</div>
                          <div>• <strong>Corte:</strong> Margem de segurança de 2mm já incluída</div>
                          <div>• <strong>Verificação:</strong> Todas as carteirinhas precisam de assinatura e carimbo oficial</div>
                        </div>
                      </div>

                      {/* Resumo de impressão */}
                      <div 
                        className="mt-6 p-4 rounded-xl border-l-4"
                        style={{ 
                          backgroundColor: cores.verde[50],
                          borderColor: cores.verde[500]
                        }}
                      >
                        <h5 
                          className="font-semibold mb-2"
                          style={{ color: cores.verde[800] }}
                        >
                          📊 Resumo da Impressão
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                          <div className="text-center">
                            <div 
                              className="text-xl font-bold"
                              style={{ color: cores.verde[600] }}
                            >
                              {usuarios.atletas.length}
                            </div>
                            <div style={{ color: cores.gray[600] }}>Total de Carteirinhas</div>
                          </div>
                          <div className="text-center">
                            <div 
                              className="text-xl font-bold"
                              style={{ color: cores.azul[600] }}
                            >
                              {[...new Set(usuarios.atletas.map(a => a.categoria))].length}
                            </div>
                            <div style={{ color: cores.gray[600] }}>Categorias</div>
                          </div>
                          <div className="text-center">
                            <div 
                              className="text-xl font-bold"
                              style={{ color: cores.roxo[600] }}
                            >
                              {usuarios.atletas.filter(a => calcularIdade(a.dataNascimento) < 18).length}
                            </div>
                            <div style={{ color: cores.gray[600] }}>Menores de Idade</div>
                          </div>
                          <div className="text-center">
                            <div 
                              className="text-xl font-bold"
                              style={{ color: cores.laranja[600] }}
                            >
                              {usuarios.atletas.filter(a => a.fotoPreview).length}
                            </div>
                            <div style={{ color: cores.gray[600] }}>Com Foto</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {relatorioTab === 'fichas' && (
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <h3 
                          className="text-xl font-semibold"
                          style={{ color: cores.gray[800] }}
                        >
                          Fichas dos Atletas
                        </h3>
                        <div className="flex gap-3">
                          <select 
                            className="px-4 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                            style={{ borderColor: cores.gray[300] }}
                            onFocus={(e) => {
                              e.target.style.borderColor = cores.azul[500];
                              e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = cores.gray[300];
                              e.target.style.boxShadow = 'none';
                            }}
                          >
                            <option value="">Todas as categorias</option>
                            <option value="Sub-11">Sub-11</option>
                            <option value="Sub-12">Sub-12</option>
                            <option value="Sub-13">Sub-13</option>
                            <option value="Sub-14">Sub-14</option>
                            <option value="Sub-15">Sub-15</option>
                            <option value="Sub-16">Sub-16</option>
                            <option value="Sub-17">Sub-17</option>
                            <option value="Amador">Amador</option>
                            <option value="Veterano">Veterano</option>
                            <option value="Master">Master</option>
                            <option value="HiperMaster">HiperMaster</option>
                          </select>
                          <button 
                            onClick={() => imprimirFichas()}
                            className="px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2"
                            style={{ backgroundColor: cores.azul[600] }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = cores.azul[700];
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor = cores.azul[600];
                            }}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                            </svg>
                            Imprimir Todas ({usuarios.atletas.length})
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {usuarios.atletas.map(atleta => (
                          <div 
                            key={atleta.id}
                            className="bg-white rounded-xl shadow-lg overflow-hidden border transition-all duration-200 hover:shadow-xl"
                            style={{ borderColor: cores.gray[200] }}
                          >
                            {/* Header da Ficha */}
                            <div 
                              className="p-4 text-white"
                              style={{ 
                                background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)` 
                              }}
                            >
                              <div className="flex items-center gap-4">
                                <div className="relative">
                                  <img 
                                    src="assets/QhAL9K6oDIcvbeFFc9ksg.png" 
                                    alt="Clube Jurema" 
                                    className="w-12 h-12 object-contain bg-white rounded p-1"
                                  />
                                </div>
                                <div className="flex-1">
                                  <h4 className="text-lg font-bold">Esporte Clube Jurema</h4>
                                  <p className="text-sm opacity-90">Ficha do Atleta</p>
                                </div>
                                <button 
                                  onClick={() => imprimirFichas([atleta.id])}
                                  className="p-2 rounded-lg transition-all duration-200 hover:bg-white hover:bg-opacity-20"
                                  title="Imprimir ficha individual"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                  </svg>
                                </button>
                              </div>
                            </div>

                            {/* Conteúdo da Ficha */}
                            <div className="p-6">
                              <div className="flex gap-6 mb-6">
                                {/* Foto do Atleta */}
                                <div className="flex-shrink-0">
                                  <div 
                                    className="w-24 h-32 rounded-lg border-2 overflow-hidden flex items-center justify-center"
                                    style={{ 
                                      borderColor: cores.gray[300],
                                      backgroundColor: cores.gray[50]
                                    }}
                                  >
                                    {atleta.fotoPreview ? (
                                      <img 
                                        src={atleta.fotoPreview} 
                                        alt={atleta.nome}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div className="text-center">
                                        <svg 
                                          className="w-8 h-8 mx-auto mb-1"
                                          fill="none" 
                                          stroke="currentColor" 
                                          viewBox="0 0 24 24"
                                          style={{ color: cores.gray[400] }}
                                        >
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <div 
                                          className="text-xs"
                                          style={{ color: cores.gray[500] }}
                                        >
                                          Foto 3x4
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Dados Principais */}
                                <div className="flex-1">
                                  <h4 
                                    className="text-xl font-bold mb-3"
                                    style={{ color: cores.gray[800] }}
                                  >
                                    {atleta.nome}
                                  </h4>
                                  
                                  <div className="grid grid-cols-1 gap-2 text-sm">
                                    <div className="flex">
                                      <span 
                                        className="font-medium w-20"
                                        style={{ color: cores.gray[600] }}
                                      >
                                        CPF:
                                      </span>
                                      <span 
                                        className="font-mono"
                                        style={{ color: cores.gray[800] }}
                                      >
                                        {atleta.cpf}
                                      </span>
                                    </div>
                                    
                                    <div className="flex">
                                      <span 
                                        className="font-medium w-20"
                                        style={{ color: cores.gray[600] }}
                                      >
                                        RG:
                                      </span>
                                      <span style={{ color: cores.gray[800] }}>
                                        {atleta.rg || 'Não informado'}
                                      </span>
                                    </div>
                                    
                                    <div className="flex">
                                      <span 
                                        className="font-medium w-20"
                                        style={{ color: cores.gray[600] }}
                                      >
                                        Nascimento:
                                      </span>
                                      <span style={{ color: cores.gray[800] }}>
                                        {new Date(atleta.dataNascimento).toLocaleDateString('pt-BR')}
                                      </span>
                                    </div>
                                    
                                    <div className="flex">
                                      <span 
                                        className="font-medium w-20"
                                        style={{ color: cores.gray[600] }}
                                      >
                                        Idade:
                                      </span>
                                      <span style={{ color: cores.gray[800] }}>
                                        {calcularIdade(atleta.dataNascimento)} anos
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Informações Esportivas */}
                              <div 
                                className="p-3 rounded-lg mb-4"
                                style={{ backgroundColor: cores.azul[50] }}
                              >
                                <h5 
                                  className="font-semibold mb-2 text-sm"
                                  style={{ color: cores.azul[800] }}
                                >
                                  Informações Esportivas
                                </h5>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                  <div>
                                    <span 
                                      className="font-medium"
                                      style={{ color: cores.gray[600] }}
                                    >
                                      Categoria:
                                    </span>
                                    <div>
                                      <span 
                                        className="px-2 py-1 rounded text-xs font-medium"
                                        style={{ 
                                          backgroundColor: cores.azul[200], 
                                          color: cores.azul[800] 
                                        }}
                                      >
                                        {atleta.categoria}
                                      </span>
                                    </div>
                                  </div>
                                  <div>
                                    <span 
                                      className="font-medium"
                                      style={{ color: cores.gray[600] }}
                                    >
                                      Modalidade:
                                    </span>
                                    <div style={{ color: cores.gray[800] }}>
                                      {atleta.modalidade}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Informações de Contato */}
                              <div 
                                className="p-3 rounded-lg mb-4"
                                style={{ backgroundColor: cores.verde[50] }}
                              >
                                <h5 
                                  className="font-semibold mb-2 text-sm"
                                  style={{ color: cores.verde[800] }}
                                >
                                  Contato
                                </h5>
                                <div className="space-y-1 text-xs">
                                  <div className="flex">
                                    <span 
                                      className="font-medium w-16"
                                      style={{ color: cores.gray[600] }}
                                    >
                                      Telefone:
                                    </span>
                                    <span style={{ color: cores.gray[800] }}>
                                      {atleta.telefone || 'Não informado'}
                                    </span>
                                  </div>
                                  <div className="flex">
                                    <span 
                                      className="font-medium w-16"
                                      style={{ color: cores.gray[600] }}
                                    >
                                      Email:
                                    </span>
                                    <span style={{ color: cores.gray[800] }}>
                                      {atleta.email || 'Não informado'}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Endereço */}
                              <div 
                                className="p-3 rounded-lg mb-4"
                                style={{ backgroundColor: cores.roxo[50] }}
                              >
                                <h5 
                                  className="font-semibold mb-2 text-sm"
                                  style={{ color: cores.roxo[800] }}
                                >
                                  Endereço
                                </h5>
                                <div className="text-xs space-y-1">
                                  <div style={{ color: cores.gray[800] }}>
                                    {atleta.logradouro ? (
                                      <>
                                        {atleta.logradouro}, {atleta.numero || 'S/N'}
                                        {atleta.complemento && ` - ${atleta.complemento}`}
                                      </>
                                    ) : (
                                      'Endereço não informado'
                                    )}
                                  </div>
                                  {atleta.bairro && (
                                    <div style={{ color: cores.gray[800] }}>
                                      {atleta.bairro} - {atleta.cidade}/{atleta.uf}
                                    </div>
                                  )}
                                  {atleta.cep && (
                                    <div style={{ color: cores.gray[800] }}>
                                      CEP: {atleta.cep}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Informações Familiares */}
                              <div 
                                className="p-3 rounded-lg mb-4"
                                style={{ backgroundColor: cores.laranja[50] }}
                              >
                                <h5 
                                  className="font-semibold mb-2 text-sm"
                                  style={{ color: cores.laranja[800] }}
                                >
                                  Informações Familiares
                                </h5>
                                <div className="text-xs space-y-1">
                                  <div className="flex">
                                    <span 
                                      className="font-medium w-12"
                                      style={{ color: cores.gray[600] }}
                                    >
                                      Pai:
                                    </span>
                                    <span style={{ color: cores.gray[800] }}>
                                      {atleta.nomePai || 'Não informado'}
                                    </span>
                                  </div>
                                  <div className="flex">
                                    <span 
                                      className="font-medium w-12"
                                      style={{ color: cores.gray[600] }}
                                    >
                                      Mãe:
                                    </span>
                                    <span style={{ color: cores.gray[800] }}>
                                      {atleta.nomeMae || 'Não informado'}
                                    </span>
                                  </div>
                                  {atleta.responsavel && (
                                    <>
                                      <div className="flex">
                                        <span 
                                          className="font-medium w-12"
                                          style={{ color: cores.gray[600] }}
                                        >
                                          Resp.:
                                        </span>
                                        <span style={{ color: cores.gray[800] }}>
                                          {atleta.responsavel}
                                        </span>
                                      </div>
                                      <div className="flex">
                                        <span 
                                          className="font-medium w-12"
                                          style={{ color: cores.gray[600] }}
                                        >
                                          CPF:
                                        </span>
                                        <span 
                                          className="font-mono"
                                          style={{ color: cores.gray[800] }}
                                        >
                                          {atleta.cpfResponsavel || 'Não informado'}
                                        </span>
                                      </div>
                                      <div className="flex">
                                        <span 
                                          className="font-medium w-12"
                                          style={{ color: cores.gray[600] }}
                                        >
                                          Tel.:
                                        </span>
                                        <span style={{ color: cores.gray[800] }}>
                                          {atleta.telefoneResponsavel || 'Não informado'}
                                        </span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>

                              {/* Rodapé */}
                              <div 
                                className="border-t pt-3 text-center"
                                style={{ borderColor: cores.gray[200] }}
                              >
                                <div 
                                  className="text-xs"
                                  style={{ color: cores.gray[500] }}
                                >
                                  Ficha gerada em {new Date().toLocaleDateString('pt-BR')} às {new Date().toLocaleTimeString('pt-BR')}
                                </div>
                                <div 
                                  className="text-xs mt-1"
                                  style={{ color: cores.gray[400] }}
                                >
                                  Documento válido apenas com assinatura da administração
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {usuarios.atletas.length === 0 && (
                        <div className="text-center py-12">
                          <div 
                            className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4"
                            style={{ backgroundColor: cores.gray[100] }}
                          >
                            📄
                          </div>
                          <h3 
                            className="text-xl font-semibold mb-2"
                            style={{ color: cores.gray[700] }}
                          >
                            Nenhum atleta cadastrado
                          </h3>
                          <p style={{ color: cores.gray[600] }}>
                            Cadastre atletas para visualizar suas fichas
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Admin Profile Modal */}
        {showAdminProfile && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl w-full max-w-md max-h-90vh overflow-y-auto shadow-2xl">
              <div 
                className="text-white p-6 rounded-t-2xl"
                style={{ 
                  background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)` 
                }}
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Perfil do Administrador</h2>
                  <button 
                    onClick={toggleAdminProfile}
                    className="text-white hover:text-gray-200 transition-colors duration-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="border-b" style={{ borderColor: cores.gray[200] }}>
                <div className="flex">
                  <button 
                    onClick={() => setAdminProfileTab('perfil')}
                    className={`px-6 py-3 font-medium transition-all duration-200 ${
                      adminProfileTab === 'perfil' 
                        ? 'border-b-2 text-white' 
                        : 'hover:opacity-80'
                    }`}
                    style={{
                      borderBottomColor: adminProfileTab === 'perfil' ? cores.azul[500] : 'transparent',
                      backgroundColor: adminProfileTab === 'perfil' ? cores.azul[500] : 'transparent',
                      color: adminProfileTab === 'perfil' ? 'white' : cores.gray[600]
                    }}
                  >
                    Meu Perfil
                  </button>
                  <button 
                    onClick={() => setAdminProfileTab('cadastrarAdmin')}
                    className={`px-6 py-3 font-medium transition-all duration-200 ${
                      adminProfileTab === 'cadastrarAdmin' 
                        ? 'border-b-2 text-white' 
                        : 'hover:opacity-80'
                    }`}
                    style={{
                      borderBottomColor: adminProfileTab === 'cadastrarAdmin' ? cores.azul[500] : 'transparent',
                      backgroundColor: adminProfileTab === 'cadastrarAdmin' ? cores.azul[500] : 'transparent',
                      color: adminProfileTab === 'cadastrarAdmin' ? 'white' : cores.gray[600]
                    }}
                  >
                    Cadastrar Admin
                  </button>
                </div>
              </div>

              <div className="p-6">
                {adminProfileTab === 'perfil' && (
                  <div className="space-y-4">
                    <h3 
                      className="text-xl font-semibold"
                      style={{ color: cores.gray[800] }}
                    >
                      Informações Pessoais
                    </h3>
                    <div 
                      className="p-4 rounded-lg"
                      style={{ backgroundColor: cores.gray[50] }}
                    >
                      <div className="space-y-3">
                        <div><strong>Nome:</strong> {perfilAdmin.nome}</div>
                        <div><strong>CPF:</strong> {perfilAdmin.cpf}</div>
                        <div><strong>Email:</strong> {perfilAdmin.email || 'Não informado'}</div>
                        <div><strong>Telefone:</strong> {perfilAdmin.telefone || 'Não informado'}</div>
                        <div>
                          <strong>Tipo:</strong> 
                          <span 
                            className="ml-2 px-2 py-1 rounded text-sm font-medium"
                            style={{ 
                              backgroundColor: cores.azul[100], 
                              color: cores.azul[800] 
                            }}
                          >
                            Administrador
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {adminProfileTab === 'cadastrarAdmin' && (
                  <div className="space-y-4">
                    <h3 
                      className="text-xl font-semibold"
                      style={{ color: cores.gray[800] }}
                    >
                      Cadastrar Novo Administrador
                    </h3>
                    <div 
                      className="rounded-lg p-3 border"
                      style={{ 
                        backgroundColor: cores.laranja[50], 
                        borderColor: cores.laranja[200] 
                      }}
                    >
                      <p 
                        className="text-sm"
                        style={{ color: cores.laranja[700] }}
                      >
                        Novos administradores terão acesso total ao sistema.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <input 
                        type="text" 
                        placeholder="Nome completo"
                        value={novoAdmin.nome}
                        onChange={(e) => setNovoAdmin({...novoAdmin, nome: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      <input 
                        type="text" 
                        placeholder="CPF"
                        value={novoAdmin.cpf}
                        onChange={(e) => setNovoAdmin({...novoAdmin, cpf: formatCPF(e.target.value)})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      <input 
                        type="email" 
                        placeholder="Email"
                        value={novoAdmin.email}
                        onChange={(e) => setNovoAdmin({...novoAdmin, email: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      <input 
                        type="password" 
                        placeholder="Senha"
                        value={novoAdmin.senha}
                        onChange={(e) => setNovoAdmin({...novoAdmin, senha: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      <input 
                        type="password" 
                        placeholder="Confirmar Senha"
                        value={novoAdmin.confirmarSenha}
                        onChange={(e) => setNovoAdmin({...novoAdmin, confirmarSenha: e.target.value})}
                        className="w-full p-3 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                        style={{ borderColor: cores.gray[300] }}
                        onFocus={(e) => {
                          e.target.style.borderColor = cores.azul[500];
                          e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = cores.gray[300];
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      
                      <button 
                        onClick={handleCadastroNovoAdmin}
                        className="w-full py-3 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white"
                        style={{ backgroundColor: cores.verde[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.verde[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.verde[600];
                        }}
                      >
                        Cadastrar Administrador
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Modal de Carteirinhas */}
        {showModalCarteirinhas && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center" style={{ zIndex: 50000 }}>
            <div 
              className="bg-white rounded-2xl w-full max-w-6xl max-h-90vh overflow-y-auto shadow-2xl"
              style={{ border: `2px solid ${cores.verde[200]}` }}
            >
              {/* Header */}
              <div 
                className="text-white p-6 rounded-t-2xl"
                style={{ 
                  background: `linear-gradient(135deg, ${cores.verde[600]} 0%, ${cores.verde[700]} 100%)` 
                }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold">🆔 Visualização e Impressão de Carteirinhas</h2>
                    <p className="opacity-90 mt-1">Selecione as carteirinhas que deseja imprimir</p>
                  </div>
                  <button 
                    onClick={() => setShowModalCarteirinhas(false)}
                    className="text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Filtros e Controles */}
              <div 
                className="p-4 border-b"
                style={{ 
                  backgroundColor: cores.gray[50],
                  borderColor: cores.gray[200]
                }}
              >
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 items-center">
                    <select 
                      value={filtroCategoria}
                      onChange={(e) => setFiltroCategoria(e.target.value)}
                      className="px-3 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                      style={{ borderColor: cores.gray[300] }}
                      onFocus={(e) => {
                        e.target.style.borderColor = cores.verde[500];
                        e.target.style.boxShadow = `0 0 0 3px ${cores.verde[100]}`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = cores.gray[300];
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="">Todas as categorias</option>
                      <option value="Sub-11">Sub-11</option>
                      <option value="Sub-12">Sub-12</option>
                      <option value="Sub-13">Sub-13</option>
                      <option value="Sub-14">Sub-14</option>
                      <option value="Sub-15">Sub-15</option>
                      <option value="Sub-16">Sub-16</option>
                      <option value="Sub-17">Sub-17</option>
                      <option value="Amador">Amador</option>
                      <option value="Veterano">Veterano</option>
                      <option value="Master">Master</option>
                      <option value="HiperMaster">HiperMaster</option>
                    </select>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          console.log('🔘 Clique em "Selecionar Todas"');
                          console.log('🎯 Filtro categoria atual:', filtroCategoria);
                          
                          const atletasFiltrados = usuarios.atletas.filter(atleta => 
                            !filtroCategoria || atleta.categoria === filtroCategoria
                          );
                          
                          console.log('👥 Atletas filtrados:', atletasFiltrados.map(a => `${a.nome} (ID: ${a.id})`));
                          
                          const idsParaSelecionar = atletasFiltrados.map(a => a.id);
                          setCarteirinhasSelecionadas(idsParaSelecionar);
                          
                          console.log('✅ IDs selecionados:', idsParaSelecionar);
                        }}
                        className="px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                        style={{ backgroundColor: cores.azul[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.azul[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.azul[600];
                        }}
                      >
                        Selecionar Todas
                      </button>
                      <button 
                        onClick={() => setCarteirinhasSelecionadas([])}
                        className="px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                        style={{ 
                          backgroundColor: cores.gray[600],
                          color: 'white'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.gray[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.gray[600];
                        }}
                      >
                        Limpar Seleção
                      </button>
                      <button 
                        onClick={() => {
                          console.log('🧪 Teste específico: Ana Costa');
                          const anaCosta = usuarios.atletas.find(a => a.nome === 'Ana Costa');
                          if (anaCosta) {
                            console.log('👤 Ana Costa encontrada:', anaCosta);
                            setCarteirinhasSelecionadas([anaCosta.id]);
                            console.log('✅ Ana Costa selecionada para teste');
                          } else {
                            console.error('❌ Ana Costa não encontrada');
                            alert('❌ Ana Costa não encontrada na base de dados');
                          }
                        }}
                        className="px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                        style={{ backgroundColor: cores.roxo[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.roxo[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.roxo[600];
                        }}
                      >
                        🧪 Teste Ana Costa
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div 
                      className="text-sm font-medium"
                      style={{ color: cores.verde[700] }}
                    >
                      {carteirinhasSelecionadas.length} selecionada(s)
                    </div>
                    
                    {/* Debug info */}
                    {carteirinhasSelecionadas.length > 0 && (
                      <div 
                        className="text-xs p-2 rounded border"
                        style={{ 
                          backgroundColor: cores.azul[50],
                          borderColor: cores.azul[200],
                          color: cores.azul[800]
                        }}
                      >
                        <strong>Debug:</strong> IDs selecionados: [{carteirinhasSelecionadas.join(', ')}]
                        <br />
                        <strong>Nomes:</strong> {usuarios.atletas
                          .filter(a => carteirinhasSelecionadas.includes(a.id))
                          .map(a => a.nome)
                          .join(', ')
                        }
                      </div>
                    )}
                    
                    <button 
                      onClick={imprimirCarteirinhas}
                      disabled={carteirinhasSelecionadas.length === 0}
                      className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2 ${
                        carteirinhasSelecionadas.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      style={{ backgroundColor: cores.verde[600] }}
                      onMouseEnter={(e) => {
                        if (carteirinhasSelecionadas.length > 0) {
                          e.target.style.backgroundColor = cores.verde[700];
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (carteirinhasSelecionadas.length > 0) {
                          e.target.style.backgroundColor = cores.verde[600];
                        }
                      }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                      </svg>
                      Imprimir Selecionadas ({carteirinhasSelecionadas.length})
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid de Carteirinhas */}
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {usuarios.atletas
                    .filter(atleta => !filtroCategoria || atleta.categoria === filtroCategoria)
                    .map(atleta => (
                      <div 
                        key={atleta.id}
                        className={`relative border-2 rounded-lg p-2 transition-all duration-200 cursor-pointer ${
                          carteirinhasSelecionadas.includes(atleta.id) 
                            ? 'shadow-lg transform scale-105' 
                            : 'hover:shadow-md'
                        }`}
                        style={{
                          borderColor: carteirinhasSelecionadas.includes(atleta.id) 
                            ? cores.verde[500] 
                            : cores.gray[200],
                          backgroundColor: carteirinhasSelecionadas.includes(atleta.id) 
                            ? cores.verde[50] 
                            : 'white'
                        }}
                        onClick={() => {
                          console.log(`🖱️ Clique na carteirinha: ${atleta.nome} (ID: ${atleta.id})`);
                          console.log('📋 Selecionadas antes:', carteirinhasSelecionadas);
                          
                          if (carteirinhasSelecionadas.includes(atleta.id)) {
                            const novaSelecao = carteirinhasSelecionadas.filter(id => id !== atleta.id);
                            setCarteirinhasSelecionadas(novaSelecao);
                            console.log('➖ Removido da seleção. Nova seleção:', novaSelecao);
                          } else {
                            const novaSelecao = [...carteirinhasSelecionadas, atleta.id];
                            setCarteirinhasSelecionadas(novaSelecao);
                            console.log('➕ Adicionado à seleção. Nova seleção:', novaSelecao);
                          }
                        }}
                      >
                        {/* Checkbox de seleção */}
                        <div className="absolute top-1 left-1 z-10">
                          <div 
                            className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                              carteirinhasSelecionadas.includes(atleta.id) 
                                ? ''
                                : 'bg-white'
                            }`}
                            style={{
                              borderColor: carteirinhasSelecionadas.includes(atleta.id) 
                                ? cores.verde[500] 
                                : cores.gray[300],
                              backgroundColor: carteirinhasSelecionadas.includes(atleta.id) 
                                ? cores.verde[500] 
                                : 'white'
                            }}
                          >
                            {carteirinhasSelecionadas.includes(atleta.id) && (
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Carteirinha em miniatura */}
                        <div 
                          className="relative mx-auto"
                          style={{
                            width: '200px',
                            height: '120px',
                            transform: 'scale(0.8)',
                            transformOrigin: 'center'
                          }}
                        >
                          {/* Carteirinha com novo layout */}
                          <div 
                            className="w-full h-full relative border-2 rounded-lg overflow-hidden"
                            style={{ 
                              borderColor: cores.verde[500],
                              background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
                            }}
                          >
                            {/* Plano de fundo personalizado */}
                            {planoFundoCarteirinha && (
                              <div 
                                className="absolute inset-0"
                                style={{
                                  backgroundImage: `url(${planoFundoCarteirinha})`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center',
                                  opacity: 0.3,
                                  zIndex: 1
                                }}
                              ></div>
                            )}
                            
                            {/* Conteúdo */}
                            <div 
                              className="relative z-10 h-full flex flex-col"
                              style={{ 
                                background: planoFundoCarteirinha ? 'rgba(255,255,255,0.95)' : 'transparent'
                              }}
                            >
                              {/* Header */}
                              <div 
                                className="text-white px-2 py-1 text-center"
                                style={{ 
                                  background: `linear-gradient(135deg, ${cores.verde[500]} 0%, ${cores.verde[600]} 100%)`,
                                  fontSize: '7px',
                                  fontWeight: 'bold'
                                }}
                              >
                                <div style={{ fontSize: '8px', marginBottom: '1px' }}>ESPORTE CLUBE JUREMA</div>
                                <div style={{ fontSize: '5px', opacity: 0.9 }}>CARTEIRA DE ATLETA</div>
                              </div>
                              
                              {/* Body */}
                              <div className="flex-1 flex p-2 gap-2">
                                {/* Dados */}
                                <div className="flex-1 space-y-1">
                                  <div style={{ fontSize: '6px', color: cores.verde[700], fontWeight: 'bold' }}>
                                    {atleta.nome.toUpperCase()}
                                  </div>
                                  <div style={{ fontSize: '4px', color: cores.gray[600] }}>
                                    <div>Nasc.: {new Date(atleta.dataNascimento).toLocaleDateString('pt-BR')}</div>
                                    <div>RG: {atleta.rg || 'Não inf.'}</div>
                                    <div>CPF: {atleta.cpf}</div>
                                  </div>
                                  <div>
                                    <span 
                                      className="inline-block px-1 py-0.5 rounded text-white"
                                      style={{ 
                                        backgroundColor: cores.azul[500],
                                        fontSize: '4px',
                                        fontWeight: 'bold'
                                      }}
                                    >
                                      {atleta.categoria}
                                    </span>
                                  </div>
                                </div>
                                
                                {/* Foto */}
                                <div 
                                  className="w-12 h-14 border rounded flex items-center justify-center bg-white overflow-hidden"
                                  style={{ borderColor: cores.verde[300] }}
                                >
                                  {atleta.fotoPreview ? (
                                    <img 
                                      src={atleta.fotoPreview} 
                                      alt={atleta.nome}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <div className="text-center" style={{ fontSize: '4px', color: cores.gray[400] }}>
                                      <div>Foto</div>
                                      <div>3x4</div>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              {/* Footer */}
                              <div 
                                className="px-2 py-1 border-t text-center flex justify-between"
                                style={{ 
                                  backgroundColor: cores.gray[50],
                                  borderColor: cores.gray[200],
                                  fontSize: '4px'
                                }}
                              >
                                <span style={{ color: cores.gray[600] }}>
                                  Emissão: {new Date().toLocaleDateString('pt-BR')}
                                </span>
                                <span style={{ color: cores.vermelho[600], fontWeight: 'bold' }}>
                                  Válida até: {new Date(Date.now() + (2 * 365 * 24 * 60 * 60 * 1000)).toLocaleDateString('pt-BR')}
                                </span>
                              </div>
                            </div>
                            
                            {/* Número da carteirinha */}
                            <div 
                              className="absolute top-1 right-1 px-1 py-0.5 rounded border"
                              style={{ 
                                backgroundColor: 'rgba(220, 38, 38, 0.1)',
                                borderColor: cores.vermelho[500],
                                color: cores.vermelho[600],
                                fontSize: '4px',
                                fontWeight: 'bold'
                              }}
                            >
                              Nº {String(atleta.id).padStart(4, '0')}
                            </div>
                          </div>
                        </div>

                        {/* Nome do atleta abaixo da carteirinha */}
                        <div 
                          className="text-center mt-2 text-sm font-medium"
                          style={{ color: cores.gray[800] }}
                        >
                          {atleta.nome}
                        </div>
                        <div 
                          className="text-center text-xs"
                          style={{ color: cores.gray[600] }}
                        >
                          {atleta.categoria} • {atleta.modalidade}
                        </div>
                      </div>
                    ))
                  }
                </div>

                {usuarios.atletas.filter(atleta => !filtroCategoria || atleta.categoria === filtroCategoria).length === 0 && (
                  <div className="text-center py-12">
                    <div 
                      className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4"
                      style={{ backgroundColor: cores.gray[100] }}
                    >
                      🆔
                    </div>
                    <h3 
                      className="text-xl font-semibold mb-2"
                      style={{ color: cores.gray[700] }}
                    >
                      {filtroCategoria ? `Nenhum atleta encontrado na categoria ${filtroCategoria}` : 'Nenhum atleta cadastrado'}
                    </h3>
                    <p style={{ color: cores.gray[600] }}>
                      {filtroCategoria ? 'Tente selecionar uma categoria diferente' : 'Cadastre atletas para gerar suas carteirinhas'}
                    </p>
                  </div>
                )}
              </div>

              {/* Rodapé */}
              <div 
                className="flex gap-3 p-6 border-t"
                style={{ borderColor: cores.gray[200] }}
              >
                <button 
                  onClick={() => setShowModalCarteirinhas(false)}
                  className="flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  style={{ 
                    backgroundColor: cores.gray[500], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.gray[600];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.gray[500];
                  }}
                >
                  Cancelar
                </button>
                <button 
                  onClick={imprimirCarteirinhas}
                  disabled={carteirinhasSelecionadas.length === 0}
                  className={`flex-2 py-3 px-6 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center justify-center gap-2 ${
                    carteirinhasSelecionadas.length === 0 ? 'opacity-50 cursor-not-allowed' : 'transform hover:-translate-y-0.5'
                  }`}
                  style={{ backgroundColor: cores.verde[600] }}
                  onMouseEnter={(e) => {
                    if (carteirinhasSelecionadas.length > 0) {
                      e.target.style.backgroundColor = cores.verde[700];
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (carteirinhasSelecionadas.length > 0) {
                      e.target.style.backgroundColor = cores.verde[600];
                    }
                  }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Imprimir {carteirinhasSelecionadas.length} Carteirinha{carteirinhasSelecionadas.length !== 1 ? 's' : ''}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Equipes */}
        {showModalEquipes && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center" style={{ zIndex: 50000 }}>
            <div 
              className="bg-white rounded-2xl w-full max-w-6xl max-h-90vh overflow-y-auto shadow-2xl"
              style={{ border: `2px solid ${cores.azul[200]}` }}
            >
              {/* Header */}
              <div 
                className="text-white p-6 rounded-t-2xl"
                style={{ 
                  background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)` 
                }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold">👥 Relatórios de Equipes e Atletas</h2>
                    <p className="opacity-90 mt-1">Selecione as equipes que deseja incluir no relatório</p>
                  </div>
                  <button 
                    onClick={() => setShowModalEquipes(false)}
                    className="text-white hover:text-red-200 p-2 rounded transition-colors duration-200"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Filtros e Controles */}
              <div 
                className="p-4 border-b"
                style={{ 
                  backgroundColor: cores.gray[50],
                  borderColor: cores.gray[200]
                }}
              >
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 items-center">
                    <select 
                      className="px-3 py-2 border rounded-lg transition-all duration-200 focus:ring-2 focus:border-transparent"
                      style={{ borderColor: cores.gray[300] }}
                      onFocus={(e) => {
                        e.target.style.borderColor = cores.azul[500];
                        e.target.style.boxShadow = `0 0 0 3px ${cores.azul[100]}`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = cores.gray[300];
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="">Todas as categorias</option>
                      <option value="Sub-11">Sub-11</option>
                      <option value="Sub-12">Sub-12</option>
                      <option value="Sub-13">Sub-13</option>
                      <option value="Sub-14">Sub-14</option>
                      <option value="Sub-15">Sub-15</option>
                      <option value="Sub-16">Sub-16</option>
                      <option value="Sub-17">Sub-17</option>
                      <option value="Amador">Amador</option>
                      <option value="Veterano">Veterano</option>
                      <option value="Master">Master</option>
                      <option value="HiperMaster">HiperMaster</option>
                    </select>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const equipesAtivas = equipes.filter(equipe => equipe.ativa);
                          setEquipesSelecionadas(equipesAtivas.map(e => e.id));
                        }}
                        className="px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md text-white"
                        style={{ backgroundColor: cores.verde[600] }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.verde[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.verde[600];
                        }}
                      >
                        Selecionar Todas
                      </button>
                      <button 
                        onClick={() => setEquipesSelecionadas([])}
                        className="px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                        style={{ 
                          backgroundColor: cores.gray[600],
                          color: 'white'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = cores.gray[700];
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = cores.gray[600];
                        }}
                      >
                        Limpar Seleção
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div 
                      className="text-sm font-medium"
                      style={{ color: cores.azul[700] }}
                    >
                      {equipesSelecionadas.length} equipe(s) selecionada(s)
                    </div>
                    <button 
                      onClick={() => window.print()}
                      disabled={equipesSelecionadas.length === 0}
                      className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center gap-2 ${
                        equipesSelecionadas.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      style={{ backgroundColor: cores.azul[600] }}
                      onMouseEnter={(e) => {
                        if (equipesSelecionadas.length > 0) {
                          e.target.style.backgroundColor = cores.azul[700];
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (equipesSelecionadas.length > 0) {
                          e.target.style.backgroundColor = cores.azul[600];
                        }
                      }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                      </svg>
                      Imprimir Selecionadas ({equipesSelecionadas.length})
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid de Equipes */}
              <div className="p-6">
                <div className="space-y-6">
                  {equipes.filter(equipe => equipe.ativa).map(equipe => {
                    const atletasEquipe = equipe.atletas
                      .map(cpfAtleta => usuarios.atletas.find(atleta => atleta.cpf === cpfAtleta))
                      .filter(atleta => atleta !== undefined);

                    const isSelected = equipesSelecionadas.includes(equipe.id);

                    return (
                      <div 
                        key={equipe.id}
                        className={`relative border-2 rounded-xl p-4 transition-all duration-200 cursor-pointer ${
                          isSelected 
                            ? 'shadow-lg transform scale-102' 
                            : 'hover:shadow-md'
                        }`}
                        style={{
                          borderColor: isSelected 
                            ? cores.azul[500] 
                            : cores.gray[200],
                          backgroundColor: isSelected 
                            ? cores.azul[50] 
                            : 'white'
                        }}
                        onClick={() => {
                          if (isSelected) {
                            setEquipesSelecionadas(prev => prev.filter(id => id !== equipe.id));
                          } else {
                            setEquipesSelecionadas(prev => [...prev, equipe.id]);
                          }
                        }}
                      >
                        {/* Checkbox de seleção */}
                        <div className="absolute top-3 right-3">
                          <div 
                            className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                              isSelected 
                                ? ''
                                : 'bg-white'
                            }`}
                            style={{
                              borderColor: isSelected 
                                ? cores.azul[500] 
                                : cores.gray[300],
                              backgroundColor: isSelected 
                                ? cores.azul[500] 
                                : 'white'
                            }}
                          >
                            {isSelected && (
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Header da Equipe */}
                        <div 
                          className="text-white p-4 rounded-xl mb-4 mr-8"
                          style={{ 
                            background: `linear-gradient(135deg, ${cores.azul[600]} 0%, ${cores.azul[700]} 100%)` 
                          }}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-xl font-bold mb-1">{equipe.nome}</h4>
                              <div className="flex flex-wrap gap-4 text-sm opacity-90">
                                <span>📊 <strong>Categoria:</strong> {equipe.categoria}</span>
                                <span>⚽ <strong>Modalidade:</strong> {equipe.modalidade}</span>
                                <span>👤 <strong>Gênero:</strong> {equipe.genero}</span>
                                <span>🏃‍♂️ <strong>Técnico:</strong> {equipe.tecnico}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold">{atletasEquipe.length}</div>
                              <div className="text-sm opacity-90">Atletas</div>
                            </div>
                          </div>
                        </div>

                        {/* Preview dos Atletas */}
                        {atletasEquipe.length > 0 ? (
                          <div className="space-y-2">
                            <h5 
                              className="font-semibold text-sm mb-3"
                              style={{ color: cores.gray[700] }}
                            >
                              Lista de Atletas ({atletasEquipe.length}):
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-40 overflow-y-auto">
                              {atletasEquipe.map((atleta, index) => (
                                <div 
                                  key={atleta.id}
                                  className="flex items-center gap-2 p-2 rounded"
                                  style={{ backgroundColor: cores.gray[50] }}
                                >
                                  <div 
                                    className="text-xs font-medium w-6 h-6 rounded-full flex items-center justify-center text-white"
                                    style={{ backgroundColor: cores.azul[500] }}
                                  >
                                    {index + 1}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div 
                                      className="text-sm font-medium truncate"
                                      style={{ color: cores.gray[800] }}
                                    >
                                      {atleta.nome}
                                    </div>
                                    <div 
                                      className="text-xs font-mono"
                                      style={{ color: cores.gray[500] }}
                                    >
                                      {atleta.cpf}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-6">
                            <div 
                              className="w-12 h-12 mx-auto rounded-full flex items-center justify-center text-xl mb-2"
                              style={{ backgroundColor: cores.gray[100] }}
                            >
                              👥
                            </div>
                            <div 
                              className="text-sm font-medium"
                              style={{ color: cores.gray[600] }}
                            >
                              Nenhum atleta cadastrado
                            </div>
                            <div 
                              className="text-xs"
                              style={{ color: cores.gray[500] }}
                            >
                              Esta equipe ainda não possui atletas
                            </div>
                          </div>
                        )}

                        {/* Rodapé com estatísticas rápidas */}
                        <div 
                          className="mt-4 pt-3 border-t text-center"
                          style={{ borderColor: cores.gray[200] }}
                        >
                          <div 
                            className="text-xs"
                            style={{ color: cores.gray[500] }}
                          >
                            Clique para {isSelected ? 'remover da' : 'incluir na'} seleção de impressão
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {equipes.filter(equipe => equipe.ativa).length === 0 && (
                    <div className="text-center py-12">
                      <div 
                        className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl mb-4"
                        style={{ backgroundColor: cores.gray[100] }}
                      >
                        👥
                      </div>
                      <h3 
                        className="text-xl font-semibold mb-2"
                        style={{ color: cores.gray[700] }}
                      >
                        Nenhuma equipe ativa encontrada
                      </h3>
                      <p style={{ color: cores.gray[600] }}>
                        Cadastre equipes na aba "Equipes" para visualizar os relatórios
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Rodapé */}
              <div 
                className="flex gap-3 p-6 border-t"
                style={{ borderColor: cores.gray[200] }}
              >
                <button 
                  onClick={() => setShowModalEquipes(false)}
                  className="flex-1 py-3 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  style={{ 
                    backgroundColor: cores.gray[500], 
                    color: 'white' 
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = cores.gray[600];
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = cores.gray[500];
                  }}
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => window.print()}
                  disabled={equipesSelecionadas.length === 0}
                  className={`flex-2 py-3 px-6 rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg text-white flex items-center justify-center gap-2 ${
                    equipesSelecionadas.length === 0 ? 'opacity-50 cursor-not-allowed' : 'transform hover:-translate-y-0.5'
                  }`}
                  style={{ backgroundColor: cores.azul[600] }}
                  onMouseEnter={(e) => {
                    if (equipesSelecionadas.length > 0) {
                      e.target.style.backgroundColor = cores.azul[700];
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (equipesSelecionadas.length > 0) {
                      e.target.style.backgroundColor = cores.azul[600];
                    }
                  }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Imprimir {equipesSelecionadas.length} Relatório{equipesSelecionadas.length !== 1 ? 's' : ''}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return <div>Erro: View não encontrada</div>;
};

export default ClubJuremaDemo;
