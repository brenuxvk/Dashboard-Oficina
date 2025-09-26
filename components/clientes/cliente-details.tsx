"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Trash2, Phone, Mail, MapPin, Calendar, Car } from "lucide-react"

interface ClienteDetailsProps {
  cliente: any
  onBack: () => void
  onEdit: () => void
  onDelete: () => void
}

// Mock data para histórico de serviços
const mockHistorico = [
  {
    id: 1,
    data: "2024-03-15",
    carro: "Honda Civic 2020",
    servico: "Troca de óleo e filtros",
    valor: 280.0,
    status: "Concluído",
  },
  {
    id: 2,
    data: "2024-02-20",
    carro: "Honda Civic 2020",
    servico: "Revisão completa",
    valor: 850.0,
    status: "Concluído",
  },
  {
    id: 3,
    data: "2024-01-10",
    carro: "Honda Civic 2020",
    servico: "Alinhamento e balanceamento",
    valor: 120.0,
    status: "Concluído",
  },
]

export function ClienteDetails({ cliente, onBack, onEdit, onDelete }: ClienteDetailsProps) {
  return (
    <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{cliente.nome}</h1>
            <p className="text-muted-foreground">Detalhes do cliente</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={onEdit}>
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Button>
          <Button variant="destructive" onClick={onDelete}>
            <Trash2 className="w-4 h-4 mr-2" />
            Excluir
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Informações Pessoais */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Informações Pessoais</CardTitle>
              <Badge variant={cliente.status === "ativo" ? "default" : "secondary"}>{cliente.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nome Completo</p>
                <p className="text-sm">{cliente.nome}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">CPF</p>
                <p className="text-sm">{cliente.cpf}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{cliente.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{cliente.telefone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{cliente.endereco}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  Cliente desde {new Date(cliente.dataCadastro).toLocaleDateString("pt-BR")}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas */}
        <Card>
          <CardHeader>
            <CardTitle>Estatísticas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-primary">{cliente.totalServicos}</div>
              <p className="text-sm text-muted-foreground">Serviços realizados</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-green-500">R$ {cliente.valorTotal.toFixed(2)}</div>
              <p className="text-sm text-muted-foreground">Total gasto</p>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-blue-500">
                R$ {cliente.totalServicos > 0 ? (cliente.valorTotal / cliente.totalServicos).toFixed(2) : "0.00"}
              </div>
              <p className="text-sm text-muted-foreground">Ticket médio</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Histórico de Serviços */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Serviços</CardTitle>
          <CardDescription>Últimos serviços realizados para este cliente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockHistorico.map((servico) => (
              <div key={servico.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{servico.servico}</p>
                    <p className="text-sm text-muted-foreground">{servico.carro}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(servico.data).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">R$ {servico.valor.toFixed(2)}</p>
                  <Badge variant="outline" className="text-xs">
                    {servico.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
