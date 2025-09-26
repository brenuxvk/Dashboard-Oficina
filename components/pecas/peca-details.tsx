"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Trash2, Package, MapPin, TrendingUp, TrendingDown } from "lucide-react"

interface PecaDetailsProps {
  peca: any
  movimentacoes: any[]
  onBack: () => void
  onEdit: () => void
  onDelete: () => void
}

export function PecaDetails({ peca, movimentacoes, onBack, onEdit, onDelete }: PecaDetailsProps) {
  const valorEstoque = peca.estoque * peca.precoCompra
  const margemLucro = ((peca.precoVenda - peca.precoCompra) / peca.precoCompra) * 100

  return (
    <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{peca.nome}</h1>
            <p className="text-muted-foreground font-mono">{peca.codigo}</p>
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
        {/* Informações da Peça */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Informações da Peça</CardTitle>
              <Badge
                variant={
                  peca.estoque === 0 ? "destructive" : peca.estoque <= peca.estoqueMinimo ? "secondary" : "default"
                }
              >
                {peca.estoque === 0 ? "Sem estoque" : peca.estoque <= peca.estoqueMinimo ? "Estoque baixo" : "OK"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Código</p>
                <p className="text-sm font-mono">{peca.codigo}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nome</p>
                <p className="text-sm">{peca.nome}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Categoria</p>
                <p className="text-sm">{peca.categoria}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Marca</p>
                <p className="text-sm">{peca.marca}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Unidade</p>
                <p className="text-sm">{peca.unidade}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Fornecedor</p>
                <p className="text-sm">{peca.fornecedor}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center space-x-2 mb-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Localização: {peca.localizacao}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Package className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Cadastrado em {new Date(peca.dataCadastro).toLocaleDateString("pt-BR")}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Estoque</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {peca.estoque} {peca.unidade}
                </div>
                <p className="text-sm text-muted-foreground">Atual</p>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mínimo:</span>
                  <span>{peca.estoqueMinimo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Máximo:</span>
                  <span>{peca.estoqueMaximo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Valor estoque:</span>
                  <span className="font-medium">R$ {valorEstoque.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preços</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Compra:</span>
                  <span className="font-medium">R$ {peca.precoCompra.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Venda:</span>
                  <span className="font-medium">R$ {peca.precoVenda.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-muted-foreground">Margem:</span>
                  <span className={`font-medium ${margemLucro > 0 ? "text-green-500" : "text-red-500"}`}>
                    {margemLucro.toFixed(1)}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Histórico de Movimentações */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Movimentações</CardTitle>
          <CardDescription>Últimas movimentações desta peça</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {movimentacoes.length > 0 ? (
              movimentacoes.map((mov) => (
                <div key={mov.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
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
                      <p className="font-medium capitalize">{mov.tipo}</p>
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
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Nenhuma movimentação registrada</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
