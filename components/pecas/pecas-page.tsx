"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PecaForm } from "./peca-form"
import { PecaDetails } from "./peca-details"
import { MovimentacaoForm } from "./movimentacao-form"
import { Search, Plus, Package, AlertTriangle, TrendingUp, TrendingDown, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock data - em produção viria de uma API/banco de dados
const mockPecas = [
  {
    id: 1,
    codigo: "OF001",
    nome: "Óleo Motor 5W30",
    categoria: "Lubrificantes",
    marca: "Castrol",
    unidade: "Litro",
    precoCompra: 25.0,
    precoVenda: 45.0,
    estoque: 15,
    estoqueMinimo: 5,
    estoqueMaximo: 50,
    localizacao: "A1-B2",
    fornecedor: "Auto Peças Silva",
    dataCadastro: "2024-01-15",
    status: "ativo",
    ultimaMovimentacao: "2024-03-10",
  },
  {
    id: 2,
    codigo: "FT002",
    nome: "Filtro de Ar",
    categoria: "Filtros",
    marca: "Mann",
    unidade: "Unidade",
    precoCompra: 35.0,
    precoVenda: 65.0,
    estoque: 3,
    estoqueMinimo: 5,
    estoqueMaximo: 30,
    localizacao: "B2-C1",
    fornecedor: "Filtros & Cia",
    dataCadastro: "2024-02-20",
    status: "ativo",
    ultimaMovimentacao: "2024-03-15",
  },
  {
    id: 3,
    codigo: "PF003",
    nome: "Pastilha de Freio Dianteira",
    categoria: "Freios",
    marca: "Bosch",
    unidade: "Jogo",
    precoCompra: 85.0,
    precoVenda: 150.0,
    estoque: 8,
    estoqueMinimo: 3,
    estoqueMaximo: 20,
    localizacao: "C1-D3",
    fornecedor: "Freios Premium",
    dataCadastro: "2024-03-10",
    status: "ativo",
    ultimaMovimentacao: "2024-03-12",
  },
  {
    id: 4,
    codigo: "AM004",
    nome: "Amortecedor Traseiro",
    categoria: "Suspensão",
    marca: "Monroe",
    unidade: "Unidade",
    precoCompra: 120.0,
    precoVenda: 220.0,
    estoque: 0,
    estoqueMinimo: 2,
    estoqueMaximo: 10,
    localizacao: "D3-E1",
    fornecedor: "Suspensão Total",
    dataCadastro: "2024-01-25",
    status: "ativo",
    ultimaMovimentacao: "2024-03-08",
  },
]

const mockMovimentacoes = [
  {
    id: 1,
    pecaId: 1,
    pecaNome: "Óleo Motor 5W30",
    tipo: "entrada",
    quantidade: 10,
    valor: 25.0,
    data: "2024-03-10",
    observacao: "Compra para reposição de estoque",
    usuario: "Admin",
  },
  {
    id: 2,
    pecaId: 2,
    pecaNome: "Filtro de Ar",
    tipo: "saida",
    quantidade: 2,
    valor: 65.0,
    data: "2024-03-15",
    observacao: "Usado no serviço #123 - Honda Civic",
    usuario: "Admin",
  },
  {
    id: 3,
    pecaId: 4,
    pecaNome: "Amortecedor Traseiro",
    tipo: "saida",
    quantidade: 2,
    valor: 220.0,
    data: "2024-03-08",
    observacao: "Usado no serviço #121 - Toyota Corolla",
    usuario: "Admin",
  },
]

export function PecasPage() {
  const [pecas, setPecas] = useState(mockPecas)
  const [movimentacoes, setMovimentacoes] = useState(mockMovimentacoes)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [showMovimentacao, setShowMovimentacao] = useState(false)
  const [selectedPeca, setSelectedPeca] = useState<any>(null)
  const [editingPeca, setEditingPeca] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("estoque")

  const filteredPecas = pecas.filter(
    (peca) =>
      peca.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      peca.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      peca.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
      peca.marca.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const pecasEstoqueBaixo = pecas.filter((peca) => peca.estoque <= peca.estoqueMinimo)
  const pecasEstoqueZero = pecas.filter((peca) => peca.estoque === 0)

  const handleAddPeca = (novaPeca: any) => {
    const peca = {
      ...novaPeca,
      id: Math.max(...pecas.map((p) => p.id)) + 1,
      dataCadastro: new Date().toISOString().split("T")[0],
      status: "ativo",
      ultimaMovimentacao: new Date().toISOString().split("T")[0],
    }
    setPecas([...pecas, peca])
    setShowForm(false)
  }

  const handleEditPeca = (pecaAtualizada: any) => {
    setPecas(pecas.map((p) => (p.id === pecaAtualizada.id ? pecaAtualizada : p)))
    setEditingPeca(null)
  }

  const handleDeletePeca = (id: number) => {
    setPecas(pecas.filter((p) => p.id !== id))
    setSelectedPeca(null)
  }

  const handleMovimentacao = (movimentacao: any) => {
    const novaMovimentacao = {
      ...movimentacao,
      id: Math.max(...movimentacoes.map((m) => m.id)) + 1,
      data: new Date().toISOString().split("T")[0],
      usuario: "Admin",
    }

    // Atualizar estoque da peça
    const pecaAtualizada = pecas.find((p) => p.id === movimentacao.pecaId)
    if (pecaAtualizada) {
      const novoEstoque =
        movimentacao.tipo === "entrada"
          ? pecaAtualizada.estoque + movimentacao.quantidade
          : pecaAtualizada.estoque - movimentacao.quantidade

      setPecas(
        pecas.map((p) =>
          p.id === movimentacao.pecaId
            ? { ...p, estoque: Math.max(0, novoEstoque), ultimaMovimentacao: novaMovimentacao.data }
            : p,
        ),
      )
    }

    setMovimentacoes([novaMovimentacao, ...movimentacoes])
    setShowMovimentacao(false)
  }

  if (showForm) {
    return (
      <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Nova Peça</h1>
              <p className="text-muted-foreground">Cadastre uma nova peça no estoque</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setShowForm(false)}>
            Cancelar
          </Button>
        </div>
        <PecaForm onSubmit={handleAddPeca} onCancel={() => setShowForm(false)} />
      </div>
    )
  }

  if (editingPeca) {
    return (
      <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Editar Peça</h1>
              <p className="text-muted-foreground">Edite as informações da peça</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setEditingPeca(null)}>
            Cancelar
          </Button>
        </div>
        <PecaForm peca={editingPeca} onSubmit={handleEditPeca} onCancel={() => setEditingPeca(null)} />
      </div>
    )
  }

  if (showMovimentacao) {
    return (
      <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Nova Movimentação</h1>
              <p className="text-muted-foreground">Registre entrada ou saída de peças</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setShowMovimentacao(false)}>
            Cancelar
          </Button>
        </div>
        <MovimentacaoForm pecas={pecas} onSubmit={handleMovimentacao} onCancel={() => setShowMovimentacao(false)} />
      </div>
    )
  }

  if (selectedPeca) {
    return (
      <PecaDetails
        peca={selectedPeca}
        movimentacoes={movimentacoes.filter((m) => m.pecaId === selectedPeca.id)}
        onBack={() => setSelectedPeca(null)}
        onEdit={() => {
          setEditingPeca(selectedPeca)
          setSelectedPeca(null)
        }}
        onDelete={() => handleDeletePeca(selectedPeca.id)}
      />
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Controle de Peças</h1>
            <p className="text-muted-foreground">Gerencie seu estoque de peças</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setShowMovimentacao(true)}>
            <TrendingUp className="w-4 h-4 mr-2" />
            Movimentação
          </Button>
          <Button onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nova Peça
          </Button>
        </div>
      </div>

      {/* Alertas */}
      {(pecasEstoqueZero.length > 0 || pecasEstoqueBaixo.length > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          {pecasEstoqueZero.length > 0 && (
            <Card className="border-destructive">
              <CardHeader className="pb-3">
                <CardTitle className="text-destructive flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Estoque Zerado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">{pecasEstoqueZero.length} peça(s) sem estoque</p>
                <div className="space-y-1">
                  {pecasEstoqueZero.slice(0, 3).map((peca) => (
                    <p key={peca.id} className="text-xs">
                      {peca.codigo} - {peca.nome}
                    </p>
                  ))}
                  {pecasEstoqueZero.length > 3 && (
                    <p className="text-xs text-muted-foreground">+{pecasEstoqueZero.length - 3} mais...</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {pecasEstoqueBaixo.length > 0 && (
            <Card className="border-orange-500">
              <CardHeader className="pb-3">
                <CardTitle className="text-orange-500 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Estoque Baixo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  {pecasEstoqueBaixo.length} peça(s) com estoque baixo
                </p>
                <div className="space-y-1">
                  {pecasEstoqueBaixo.slice(0, 3).map((peca) => (
                    <p key={peca.id} className="text-xs">
                      {peca.codigo} - {peca.nome} ({peca.estoque} un.)
                    </p>
                  ))}
                  {pecasEstoqueBaixo.length > 3 && (
                    <p className="text-xs text-muted-foreground">+{pecasEstoqueBaixo.length - 3} mais...</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="estoque">Estoque</TabsTrigger>
          <TabsTrigger value="movimentacoes">Movimentações</TabsTrigger>
        </TabsList>

        <TabsContent value="estoque" className="space-y-4">
          {/* Search */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar peças..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Badge variant="secondary">{filteredPecas.length} peças</Badge>
          </div>

          {/* Peças Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredPecas.map((peca) => (
              <Card
                key={peca.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedPeca(peca)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{peca.nome}</CardTitle>
                    <Badge
                      variant={
                        peca.estoque === 0
                          ? "destructive"
                          : peca.estoque <= peca.estoqueMinimo
                            ? "secondary"
                            : "default"
                      }
                    >
                      {peca.estoque === 0 ? "Sem estoque" : peca.estoque <= peca.estoqueMinimo ? "Baixo" : "OK"}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm font-mono">{peca.codigo}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Package className="w-4 h-4 mr-2" />
                    {peca.categoria} • {peca.marca}
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estoque:</span>
                    <span className="font-medium">
                      {peca.estoque} {peca.unidade}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Localização:</span>
                    <span className="font-medium">{peca.localizacao}</span>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Compra:</span>
                      <span className="font-medium">R$ {peca.precoCompra.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Venda:</span>
                      <span className="font-medium">R$ {peca.precoVenda.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPecas.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma peça encontrada</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="movimentacoes" className="space-y-4">
          <div className="space-y-4">
            {movimentacoes.map((mov) => (
              <Card key={mov.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          mov.tipo === "entrada" ? "bg-green-500/10" : "bg-red-500/10"
                        }`}
                      >
                        {mov.tipo === "entrada" ? (
                          <TrendingUp className="w-5 h-5 text-green-500" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{mov.pecaNome}</p>
                        <p className="text-sm text-muted-foreground">{mov.observacao}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(mov.data).toLocaleDateString("pt-BR")} • {mov.usuario}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {mov.tipo === "entrada" ? "+" : "-"}
                        {mov.quantidade} un.
                      </p>
                      <p className="text-sm text-muted-foreground">R$ {mov.valor.toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
