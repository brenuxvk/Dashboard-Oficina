"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CarroForm } from "./carro-form"
import { CarroDetails } from "./carro-details"
import { Search, Plus, Calendar, Gauge, User, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock data - em produção viria de uma API/banco de dados
const mockCarros = [
  {
    id: 1,
    placa: "ABC-1234",
    marca: "Honda",
    modelo: "Civic",
    ano: 2020,
    cor: "Prata",
    combustivel: "Flex",
    quilometragem: 45000,
    chassi: "9BWZZZ377VT004251",
    renavam: "12345678901",
    clienteId: 1,
    clienteNome: "João Silva",
    dataCadastro: "2024-01-15",
    status: "ativo",
    proximaRevisao: "2024-04-15",
    totalServicos: 5,
    valorTotal: 2450.0,
  },
  {
    id: 2,
    placa: "DEF-5678",
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2019,
    cor: "Branco",
    combustivel: "Flex",
    quilometragem: 62000,
    chassi: "9BWZZZ377VT004252",
    renavam: "12345678902",
    clienteId: 2,
    clienteNome: "Maria Santos",
    dataCadastro: "2024-02-20",
    status: "ativo",
    proximaRevisao: "2024-05-20",
    totalServicos: 3,
    valorTotal: 1200.0,
  },
  {
    id: 3,
    placa: "GHI-9012",
    marca: "Ford",
    modelo: "Focus",
    ano: 2021,
    cor: "Azul",
    combustivel: "Flex",
    quilometragem: 28000,
    chassi: "9BWZZZ377VT004253",
    renavam: "12345678903",
    clienteId: 3,
    clienteNome: "Pedro Costa",
    dataCadastro: "2024-03-10",
    status: "inativo",
    proximaRevisao: "2024-06-10",
    totalServicos: 1,
    valorTotal: 350.0,
  },
]

export function CarrosPage() {
  const [carros, setCarros] = useState(mockCarros)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [selectedCarro, setSelectedCarro] = useState<any>(null)
  const [editingCarro, setEditingCarro] = useState<any>(null)

  const filteredCarros = carros.filter(
    (carro) =>
      carro.placa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carro.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carro.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carro.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carro.chassi.includes(searchTerm),
  )

  const handleAddCarro = (novoCarro: any) => {
    const carro = {
      ...novoCarro,
      id: Math.max(...carros.map((c) => c.id)) + 1,
      dataCadastro: new Date().toISOString().split("T")[0],
      totalServicos: 0,
      valorTotal: 0,
      status: "ativo",
    }
    setCarros([...carros, carro])
    setShowForm(false)
  }

  const handleEditCarro = (carroAtualizado: any) => {
    setCarros(carros.map((c) => (c.id === carroAtualizado.id ? carroAtualizado : c)))
    setEditingCarro(null)
  }

  const handleDeleteCarro = (id: number) => {
    setCarros(carros.filter((c) => c.id !== id))
    setSelectedCarro(null)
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
              <h1 className="text-3xl font-bold text-foreground">Novo Carro</h1>
              <p className="text-muted-foreground">Cadastre um novo veículo</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setShowForm(false)}>
            Cancelar
          </Button>
        </div>
        <CarroForm onSubmit={handleAddCarro} onCancel={() => setShowForm(false)} />
      </div>
    )
  }

  if (editingCarro) {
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
              <h1 className="text-3xl font-bold text-foreground">Editar Carro</h1>
              <p className="text-muted-foreground">Edite as informações do veículo</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setEditingCarro(null)}>
            Cancelar
          </Button>
        </div>
        <CarroForm carro={editingCarro} onSubmit={handleEditCarro} onCancel={() => setEditingCarro(null)} />
      </div>
    )
  }

  if (selectedCarro) {
    return (
      <CarroDetails
        carro={selectedCarro}
        onBack={() => setSelectedCarro(null)}
        onEdit={() => {
          setEditingCarro(selectedCarro)
          setSelectedCarro(null)
        }}
        onDelete={() => handleDeleteCarro(selectedCarro.id)}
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
            <h1 className="text-3xl font-bold text-foreground">Carros</h1>
            <p className="text-muted-foreground">Gerencie os veículos dos seus clientes</p>
          </div>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Carro
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Buscar por placa, marca, modelo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Badge variant="secondary">{filteredCarros.length} carros</Badge>
      </div>

      {/* Carros Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCarros.map((carro) => (
          <Card
            key={carro.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedCarro(carro)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  {carro.marca} {carro.modelo}
                </CardTitle>
                <Badge variant={carro.status === "ativo" ? "default" : "secondary"}>{carro.status}</Badge>
              </div>
              <CardDescription className="text-sm font-mono">{carro.placa}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <User className="w-4 h-4 mr-2" />
                {carro.clienteNome}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="w-4 h-4 mr-2" />
                {carro.ano} • {carro.cor}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Gauge className="w-4 h-4 mr-2" />
                {carro.quilometragem.toLocaleString()} km
              </div>
              <div className="pt-2 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Serviços:</span>
                  <span className="font-medium">{carro.totalServicos}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total gasto:</span>
                  <span className="font-medium">R$ {carro.valorTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Próxima revisão:</span>
                  <span className="font-medium text-xs">
                    {new Date(carro.proximaRevisao).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCarros.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum carro encontrado</p>
        </div>
      )}
    </div>
  )
}
