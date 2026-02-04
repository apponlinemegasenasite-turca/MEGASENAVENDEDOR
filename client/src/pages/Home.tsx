'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { Plus, RefreshCw, Download, Trash2, Lock, Unlock, Phone, AlertCircle, LogOut, X } from 'lucide-react';
import jsPDF from 'jspdf';

interface Aposta {
  id: string;
  codigo: string;
  nome: string;
  numeros: number[];
  data: string;
}

interface AdminState {
  bloqueado: boolean;
  senha: string;
}

/**
 * Design System: Minimalista Moderno Mobile-First
 * - Paleta: Azul Profundo (#1E3A8A) + Branco + Cinza Neutro
 * - Grid: 2x5 (máximo 10 números por linha)
 * - Botões: Amarelo (Aleatório), Cinza (Limpar), Verde (Salvar)
 * - Multi-Vendedor: Código único por vendedor
 */

export default function Home() {
  const [codigoVendedor, setCodigoVendedor] = useState('');
  const [codigoTemporario, setCodigoTemporario] = useState('');
  const [vendedorAutenticado, setVendedorAutenticado] = useState(false);
  const [activeTab, setActiveTab] = useState('aposta');
  const [apostas, setApostas] = useState<Aposta[]>([]);
  const [jogosPronta, setJogosPronta] = useState<Aposta[]>([]);
  const [nomeApostador, setNomeApostador] = useState('');
  const [numerosGrid, setNumerosGrid] = useState<Set<number>>(new Set());
  const [reconhecimentoTexto, setReconhecimentoTexto] = useState('');
  const [carrinho, setCarrinho] = useState<number[][]>([]);
  const [adminState, setAdminState] = useState<AdminState>({ bloqueado: false, senha: '' });
  const [senhaAdmin, setSenhaAdmin] = useState('');
  const [jogosSelecionadosRepetir, setJogosSelecionadosRepetir] = useState<Set<string>>(new Set());

  // Carregar dados do localStorage ao montar
  useEffect(() => {
    const apostasSalvas = localStorage.getItem('mega_sena_apostas');
    const jogosProntaSalvos = localStorage.getItem('mega_sena_jogos_pronta');
    const adminSalvo = localStorage.getItem('mega_sena_admin');
    const codigoSalvo = localStorage.getItem('mega_sena_codigo_vendedor');
    
    if (apostasSalvas) {
      setApostas(JSON.parse(apostasSalvas));
    }
    if (jogosProntaSalvos) {
      setJogosPronta(JSON.parse(jogosProntaSalvos));
    }
    if (adminSalvo) {
      setAdminState(JSON.parse(adminSalvo));
    }
    if (codigoSalvo) {
      setCodigoVendedor(codigoSalvo);
      setVendedorAutenticado(true);
    }
  }, []);

  // Autenticar vendedor
  const autenticarVendedor = () => {
    if (!codigoTemporario.trim()) {
      toast.error('Digite o código do vendedor');
      return;
    }

    setCodigoVendedor(codigoTemporario);
    localStorage.setItem('mega_sena_codigo_vendedor', codigoTemporario);
    setVendedorAutenticado(true);
    setCodigoTemporario('');
    toast.success(`Vendedor ${codigoTemporario} autenticado`);
  };

  // Logout do vendedor
  const logoutVendedor = () => {
    setCodigoVendedor('');
    setVendedorAutenticado(false);
    setCodigoTemporario('');
    localStorage.removeItem('mega_sena_codigo_vendedor');
    setNomeApostador('');
    setNumerosGrid(new Set());
    setCarrinho([]);
    toast.success('Logout realizado');
  };

  // Salvar dados do localStorage
  const salvarApostasLocal = (novasApostas: Aposta[]) => {
    localStorage.setItem('mega_sena_apostas', JSON.stringify(novasApostas));
    setApostas(novasApostas);
  };

  // Salvar jogos pronta
  const salvarJogosProntaLocal = (novosJogos: Aposta[]) => {
    localStorage.setItem('mega_sena_jogos_pronta', JSON.stringify(novosJogos));
    setJogosPronta(novosJogos);
  };

  // Salvar estado admin no localStorage
  const salvarAdminLocal = (novoAdmin: AdminState) => {
    localStorage.setItem('mega_sena_admin', JSON.stringify(novoAdmin));
    setAdminState(novoAdmin);
  };

  // Alternar seleção de número
  const toggleNumero = (numero: number) => {
    if (adminState.bloqueado) {
      toast.error('Bolão em andamento, aguarde termos um ganhador');
      return;
    }

    const novoGrid = new Set(numerosGrid);
    if (novoGrid.has(numero)) {
      novoGrid.delete(numero);
    } else {
      if (novoGrid.size >= 10) {
        toast.error('Máximo de 10 números por jogo');
        return;
      }
      novoGrid.add(numero);
    }
    setNumerosGrid(novoGrid);
  };

  // Reconhecer e selecionar números
  const reconhecerNumeros = () => {
    const numeros = reconhecimentoTexto
      .split(/[,\s]+/)
      .map(n => parseInt(n.trim()))
      .filter(n => !isNaN(n) && n >= 1 && n <= 60);

    if (numeros.length === 0) {
      toast.error('Nenhum número válido encontrado');
      return;
    }

    const novoGrid = new Set(numerosGrid);
    let adicionados = 0;
    numeros.forEach(n => {
      if (novoGrid.size < 10) {
        novoGrid.add(n);
        adicionados++;
      }
    });
    setNumerosGrid(novoGrid);
    setReconhecimentoTexto('');
    toast.success(`${adicionados} números adicionados`);
  };

  // Gerar jogo aleatório com exatamente 10 números
  const gerarJogoAleatorio = () => {
    const numeros = new Set<number>();
    while (numeros.size < 10) {
      numeros.add(Math.floor(Math.random() * 60) + 1);
    }
    setNumerosGrid(numeros);
    toast.success('Jogo aleatório com 10 números gerado');
  };

  // Limpar seleção
  const limparSelecao = () => {
    setNumerosGrid(new Set());
    toast.success('Seleção limpa');
  };

  // Adicionar ao carrinho
  const adicionarAoCarrinho = () => {
    if (numerosGrid.size !== 10) {
      toast.error('Selecione exatamente 10 números');
      return;
    }

    const novoJogo = Array.from(numerosGrid).sort((a, b) => a - b);
    setCarrinho([...carrinho, novoJogo]);
    setNumerosGrid(new Set());
    toast.success('Jogo adicionado ao carrinho');
  };

  // Remover do carrinho
  const removerDoCarrinho = (index: number) => {
    const novoCarrinho = carrinho.filter((_, i) => i !== index);
    setCarrinho(novoCarrinho);
    toast.success('Jogo removido do carrinho');
  };

  // Salvar todas as apostas do carrinho
  const salvarTodasApostas = () => {
    if (!nomeApostador.trim()) {
      toast.error('Digite o nome do apostador');
      return;
    }

    if (carrinho.length === 0) {
      toast.error('Nenhum jogo no carrinho');
      return;
    }

    if (adminState.bloqueado) {
      toast.error('Bolão em andamento, aguarde termos um ganhador');
      return;
    }

    const novasApostas = carrinho.map((jogo, index) => ({
      id: `${Date.now()}_${index}`,
      codigo: codigoVendedor,
      nome: `${codigoVendedor}_${nomeApostador}${carrinho.length > 1 ? ` | ${String(index + 1).padStart(2, '0')}` : ''}`,
      numeros: jogo,
      data: new Date().toLocaleString('pt-BR')
    }));

    const apostasAtualizadas = [...apostas, ...novasApostas];
    salvarApostasLocal(apostasAtualizadas);
    
    toast.success(`${carrinho.length} aposta(s) salva(s) com sucesso!`);
    
    // Resetar formulário completamente
    setNomeApostador('');
    setNumerosGrid(new Set());
    setCarrinho([]);
    setReconhecimentoTexto('');
  };

  // Exportar para PDF
  const exportarPDF = () => {
    const apostasFiltradas = apostas.filter(a => a.codigo === codigoVendedor);
    
    if (apostasFiltradas.length === 0) {
      toast.error('Nenhuma aposta para exportar');
      return;
    }

    const doc = new jsPDF();
    const pageHeight = doc.internal.pageSize.getHeight();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 10;
    const footerHeight = 30;
    const contentHeight = pageHeight - margin * 2 - footerHeight;

    let yPosition = margin;
    let pageNumber = 1;
    const rowsPerPage = 35;
    let rowCount = 0;

    // Função para adicionar rodapé
    const addFooter = () => {
      doc.setFont('Arial', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(80, 80, 80);
      const footerY = pageHeight - 15;
      doc.text('App SRBTurcA', pageWidth / 2, footerY, { align: 'center' });
      doc.text('Contate Suporte : 11 97819-3552', pageWidth / 2, footerY + 3, { align: 'center' });
      doc.text('Acesso mensai100% Online', pageWidth / 2, footerY + 6, { align: 'center' });
      doc.text('Informações, desenvolvimento, parcerias e aluguel.', pageWidth / 2, footerY + 9, { align: 'center' });
    };

    // Função para adicionar cabeçalho
    const addHeader = (): number => {
      let headerYPos = margin;
      
      // Fundo verde
      doc.setFillColor(34, 139, 34); // Verde mais vibrante
      doc.rect(0, margin, pageWidth, 22, 'F');
      
      // MS-SRB (pequeno, no topo)
      doc.setFont('Arial', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.text('MS-SRB', pageWidth / 2, margin + 4, { align: 'center' });
      
      // Título principal
      doc.setFont('Arial', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(255, 255, 255);
      doc.text('Mega-Sena Bolão', pageWidth / 2, margin + 10, { align: 'center' });
      
      // Subtítulo
      doc.setFont('Arial', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.text('Sistema de Apostas para Vendedores', pageWidth / 2, margin + 16, { align: 'center' });
      
      // Informações
      headerYPos = margin + 24;
      doc.setFont('Arial', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      
      const agora = new Date();
      const dataHora = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()}, ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
      
      doc.text(`Valor da aposta: R$ 25,00 reais`, margin, headerYPos);
      doc.text(`Data/Hora: ${dataHora}`, margin, headerYPos + 4);
      doc.text(`Total de Jogos: ${apostasFiltradas.length}`, pageWidth - margin - 40, headerYPos);
      
      headerYPos += 10;
      
      // Cabeçalho da tabela
      doc.setFillColor(200, 230, 201); // Verde bem claro
      doc.rect(margin, headerYPos - 3, pageWidth - margin * 2, 5, 'F');
      
      doc.setFont('Arial', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(0, 0, 0);
      
      let xPos = margin + 2;
      doc.text('Nome', xPos, headerYPos);
      xPos += 38;
      
      for (let i = 1; i <= 10; i++) {
        doc.text(`N${i}`, xPos, headerYPos);
        xPos += 11;
      }
      
      headerYPos += 5;
      
      return headerYPos;
    };

    // Adicionar primeira página com cabeçalho
    yPosition = addHeader();
    rowCount = 0;

    // Ordenar apostas alfabeticamente
    const apostasOrdenadas = [...apostasFiltradas].sort((a, b) => a.nome.localeCompare(b.nome));

    // Tabela de apostas
    apostasOrdenadas.forEach((aposta) => {
      if (rowCount >= rowsPerPage) {
        addFooter();
        doc.addPage();
        yPosition = addHeader();
        rowCount = 0;
        pageNumber++;
      }

      // Alternar cores de linha
      if (rowCount % 2 === 0) {
        doc.setFillColor(245, 245, 245);
      } else {
        doc.setFillColor(255, 255, 255);
      }
      doc.rect(margin, yPosition - 3, pageWidth - margin * 2, 4, 'F');

      doc.setFont('Arial', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(0, 0, 0);
      
      let xPos = margin + 2;
      doc.text(aposta.nome, xPos, yPosition);
      xPos += 38;
      
      aposta.numeros.forEach((num) => {
        doc.text(String(num).padStart(2, '0'), xPos, yPosition);
        xPos += 11;
      });
      
      yPosition += 4;
      rowCount++;
    });

    addFooter();
    doc.save(`BINGAO_MEGA_SENA_${new Date().toISOString().split('T')[0]}.pdf`);
    toast.success('PDF exportado com sucesso!');
  };

  // Finalizar bolão e mover para pronta
  const finalizarBolao = () => {
    const apostasFiltradas = apostas.filter(a => a.codigo === codigoVendedor);
    
    if (apostasFiltradas.length === 0) {
      toast.error('Nenhuma aposta para finalizar');
      return;
    }

    // Mover apostas atuais para pronta
    const novosProntaJogos = [...jogosPronta, ...apostasFiltradas];
    salvarJogosProntaLocal(novosProntaJogos);

    // Remover apostas do vendedor
    const apostasRestantes = apostas.filter(a => a.codigo !== codigoVendedor);
    salvarApostasLocal(apostasRestantes);

    toast.success('Bolão finalizado! Apostas movidas para repetição.');
  };

  // Selecionar jogo para repetição
  const selecionarParaRepetir = (id: string) => {
    const novoSelecionados = new Set(jogosSelecionadosRepetir);
    if (novoSelecionados.has(id)) {
      novoSelecionados.delete(id);
    } else {
      novoSelecionados.add(id);
    }
    setJogosSelecionadosRepetir(novoSelecionados);
  };

  // Repetir jogos selecionados
  const repetirJogosSelecionados = () => {
    if (jogosSelecionadosRepetir.size === 0) {
      toast.error('Selecione pelo menos um jogo para repetir');
      return;
    }

    const jogosParaRepetir = jogosPronta.filter(j => jogosSelecionadosRepetir.has(j.id));
    const novasApostas = [...apostas, ...jogosParaRepetir];
    salvarApostasLocal(novasApostas);

    // Remover dos jogos pronta
    const novosPronta = jogosPronta.filter(j => !jogosSelecionadosRepetir.has(j.id));
    salvarJogosProntaLocal(novosPronta);

    setJogosSelecionadosRepetir(new Set());
    toast.success('Jogos repetidos com sucesso!');
  };

  // Limpar todas as apostas do vendedor
  const limparTodasApostas = () => {
    const apostasFiltradas = apostas.filter(a => a.codigo !== codigoVendedor);
    salvarApostasLocal(apostasFiltradas);
    toast.success('Todas as apostas foram removidas');
  };

  // Controle administrativo
  const bloquearBolao = () => {
    if (!senhaAdmin.trim()) {
      toast.error('Digite a senha do administrador');
      return;
    }

    const senhaCorreta = '1234';
    if (senhaAdmin !== senhaCorreta) {
      toast.error('Senha incorreta');
      return;
    }

    const novoAdmin = { ...adminState, bloqueado: true };
    salvarAdminLocal(novoAdmin);
    setSenhaAdmin('');
    toast.success('Bolão bloqueado para novas apostas');
  };

  const desbloquearBolao = () => {
    if (!senhaAdmin.trim()) {
      toast.error('Digite a senha do administrador');
      return;
    }

    const senhaCorreta = '1234';
    if (senhaAdmin !== senhaCorreta) {
      toast.error('Senha incorreta');
      return;
    }

    const novoAdmin = { ...adminState, bloqueado: false };
    salvarAdminLocal(novoAdmin);
    setSenhaAdmin('');
    toast.success('Bolão desbloqueado');
  };

  // Ordenar apostas alfabeticamente
  const apostasFiltradas = apostas
    .filter(a => a.codigo === codigoVendedor)
    .sort((a, b) => a.nome.localeCompare(b.nome));

  const jogosProntaOrdenados = jogosPronta
    .sort((a, b) => a.nome.localeCompare(b.nome));

  if (!vendedorAutenticado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-700 text-white rounded-lg p-3 w-16 h-16 flex items-center justify-center text-2xl font-bold">
              MS
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center text-blue-900 mb-2">Mega-Sena Bolão</h1>
          <p className="text-center text-gray-600 mb-8">Sistema de Apostas para Vendedores</p>
          
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Código do Vendedor</label>
            <Input
              type="text"
              placeholder="Digite seu código"
              value={codigoTemporario}
              onChange={(e) => setCodigoTemporario(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === 'Enter' && autenticarVendedor()}
              className="w-full"
            />
          </div>

          <Button
            onClick={autenticarVendedor}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2"
          >
            Entrar
          </Button>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              💡 <strong>Dica:</strong> Digite seu código de vendedor para acessar o sistema de apostas.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-1 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-blue-900">MS Bolão</h1>
          <p className="text-sm text-gray-600">Código: {codigoVendedor}</p>
        </div>
        <div className="flex gap-2">
          <a
            href="https://wa.me/5511978193552"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white rounded-lg p-2 flex items-center gap-2 text-sm"
          >
            <Phone size={16} /> Suporte
          </a>
          <Button
            onClick={logoutVendedor}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <LogOut size={16} /> Sair
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="bg-white rounded-lg shadow-md">
        <TabsList className="w-full grid grid-cols-5 gap-0 rounded-t-lg bg-gray-100">
          <TabsTrigger value="aposta" className="rounded-none text-xs sm:text-sm">
            Nova Aposta
          </TabsTrigger>
          <TabsTrigger value="registradas" className="rounded-none text-xs sm:text-sm">
            Apostas Salvas
          </TabsTrigger>
          <TabsTrigger value="repetir" className="rounded-none text-xs sm:text-sm">
            Repetir Jogo
          </TabsTrigger>
          <TabsTrigger value="reg-plus" className="rounded-none text-xs sm:text-sm">
            REG+
          </TabsTrigger>
          <TabsTrigger value="adm" className="rounded-none text-xs sm:text-sm">
            ADM
          </TabsTrigger>
        </TabsList>

        {/* Aba: Nova Aposta */}
        <TabsContent value="aposta" className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Nome do Apostador:</label>
            <Input
              type="text"
              placeholder="Digite o nome"
              value={nomeApostador}
              onChange={(e) => setNomeApostador(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Digite os números (separados por espaço, vírgula ou hífen):</label>
            <Textarea
              placeholder="10 12 22 25 29 33 45 49 50 59"
              value={reconhecimentoTexto}
              onChange={(e) => setReconhecimentoTexto(e.target.value)}
              className="w-full h-16"
            />
            <Button
              onClick={reconhecerNumeros}
              variant="outline"
              className="mt-2 w-full"
            >
              🔍 Reconhecer
            </Button>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">Selecione seus números (máximo 10):</p>            <div className="grid grid-cols-5 gap-1">
              {Array.from({ length: 60 }, (_, i) => i + 1).map(num => (
                <button
                  key={num}
                  onClick={() => toggleNumero(num)}
                  className={`p-1 rounded text-xs font-semibold transition-colors ${
                    numerosGrid.has(num)
                      ? 'bg-blue-700 text-white'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {String(num).padStart(2, '0')}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded p-2">
            <p className="text-xs font-semibold text-blue-900">
              Números Selecionados: ({numerosGrid.size}/10)
            </p>
            <div className="flex flex-wrap gap-1 mt-1">
              {Array.from(numerosGrid)
                .sort((a, b) => a - b)
                .map(num => (
                  <span key={num} className="bg-blue-700 text-white px-2 py-0.5 rounded-full text-xs font-semibold">
                    {String(num).padStart(2, '0')}
                  </span>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1">
            <Button
              onClick={gerarJogoAleatorio}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold text-xs py-1 h-auto"
            >
              🎲 Aleatório
            </Button>
            <Button
              onClick={limparSelecao}
              variant="outline"
              className="font-semibold text-xs py-1 h-auto"
            >
              🗑️ Limpar
            </Button>
            <Button
              onClick={adicionarAoCarrinho}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold text-xs py-1 h-auto"
            >
              ➕ Adicionar
            </Button>
          </div>

          {carrinho.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm font-semibold text-green-900 mb-2">
                🛒 Carrinho de Apostas ({carrinho.length})
              </p>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {carrinho.map((jogo, index) => (
                  <div key={index} className="flex items-center justify-between bg-white p-2 rounded border border-green-200">
                    <span className="text-sm text-gray-700">
                      Aposta {index + 1}: {jogo.join(', ')}
                    </span>
                    <button
                      onClick={() => removerDoCarrinho(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <Button
                  onClick={() => setCarrinho([])}
                  variant="outline"
                  className="text-red-600"
                >
                  🗑️ Limpar Carrinho
                </Button>
                <Button
                  onClick={salvarTodasApostas}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold"
                >
                  💾 Salvar Todas ({carrinho.length})
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Aba: Apostas Salvas */}
        <TabsContent value="registradas" className="p-4 space-y-4">
          {apostasFiltradas.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm font-semibold text-blue-900 mb-2">Resumo do Bolão</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-gray-600">Total de Jogos</p>
                  <p className="text-lg font-bold text-blue-700">{apostasFiltradas.length}</p>
                </div>
                <div>
                  <p className="text-gray-600">Total</p>
                  <p className="text-lg font-bold text-blue-700">R$ {(apostasFiltradas.length * 25).toFixed(2)}</p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {apostasFiltradas.length > 0 ? (
              apostasFiltradas.map((aposta, index) => (
                <div key={aposta.id} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-gray-800 mb-1">{index + 1}. {aposta.nome}</p>
                  <p className="text-xs text-gray-600">Números: {aposta.numeros.join(', ')}</p>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">Nenhuma aposta salva</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={exportarPDF}
              disabled={apostasFiltradas.length === 0}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold flex items-center justify-center gap-2"
            >
              <Download size={16} /> PDF
            </Button>
            <Button
              onClick={finalizarBolao}
              disabled={apostasFiltradas.length === 0}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold"
            >
              ✅ Finalizar Bolão
            </Button>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                className="w-full"
                disabled={apostasFiltradas.length === 0}
              >
                <Trash2 size={16} className="mr-2" /> Limpar Todas
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Limpar Todas as Apostas?</AlertDialogTitle>
                <AlertDialogDescription>
                  Esta ação não pode ser desfeita. Todas as apostas serão removidas.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className="flex gap-2">
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={limparTodasApostas} className="bg-red-600">
                  Limpar
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        </TabsContent>

        {/* Aba: Repetir Jogo */}
        <TabsContent value="repetir" className="p-4 space-y-4">
          {jogosProntaOrdenados.length > 0 ? (
            <>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {jogosProntaOrdenados.map((jogo) => (
                  <div
                    key={jogo.id}
                    onClick={() => selecionarParaRepetir(jogo.id)}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                      jogosSelecionadosRepetir.has(jogo.id)
                        ? 'bg-blue-100 border-blue-500'
                        : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="text-sm font-semibold text-gray-800">{jogo.nome}</p>
                    <p className="text-xs text-gray-600">Números: {jogo.numeros.join(', ')}</p>
                  </div>
                ))}
              </div>

              <Button
                onClick={repetirJogosSelecionados}
                disabled={jogosSelecionadosRepetir.size === 0}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
              >
                ✅ Repetir Selecionados ({jogosSelecionadosRepetir.size})
              </Button>
            </>
          ) : (
            <p className="text-center text-gray-500 py-8">Nenhum jogo disponível para repetição</p>
          )}
        </TabsContent>

        {/* Aba: REG+ */}
        <TabsContent value="reg-plus" className="p-4">
          <div className="text-center py-8">
            <AlertCircle size={32} className="mx-auto text-gray-400 mb-2" />
            <p className="text-gray-600">Funcionalidades adicionais em breve</p>
          </div>
        </TabsContent>

        {/* Aba: ADM */}
        <TabsContent value="adm" className="p-4 space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-yellow-900 mb-3">Controle de Acesso</p>
            
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Senha do Administrador:</label>
              <Input
                type="password"
                placeholder="Digite a senha"
                value={senhaAdmin}
                onChange={(e) => setSenhaAdmin(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={bloquearBolao}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold flex items-center justify-center gap-2"
              >
                <Lock size={16} /> Bloquear
              </Button>
              <Button
                onClick={desbloquearBolao}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center justify-center gap-2"
              >
                <Unlock size={16} /> Desbloquear
              </Button>
            </div>
          </div>

          <div className={`p-4 rounded-lg ${adminState.bloqueado ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
            <p className="text-sm font-semibold mb-2">
              {adminState.bloqueado ? '🔒 Bolão Bloqueado' : '🔓 Bolão Desbloqueado'}
            </p>
            <p className={`text-xs ${adminState.bloqueado ? 'text-red-700' : 'text-green-700'}`}>
              {adminState.bloqueado
                ? 'Nenhuma nova aposta pode ser registrada'
                : 'Vendedores podem registrar novas apostas'}
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
