"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface PecaFormProps {
  peca?: any
  onSubmit: (peca: any) => void
  onCancel: () => void
}

const categorias = [
  "Lubrificantes",
  "Filtros",
  "Freios",
  "Suspensão",
  "Motor",
  "Transmissão",
  "Elétrica",
  "Pneus",
  "Acessórios",
  "Outros",
]

const unidades = ["Unidade", "Litro", "Quilograma", "Metro", "Jogo", "Par", "Caixa", "Galão"]

export function PecaForm({ peca, onSubmit, onCancel }: PecaFormProps) {
  const [formData, setFormData] = useState({
    codigo: peca?.codigo || "",
    nome: peca?.nome || "",
    categoria: peca?.categoria || "",
    marca: peca?.marca || "",
    unidade: peca?.unidade || "",
    precoCompra: peca?.precoCompra || 0,
    precoVenda: peca?.precoVenda || 0,
    estoque: peca?.estoque || 0,
    estoqueMinimo: peca?.estoqueMinimo || 0,
    estoqueMaximo: peca?.estoqueMaximo || 0,
    localizacao: peca?.localizacao || "",
    fornecedor: peca?.fornecedor || "",
    observacoes: peca?.observacoes || "",
    status: peca?.status || "ativo",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      id: peca?.id,
      precoCompra: Number(formData.precoCompra),
      precoVenda: Number(formData.precoVenda),
      estoque: Number(formData.estoque),
      estoqueMinimo: Number(formData.estoqueMinimo),
      estoqueMaximo: Number(formData.estoqueMaximo),
    })
  }

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{peca ? "Editar Peça" : "Nova Peça"}</CardTitle>
        <CardDescription>{peca ? "Atualize as informações da peça" : "Preencha os dados da nova peça"}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações Básicas */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Informações Básicas</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="codigo">Código *</Label>
                <Input
                  id="codigo"
                  value={formData.codigo}
                  onChange={(e) => handleChange("codigo", e.target.value.toUpperCase())}
                  placeholder="OF001"
                  required
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="nome">Nome da Peça *</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => handleChange("nome", e.target.value)}
                  placeholder="Digite o nome da peça"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="categoria">Categoria *</Label>
                <Select value={formData.categoria} onValueChange={(value) => handleChange("categoria", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {categorias.map((categoria) => (
                      <SelectItem key={categoria} value={categoria}>
                        {categoria}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="marca">Marca *</Label>
                <Input
                  id="marca"
                  value={formData.marca}
                  onChange={(e) => handleChange("marca", e.target.value)}
                  placeholder="Marca"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unidade">Unidade *</Label>
                <Select value={formData.unidade} onValueChange={(value) => handleChange("unidade", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {unidades.map((unidade) => (
                      <SelectItem key={unidade} value={unidade}>
                        {unidade}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="localizacao">Localização</Label>
                <Input
                  id="localizacao"
                  value={formData.localizacao}
                  onChange={(e) => handleChange("localizacao", e.target.value.toUpperCase())}
                  placeholder="A1-B2"
                />
              </div>
            </div>
          </div>

          {/* Preços */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Preços</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="precoCompra">Preço de Compra *</Label>
                <Input
                  id="precoCompra"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.precoCompra}
                  onChange={(e) => handleChange("precoCompra", Number(e.target.value))}
                  placeholder="0.00"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="precoVenda">Preço de Venda *</Label>
                <Input
                  id="precoVenda"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.precoVenda}
                  onChange={(e) => handleChange("precoVenda", Number(e.target.value))}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </div>

          {/* Estoque */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Controle de Estoque</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="estoque">Estoque Atual *</Label>
                <Input
                  id="estoque"
                  type="number"
                  min="0"
                  value={formData.estoque}
                  onChange={(e) => handleChange("estoque", Number(e.target.value))}
                  placeholder="0"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="estoqueMinimo">Estoque Mínimo *</Label>
                <Input
                  id="estoqueMinimo"
                  type="number"
                  min="0"
                  value={formData.estoqueMinimo}
                  onChange={(e) => handleChange("estoqueMinimo", Number(e.target.value))}
                  placeholder="0"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="estoqueMaximo">Estoque Máximo</Label>
                <Input
                  id="estoqueMaximo"
                  type="number"
                  min="0"
                  value={formData.estoqueMaximo}
                  onChange={(e) => handleChange("estoqueMaximo", Number(e.target.value))}
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Fornecedor e Observações */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Informações Adicionais</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fornecedor">Fornecedor</Label>
                <Input
                  id="fornecedor"
                  value={formData.fornecedor}
                  onChange={(e) => handleChange("fornecedor", e.target.value)}
                  placeholder="Nome do fornecedor"
                />
              </div>
              {peca && (
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ativo">Ativo</SelectItem>
                      <SelectItem value="inativo">Inativo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="observacoes">Observações</Label>
              <Textarea
                id="observacoes"
                value={formData.observacoes}
                onChange={(e) => handleChange("observacoes", e.target.value)}
                placeholder="Observações adicionais sobre a peça"
                rows={3}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit">{peca ? "Atualizar" : "Cadastrar"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
