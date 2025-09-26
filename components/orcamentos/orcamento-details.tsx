"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Edit, Trash2, FileText, User, Car, Calendar, Clock, CheckCircle, Printer } from "lucide-react"

interface OrcamentoDetailsProps {
  orcamento: any
  onBack: () => void
  onEdit: () => void
  onDelete: () => void
  onStatusChange: (novoStatus: string) => void
}

const statusOptions = [
  { value: "pendente", label: "Pendente", color: "bg-orange-500/10 text-orange-500" },
  { value: "aprovado", label: "Aprovado", color: "bg-green-500/10 text-green-500" },
  { value: "em-andamento", label: "Em Andamento", color: "bg-blue-500/10 text-blue-500" },
  { value: "concluido", label: "Concluído", color: "bg-gray-500/10 text-gray-500" },
  { value: "cancelado", label: "Cancelado", color: "bg-red-500/10 text-red-500" },
]

export function OrcamentoDetails({ orcamento, onBack, onEdit, onDelete, onStatusChange }: OrcamentoDetailsProps) {
  const statusAtual = statusOptions.find((s) => s.value === orcamento.status)
  const tempoTotalPrevisto = orcamento.servicos.reduce((acc: number, servico: any) => acc + servico.tempoPrevisto, 0)

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{orcamento.numero}</h1>
            <p className="text-muted-foreground">
              {orcamento.clienteNome} • {orcamento.carroInfo}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Imprimir
          </Button>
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
        {/* Informações do Orçamento */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Informações do Orçamento</CardTitle>
              <div className="flex items-center space-x-2">
                <Badge className={statusAtual?.color}>{statusAtual?.label}</Badge>
                {orcamento.prioridade === "alta" && (
                  <Badge variant="destructive" className="text-xs">
                    Alta Prioridade
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Número</p>
                <p className="text-sm font-mono">{orcamento.numero}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Data do Orçamento</p>
                <p className="text-sm">{new Date(orcamento.dataOrcamento).toLocaleDateString("pt-BR")}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Validade</p>
                <p className="text-sm">{new Date(orcamento.dataValidade).toLocaleDateString("pt-BR")}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Quilometragem</p>
                <p className="text-sm">{orcamento.quilometragem.toLocaleString()} km</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Cliente: {orcamento.clienteNome}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Car className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Veículo: {orcamento.carroInfo}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Responsável: {orcamento.responsavel}</span>
              </div>
            </div>

            {orcamento.observacoes && (
              <div className="pt-4 border-t border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">Observações</p>
                <p className="text-sm">{orcamento.observacoes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Status e Controle */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Controle de Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Status Atual</label>
                <Select value={orcamento.status} onValueChange={onStatusChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 text-sm">
                {orcamento.dataAprovacao && (
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Aprovado em {new Date(orcamento.dataAprovacao).toLocaleDateString("pt-BR")}</span>
                  </div>
                )}
                {orcamento.dataInicio && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <span>Iniciado em {new Date(orcamento.dataInicio).toLocaleDateString("pt-BR")}</span>
                  </div>
                )}
                {orcamento.dataConclusao && (
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-gray-500" />
                    <span>Concluído em {new Date(orcamento.dataConclusao).toLocaleDateString("pt-BR")}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resumo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Serviços:</span>
                  <span className="font-medium">R$ {orcamento.valorServicos.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Peças:</span>
                  <span className="font-medium">R$ {orcamento.valorPecas.toFixed(2)}</span>
                </div>
                {orcamento.desconto > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Desconto:</span>
                    <span className="font-medium text-red-500">-R$ {orcamento.desconto.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t">
                  <span className="font-medium">Total:</span>
                  <span className="text-lg font-bold text-primary">R$ {orcamento.valorTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>
                    Tempo previsto: {Math.floor(tempoTotalPrevisto / 60)}h {tempoTotalPrevisto % 60}min
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Serviços */}
      <Card>
        <CardHeader>
          <CardTitle>Serviços</CardTitle>
          <CardDescription>Lista de serviços incluídos neste orçamento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orcamento.servicos.map((servico: any, index: number) => (
              <div key={servico.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{servico.descricao}</p>
                  <p className="text-sm text-muted-foreground">{servico.categoria}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {servico.tempoPrevisto} min
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">R$ {servico.valorMaoObra.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">Mão de obra</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Peças */}
      {orcamento.pecas.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Peças</CardTitle>
            <CardDescription>Lista de peças incluídas neste orçamento</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orcamento.pecas.map((peca: any, index: number) => (
                <div key={peca.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium">{peca.nome}</p>
                    <p className="text-sm text-muted-foreground">Quantidade: {peca.quantidade}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">R$ {peca.valorTotal.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">R$ {peca.valorUnitario.toFixed(2)} cada</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
