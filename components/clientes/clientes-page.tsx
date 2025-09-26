"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ClienteForm } from "./cliente-form"
import { ClienteDetails } from "./cliente-details"
import { Search, Plus, Phone, Mail, MapPin, ArrowLeft } from "lucide-react"
import Link from "next/link"

const mockClientes = [
  {
    id: 1,
    nome: "João Silva",
    email: "joao.silva@email.com",
    telefone: "(11) 99999-9999",
    cpf: "123.456.789-00",
    endereco: "Rua das Flores, 123 - São Paulo, SP",
    cep: "01234-567",
    dataCadastro: "2024-01-15",
    status: "ativo",
    totalServicos: 3,
    valorTotal: 850.0,
  },
  {
    id: 2,
    nome: "Maria Santos",
    email: "maria.santos@email.com",
    telefone: "(11) 88888-8888",
    cpf: "987.654.321-00",
    endereco: "Av. Principal, 456 - São Paulo, SP",
    cep: "01234-890",
    dataCadastro: "2024-02-20",
    status: "ativo",
    totalServicos: 2,
    valorTotal: 650.0,
  },
  {
    id: 3,
    nome: "Pedro Costa",
    email: "pedro.costa@email.com",
    telefone: "(11) 77777-7777",
    cpf: "456.789.123-00",
    endereco: "Rua do Comércio, 789 - São Paulo, SP",
    cep: "01234-123",
    dataCadastro: "2024-03-10",
    status: "ativo",
    totalServicos: 1,
    valorTotal: 280.0,
  },
  {
    id: 4,
    nome: "Ana Oliveira",
    email: "ana.oliveira@email.com",
    telefone: "(11) 66666-6666",
    cpf: "789.123.456-00",
    endereco: "Rua Nova, 321 - São Paulo, SP",
    cep: "01234-456",
    dataCadastro: "2024-04-05",
    status: "ativo",
    totalServicos: 4,
    valorTotal: 1200.0,
  },
]

export function ClientesPage() {
  const [clientes, setClientes] = useState(mockClientes)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [selectedCliente, setSelectedCliente] = useState<any>(null)
  const [editingCliente, setEditingCliente] = useState<any>(null)

  const filteredClientes = clientes.filter(
    (cliente) =>
      cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.telefone.includes(searchTerm) ||
      cliente.cpf.includes(searchTerm),
  )

  const handleAddCliente = (novoCliente: any) => {
    const cliente = {
      ...novoCliente,
      id: Math.max(...clientes.map((c) => c.id)) + 1,
      dataCadastro: new Date().toISOString().split("T")[0],
      totalServicos: 0,
      valorTotal: 0,
      status: "ativo",
    }
    setClientes([...clientes, cliente])
    setShowForm(false)
  }

  const handleEditCliente = (clienteAtualizado: any) => {
    setClientes(clientes.map((c) => (c.id === clienteAtualizado.id ? clienteAtualizado : c)))
    setEditingCliente(null)
  }

  const handleDeleteCliente = (id: number) => {
    setClientes(clientes.filter((c) => c.id !== id))
    setSelectedCliente(null)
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
              <h1 className="text-3xl font-bold text-foreground">Novo Cliente</h1>
              <p className="text-muted-foreground">Cadastre um novo cliente</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setShowForm(false)}>
            Cancelar
          </Button>
        </div>
        <ClienteForm onSubmit={handleAddCliente} onCancel={() => setShowForm(false)} />
      </div>
    )
  }

  if (editingCliente) {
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
              <h1 className="text-3xl font-bold text-foreground">Editar Cliente</h1>
              <p className="text-muted-foreground">Edite as informações do cliente</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setEditingCliente(null)}>
            Cancelar
          </Button>
        </div>
        <ClienteForm cliente={editingCliente} onSubmit={handleEditCliente} onCancel={() => setEditingCliente(null)} />
      </div>
    )
  }

  if (selectedCliente) {
    return (
      <ClienteDetails
        cliente={selectedCliente}
        onBack={() => setSelectedCliente(null)}
        onEdit={() => {
          setEditingCliente(selectedCliente)
          setSelectedCliente(null)
        }}
        onDelete={() => handleDeleteCliente(selectedCliente.id)}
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
            <h1 className="text-3xl font-bold text-foreground">Clientes</h1>
            <p className="text-muted-foreground">Gerencie seus clientes</p>
          </div>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Cliente
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Buscar clientes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Badge variant="secondary">{filteredClientes.length} clientes</Badge>
      </div>

      {/* Clientes Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredClientes.map((cliente) => (
          <Card
            key={cliente.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedCliente(cliente)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{cliente.nome}</CardTitle>
                <Badge variant={cliente.status === "ativo" ? "default" : "secondary"}>{cliente.status}</Badge>
              </div>
              <CardDescription className="text-sm">{cliente.cpf}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="w-4 h-4 mr-2" />
                {cliente.email}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="w-4 h-4 mr-2" />
                {cliente.telefone}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mr-2" />
                {cliente.endereco.split(" - ")[1]}
              </div>
              <div className="pt-2 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Serviços:</span>
                  <span className="font-medium">{cliente.totalServicos}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total gasto:</span>
                  <span className="font-medium">R$ {cliente.valorTotal.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClientes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum cliente encontrado</p>
        </div>
      )}
    </div>
  )
}
