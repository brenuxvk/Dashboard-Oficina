"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { OrcamentoForm } from "./orcamento-form"
import { OrcamentoDetails } from "./orcamento-details"
import { Search, Plus, FileText, Clock, CheckCircle, DollarSign, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock data - em produção viria de uma API/banco de dados
const mockOrcamentos = [
  {
    id: 1,
    numero: "ORC-2024-001",
    clienteId: 1,
    clienteNome: "João Silva",
    carroId: 1,
    carroInfo: "Honda Civic 2020 - ABC-1234",
    dataOrcamento: "2024-03-15",
    dataValidade: "2024-04-15",
    status: "aprovado",
    prioridade: "normal",
    quilometragem: 45000,
    observacoes: "Cliente relatou ruído no motor",
    servicos: [
      {
        id: 1,
        descricao: "Troca de óleo e filtros",
        categoria: "Manutenção Preventiva",
        valorMaoObra: 80.0,
        tempoPrevisto: 60,
      },
      {
        id: 2,
        descricao: "Alinhamento e balanceamento",
        categoria: "Suspensão",
        valorMaoObra: 120.0,
        tempoPrevisto: 90,
      },
    ],
    pecas: [
      {
        id: 1,
        pecaId: 1,
        nome: "Óleo Motor 5W30",
        quantidade: 4,
        valorUnitario: 45.0,
        valorTotal: 180.0,
      },
      {
        id: 2,
        pecaId: 2,
        nome: "Filtro de Ar",
        quantidade: 1,
        valorUnitario: 65.0,
        valorTotal: 65.0,
      },
    ],
    valorServicos: 200.0,
    valorPecas: 245.0,
    desconto: 0.0,
    valorTotal: 445.0,
    dataAprovacao: "2024-03-16",
    dataInicio: "2024-03-17",
    dataConclusao: null,
    responsavel: "Admin",
  },
  {
    id: 2,
    numero: "ORC-2024-002",
    clienteId: 2,
    clienteNome: "Maria Santos",
    carroId: 2,
    carroInfo: "Toyota Corolla 2019 - DEF-5678",
    dataOrcamento: "2024-03-18",
    dataValidade: "2024-04-18",
    status: "pendente",
    prioridade: "alta",
    quilometragem: 62000,
    observacoes: "Revisão dos 60.000km",
    servicos: [
      {
        id: 1,
        descricao: "Revisão completa 60.000km",
        categoria: "Manutenção Preventiva",
        valorMaoObra: 350.0,
        tempoPrevisto: 240,
      },
    ],
    pecas: [
      {
        id: 1,
        pecaId: 3,
        nome: "Pastilha de Freio Dianteira",
        quantidade: 1,
        valorUnitario: 150.0,
        valorTotal: 150.0,
      },
    ],
    valorServicos: 350.0,
    valorPecas: 150.0,
    desconto: 25.0,
    valorTotal: 475.0,
    dataAprovacao: null,
    dataInicio: null,
    dataConclusao: null,
    responsavel: "Admin",
  },
  {
    id: 3,
    numero: "ORC-2024-003",
    clienteId: 3,
    clienteNome: "Pedro Costa",
    carroId: 3,
    carroInfo: "Ford Focus 2021 - GHI-9012",
    dataOrcamento: "2024-03-20",
    dataValidade: "2024-04-20",
    status: "concluido",
    prioridade: "normal",
    quilometragem: 28000,
    observacoes: "Serviço concluído com sucesso",
    servicos: [
      {
        id: 1,
        descricao: "Troca de pastilhas de freio",
        categoria: "Freios",
        valorMaoObra: 100.0,
        tempoPrevisto: 120,
      },
    ],
    pecas: [
      {
        id: 1,
        pecaId: 3,
        nome: "Pastilha de Freio Dianteira",
        quantidade: 1,
        valorUnitario: 150.0,
        valorTotal: 150.0,
      },
    ],
    valorServicos: 100.0,
    valorPecas: 150.0,
    desconto: 0.0,
    valorTotal: 250.0,
    dataAprovacao: "2024-03-20",
    dataInicio: "2024-03-21",
    dataConclusao: "2024-03-21",
    responsavel: "Admin",
  },
]

export function OrcamentosPage() {
  const [orcamentos, setOrcamentos] = useState(mockOrcamentos)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [selectedOrcamento, setSelectedOrcamento] = useState<any>(null)
  const [editingOrcamento, setEditingOrcamento] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("todos")

  const filteredOrcamentos = orcamentos.filter((orc) => {
    const matchesSearch =
      orc.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orc.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orc.carroInfo.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesTab =
      activeTab === "todos" ||
      (activeTab === "pendentes" && orc.status === "pendente") ||
      (activeTab === "aprovados" && orc.status === "aprovado") ||
      (activeTab === "em-andamento" && orc.status === "em-andamento") ||
      (activeTab === "concluidos" && orc.status === "concluido")

    return matchesSearch && matchesTab
  })

  const stats = {
    total: orcamentos.length,
    pendentes: orcamentos.filter((o) => o.status === "pendente").length,
    aprovados: orcamentos.filter((o) => o.status === "aprovado").length,
    emAndamento: orcamentos.filter((o) => o.status === "em-andamento").length,
    concluidos: orcamentos.filter((o) => o.status === "concluido").length,
    valorTotal: orcamentos.reduce((acc, orc) => acc + orc.valorTotal, 0),
  }

  const handleAddOrcamento = (novoOrcamento: any) => {
    const orcamento = {
      ...novoOrcamento,
      id: Math.max(...orcamentos.map((o) => o.id)) + 1,
      numero: `ORC-2024-${String(orcamentos.length + 1).padStart(3, "0")}`,
      dataOrcamento: new Date().toISOString().split("T")[0],
      status: "pendente",
      responsavel: "Admin",
    }
    setOrcamentos([...orcamentos, orcamento])
    setShowForm(false)
  }

  const handleEditOrcamento = (orcamentoAtualizado: any) => {
    setOrcamentos(orcamentos.map((o) => (o.id === orcamentoAtualizado.id ? orcamentoAtualizado : o)))
    setEditingOrcamento(null)
  }

  const handleDeleteOrcamento = (id: number) => {
    setOrcamentos(orcamentos.filter((o) => o.id !== id))
    setSelectedOrcamento(null)
  }

  const handleStatusChange = (id: number, novoStatus: string) => {
    const dataAtual = new Date().toISOString().split("T")[0]
    setOrcamentos(
      orcamentos.map((o) => {
        if (o.id === id) {
          const updates: any = { status: novoStatus }
          if (novoStatus === "aprovado" && !o.dataAprovacao) {
            updates.dataAprovacao = dataAtual
          }
          if (novoStatus === "em-andamento" && !o.dataInicio) {
            updates.dataInicio = dataAtual
          }
          if (novoStatus === "concluido" && !o.dataConclusao) {
            updates.dataConclusao = dataAtual
          }
          return { ...o, ...updates }
        }
        return o
      }),
    )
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
              <h1 className="text-3xl font-bold text-foreground">Novo Orçamento</h1>
              <p className="text-muted-foreground">Crie um novo orçamento de serviço</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setShowForm(false)}>
            Cancelar
          </Button>
        </div>
        <OrcamentoForm onSubmit={handleAddOrcamento} onCancel={() => setShowForm(false)} />
      </div>
    )
  }

  if (editingOrcamento) {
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
              <h1 className="text-3xl font-bold text-foreground">Editar Orçamento</h1>
              <p className="text-muted-foreground">Edite as informações do orçamento</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setEditingOrcamento(null)}>
            Cancelar
          </Button>
        </div>
        <OrcamentoForm
          orcamento={editingOrcamento}
          onSubmit={handleEditOrcamento}
          onCancel={() => setEditingOrcamento(null)}
        />
      </div>
    )
  }

  if (selectedOrcamento) {
    return (
      <OrcamentoDetails
        orcamento={selectedOrcamento}
        onBack={() => setSelectedOrcamento(null)}
        onEdit={() => {
          setEditingOrcamento(selectedOrcamento)
          setSelectedOrcamento(null)
        }}
        onDelete={() => handleDeleteOrcamento(selectedOrcamento.id)}
        onStatusChange={(novoStatus) => handleStatusChange(selectedOrcamento.id, novoStatus)}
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
            <h1 className="text-3xl font-bold text-foreground">Orçamentos e Serviços</h1>
            <p className="text-muted-foreground">Gerencie orçamentos e acompanhe serviços</p>
          </div>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Orçamento
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendentes}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Aprovados</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.aprovados}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Concluídos</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.concluidos}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {stats.valorTotal.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="todos">Todos</TabsTrigger>
          <TabsTrigger value="pendentes">Pendentes</TabsTrigger>
          <TabsTrigger value="aprovados">Aprovados</TabsTrigger>
          <TabsTrigger value="em-andamento">Em Andamento</TabsTrigger>
          <TabsTrigger value="concluidos">Concluídos</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {/* Search */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar orçamentos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Badge variant="secondary">{filteredOrcamentos.length} orçamentos</Badge>
          </div>

          {/* Orçamentos List */}
          <div className="space-y-4">
            {filteredOrcamentos.map((orcamento) => (
              <Card
                key={orcamento.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedOrcamento(orcamento)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-4">
                        <h3 className="text-lg font-semibold">{orcamento.numero}</h3>
                        <Badge
                          variant={
                            orcamento.status === "pendente"
                              ? "secondary"
                              : orcamento.status === "aprovado"
                                ? "default"
                                : orcamento.status === "em-andamento"
                                  ? "secondary"
                                  : "default"
                          }
                          className={
                            orcamento.status === "pendente"
                              ? "bg-orange-500/10 text-orange-500"
                              : orcamento.status === "aprovado"
                                ? "bg-green-500/10 text-green-500"
                                : orcamento.status === "em-andamento"
                                  ? "bg-blue-500/10 text-blue-500"
                                  : "bg-gray-500/10 text-gray-500"
                          }
                        >
                          {orcamento.status === "pendente"
                            ? "Pendente"
                            : orcamento.status === "aprovado"
                              ? "Aprovado"
                              : orcamento.status === "em-andamento"
                                ? "Em Andamento"
                                : "Concluído"}
                        </Badge>
                        {orcamento.prioridade === "alta" && (
                          <Badge variant="destructive" className="text-xs">
                            Alta Prioridade
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>
                          <strong>Cliente:</strong> {orcamento.clienteNome}
                        </p>
                        <p>
                          <strong>Veículo:</strong> {orcamento.carroInfo}
                        </p>
                        <p>
                          <strong>Data:</strong> {new Date(orcamento.dataOrcamento).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="text-2xl font-bold">R$ {orcamento.valorTotal.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">
                        <p>Serviços: R$ {orcamento.valorServicos.toFixed(2)}</p>
                        <p>Peças: R$ {orcamento.valorPecas.toFixed(2)}</p>
                        {orcamento.desconto > 0 && <p>Desconto: R$ {orcamento.desconto.toFixed(2)}</p>}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredOrcamentos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum orçamento encontrado</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
