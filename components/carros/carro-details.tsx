"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Trash2, Calendar, Gauge, User, Wrench } from "lucide-react"

interface CarroDetailsProps {
  carro: any
  onBack: () => void
  onEdit: () => void
  onDelete: () => void
}

// Mock data para histórico de serviços
const mockHistorico = [
  {
    id: 1,
    data: "2024-03-15",
    servico: "Troca de óleo e filtros",
    quilometragem: 45000,
    valor: 280.0,
    status: "Concluído",
    observacoes: "Óleo 5W30 sintético, filtro de ar e combustível trocados",
  },
  {
    id: 2,
    data: "2024-02-20",
    servico: "Revisão completa",
    quilometragem: 42000,
    valor: 850.0,
    status: "Concluído",
    observacoes: "Revisão dos 40.000km conforme manual do fabricante",
  },
  {
    id: 3,
    data: "2024-01-10",
    servico: "Alinhamento e balanceamento",
    quilometragem: 40000,
    valor: 120.0,
    status: "Concluído",
    observacoes: "Ajuste de geometria e balanceamento das 4 rodas",
  },
]

export function CarroDetails({ carro, onBack, onEdit, onDelete }: CarroDetailsProps) {
  const proximaRevisaoDate = new Date(carro.proximaRevisao)
  const hoje = new Date()
  const diasParaRevisao = Math.ceil((proximaRevisaoDate.getTime() - hoje.getTime()) / (1000 * 3600 * 24))

  return (
    <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {carro.marca} {carro.modelo}
            </h1>
            <p className="text-muted-foreground font-mono">{carro.placa}</p>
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
        {/* Informações do Veículo */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Informações do Veículo</CardTitle>
              <Badge variant={carro.status === "ativo" ? "default" : "secondary"}>{carro.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Marca/Modelo</p>
                <p className="text-sm">
                  {carro.marca} {carro.modelo}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Placa</p>
                <p className="text-sm font-mono">{carro.placa}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Ano</p>
                <p className="text-sm">{carro.ano}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cor</p>
                <p className="text-sm">{carro.cor}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Combustível</p>
                <p className="text-sm">{carro.combustivel}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Quilometragem</p>
                <p className="text-sm">{carro.quilometragem.toLocaleString()} km</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Chassi</p>
                <p className="text-sm font-mono">{carro.chassi}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">RENAVAM</p>
                <p className="text-sm">{carro.renavam}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center space-x-2 mb-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Proprietário: {carro.clienteNome}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  Cadastrado em {new Date(carro.dataCadastro).toLocaleDateString("pt-BR")}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas e Manutenção */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">{carro.totalServicos}</div>
                <p className="text-sm text-muted-foreground">Serviços realizados</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-green-500">R$ {carro.valorTotal.toFixed(2)}</div>
                <p className="text-sm text-muted-foreground">Total investido</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-blue-500">
                  R$ {carro.totalServicos > 0 ? (carro.valorTotal / carro.totalServicos).toFixed(2) : "0.00"}
                </div>
                <p className="text-sm text-muted-foreground">Custo médio/serviço</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Próxima Revisão</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-lg font-bold">{new Date(carro.proximaRevisao).toLocaleDateString("pt-BR")}</div>
                <p className="text-sm text-muted-foreground">
                  {diasParaRevisao > 0 ? `Em ${diasParaRevisao} dias` : `Atrasada há ${Math.abs(diasParaRevisao)} dias`}
                </p>
                <Badge
                  variant={diasParaRevisao > 30 ? "default" : diasParaRevisao > 0 ? "secondary" : "destructive"}
                  className="mt-2"
                >
                  {diasParaRevisao > 30 ? "Em dia" : diasParaRevisao > 0 ? "Próxima" : "Atrasada"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Histórico de Serviços */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Serviços</CardTitle>
          <CardDescription>Histórico completo de manutenções realizadas neste veículo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockHistorico.map((servico) => (
              <div key={servico.id} className="flex items-start justify-between p-4 border border-border rounded-lg">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium">{servico.servico}</p>
                    <p className="text-sm text-muted-foreground">{servico.observacoes}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(servico.data).toLocaleDateString("pt-BR")}
                      </span>
                      <span className="flex items-center">
                        <Gauge className="w-3 h-3 mr-1" />
                        {servico.quilometragem.toLocaleString()} km
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-1">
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
