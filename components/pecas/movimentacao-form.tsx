"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface MovimentacaoFormProps {
  pecas: any[]
  onSubmit: (movimentacao: any) => void
  onCancel: () => void
}

export function MovimentacaoForm({ pecas, onSubmit, onCancel }: MovimentacaoFormProps) {
  const [formData, setFormData] = useState({
    pecaId: "",
    tipo: "entrada",
    quantidade: 1,
    valor: 0,
    observacao: "",
  })

  const pecaSelecionada = pecas.find((p) => p.id === Number(formData.pecaId))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      pecaId: Number(formData.pecaId),
      pecaNome: pecaSelecionada?.nome || "",
      quantidade: Number(formData.quantidade),
      valor: Number(formData.valor),
    })
  }

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Auto-preencher valor baseado no tipo e peça selecionada
    if (field === "pecaId" || field === "tipo") {
      const peca = field === "pecaId" ? pecas.find((p) => p.id === Number(value)) : pecaSelecionada
      const tipo = field === "tipo" ? value : formData.tipo

      if (peca) {
        setFormData((prev) => ({
          ...prev,
          [field]: value,
          valor: tipo === "entrada" ? peca.precoCompra : peca.precoVenda,
        }))
      }
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Nova Movimentação</CardTitle>
        <CardDescription>Registre entrada ou saída de peças do estoque</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tipo de Movimentação */}
          <div className="space-y-3">
            <Label>Tipo de Movimentação *</Label>
            <RadioGroup value={formData.tipo} onValueChange={(value) => handleChange("tipo", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="entrada" id="entrada" />
                <Label htmlFor="entrada">Entrada (Compra/Reposição)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="saida" id="saida" />
                <Label htmlFor="saida">Saída (Venda/Uso em serviço)</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Peça */}
          <div className="space-y-2">
            <Label htmlFor="pecaId">Peça *</Label>
            <Select value={formData.pecaId.toString()} onValueChange={(value) => handleChange("pecaId", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a peça" />
              </SelectTrigger>
              <SelectContent>
                {pecas.map((peca) => (
                  <SelectItem key={peca.id} value={peca.id.toString()}>
                    {peca.codigo} - {peca.nome} (Estoque: {peca.estoque})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Informações da Peça Selecionada */}
          {pecaSelecionada && (
            <Card className="bg-muted">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Estoque Atual:</p>
                    <p className="font-medium">
                      {pecaSelecionada.estoque} {pecaSelecionada.unidade}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Localização:</p>
                    <p className="font-medium">{pecaSelecionada.localizacao}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Preço Compra:</p>
                    <p className="font-medium">R$ {pecaSelecionada.precoCompra.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Preço Venda:</p>
                    <p className="font-medium">R$ {pecaSelecionada.precoVenda.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quantidade e Valor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantidade">Quantidade *</Label>
              <Input
                id="quantidade"
                type="number"
                min="1"
                max={formData.tipo === "saida" ? pecaSelecionada?.estoque : undefined}
                value={formData.quantidade}
                onChange={(e) => handleChange("quantidade", Number(e.target.value))}
                required
              />
              {formData.tipo === "saida" && pecaSelecionada && formData.quantidade > pecaSelecionada.estoque && (
                <p className="text-sm text-destructive">Quantidade maior que o estoque disponível</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="valor">Valor Unitário *</Label>
              <Input
                id="valor"
                type="number"
                step="0.01"
                min="0"
                value={formData.valor}
                onChange={(e) => handleChange("valor", Number(e.target.value))}
                required
              />
            </div>
          </div>

          {/* Valor Total */}
          {formData.quantidade > 0 && formData.valor > 0 && (
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Valor Total:</span>
                <span className="text-lg font-bold">R$ {(formData.quantidade * formData.valor).toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Observação */}
          <div className="space-y-2">
            <Label htmlFor="observacao">Observação *</Label>
            <Textarea
              id="observacao"
              value={formData.observacao}
              onChange={(e) => handleChange("observacao", e.target.value)}
              placeholder={
                formData.tipo === "entrada"
                  ? "Ex: Compra para reposição de estoque"
                  : "Ex: Usado no serviço #123 - Honda Civic"
              }
              required
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={
                !formData.pecaId ||
                !formData.observacao ||
                (formData.tipo === "saida" && pecaSelecionada && formData.quantidade > pecaSelecionada.estoque)
              }
            >
              Registrar Movimentação
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
