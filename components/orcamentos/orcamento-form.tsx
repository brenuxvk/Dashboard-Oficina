"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Trash2, Calculator } from "lucide-react"

interface OrcamentoFormProps {
  orcamento?: any
  onSubmit: (orcamento: any) => void
  onCancel: () => void
}

// Mock data - em produção viria de APIs
const mockClientes = [
  { id: 1, nome: "João Silva" },
  { id: 2, nome: "Maria Santos" },
  { id: 3, nome: "Pedro Costa" },
]

const mockCarros = [
  { id: 1, info: "Honda Civic 2020 - ABC-1234", clienteId: 1 },
  { id: 2, info: "Toyota Corolla 2019 - DEF-5678", clienteId: 2 },
  { id: 3, info: "Ford Focus 2021 - GHI-9012", clienteId: 3 },
]

const mockPecas = [
  { id: 1, nome: "Óleo Motor 5W30", preco: 45.0 },
  { id: 2, nome: "Filtro de Ar", preco: 65.0 },
  { id: 3, nome: "Pastilha de Freio Dianteira", preco: 150.0 },
]

const categoriesServicos = [
  "Manutenção Preventiva",
  "Motor",
  "Freios",
  "Suspensão",
  "Transmissão",
  "Elétrica",
  "Ar Condicionado",
  "Outros",
]

export function OrcamentoForm({ orcamento, onSubmit, onCancel }: OrcamentoFormProps) {
  const [formData, setFormData] = useState({
    clienteId: orcamento?.clienteId || "",
    carroId: orcamento?.carroId || "",
    quilometragem: orcamento?.quilometragem || 0,
    prioridade: orcamento?.prioridade || "normal",
    dataValidade: orcamento?.dataValidade || "",
    observacoes: orcamento?.observacoes || "",
    servicos: orcamento?.servicos || [],
    pecas: orcamento?.pecas || [],
    desconto: orcamento?.desconto || 0,
  })

  const clienteSelecionado = mockClientes.find((c) => c.id === Number(formData.clienteId))
  const carrosDoCliente = mockCarros.filter((c) => c.clienteId === Number(formData.clienteId))

  const valorServicos = formData.servicos.reduce((acc: number, servico: any) => acc + servico.valorMaoObra, 0)
  const valorPecas = formData.pecas.reduce((acc: number, peca: any) => acc + peca.valorTotal, 0)
  const valorTotal = valorServicos + valorPecas - formData.desconto

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const clienteInfo = mockClientes.find((c) => c.id === Number(formData.clienteId))
    const carroInfo = mockCarros.find((c) => c.id === Number(formData.carroId))

    onSubmit({
      ...formData,
      id: orcamento?.id,
      clienteNome: clienteInfo?.nome || "",
      carroInfo: carroInfo?.info || "",
      valorServicos,
      valorPecas,
      valorTotal,
      quilometragem: Number(formData.quilometragem),
      desconto: Number(formData.desconto),
    })
  }

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addServico = () => {
    const novoServico = {
      id: Date.now(),
      descricao: "",
      categoria: "",
      valorMaoObra: 0,
      tempoPrevisto: 60,
    }
    setFormData((prev) => ({ ...prev, servicos: [...prev.servicos, novoServico] }))
  }

  const updateServico = (index: number, field: string, value: any) => {
    const servicosAtualizados = [...formData.servicos]
    servicosAtualizados[index] = { ...servicosAtualizados[index], [field]: value }
    setFormData((prev) => ({ ...prev, servicos: servicosAtualizados }))
  }

  const removeServico = (index: number) => {
    setFormData((prev) => ({ ...prev, servicos: prev.servicos.filter((_: any, i: number) => i !== index) }))
  }

  const addPeca = () => {
    const novaPeca = {
      id: Date.now(),
      pecaId: "",
      nome: "",
      quantidade: 1,
      valorUnitario: 0,
      valorTotal: 0,
    }
    setFormData((prev) => ({ ...prev, pecas: [...prev.pecas, novaPeca] }))
  }

  const updatePeca = (index: number, field: string, value: any) => {
    const pecasAtualizadas = [...formData.pecas]
    pecasAtualizadas[index] = { ...pecasAtualizadas[index], [field]: value }

    // Calcular valor total automaticamente
    if (field === "quantidade" || field === "valorUnitario") {
      const quantidade = field === "quantidade" ? Number(value) : pecasAtualizadas[index].quantidade
      const valorUnitario = field === "valorUnitario" ? Number(value) : pecasAtualizadas[index].valorUnitario
      pecasAtualizadas[index].valorTotal = quantidade * valorUnitario
    }

    // Auto-preencher dados da peça selecionada
    if (field === "pecaId") {
      const pecaSelecionada = mockPecas.find((p) => p.id === Number(value))
      if (pecaSelecionada) {
        pecasAtualizadas[index].nome = pecaSelecionada.nome
        pecasAtualizadas[index].valorUnitario = pecaSelecionada.preco
        pecasAtualizadas[index].valorTotal = pecasAtualizadas[index].quantidade * pecaSelecionada.preco
      }
    }

    setFormData((prev) => ({ ...prev, pecas: pecasAtualizadas }))
  }

  const removePeca = (index: number) => {
    setFormData((prev) => ({ ...prev, pecas: prev.pecas.filter((_: any, i: number) => i !== index) }))
  }

  return (
    <Card className="max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle>{orcamento ? "Editar Orçamento" : "Novo Orçamento"}</CardTitle>
        <CardDescription>
          {orcamento ? "Atualize as informações do orçamento" : "Preencha os dados do novo orçamento"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações Básicas */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Informações Básicas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="clienteId">Cliente *</Label>
                <Select
                  value={formData.clienteId.toString()}
                  onValueChange={(value) => {
                    handleChange("clienteId", value)
                    handleChange("carroId", "") // Reset carro quando cliente muda
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockClientes.map((cliente) => (
                      <SelectItem key={cliente.id} value={cliente.id.toString()}>
                        {cliente.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="carroId">Veículo *</Label>
                <Select
                  value={formData.carroId.toString()}
                  onValueChange={(value) => handleChange("carroId", value)}
                  disabled={!formData.clienteId}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o veículo" />
                  </SelectTrigger>
                  <SelectContent>
                    {carrosDoCliente.map((carro) => (
                      <SelectItem key={carro.id} value={carro.id.toString()}>
                        {carro.info}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quilometragem">Quilometragem</Label>
                <Input
                  id="quilometragem"
                  type="number"
                  min="0"
                  value={formData.quilometragem}
                  onChange={(e) => handleChange("quilometragem", Number(e.target.value))}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prioridade">Prioridade</Label>
                <Select value={formData.prioridade} onValueChange={(value) => handleChange("prioridade", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="baixa">Baixa</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="alta">Alta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dataValidade">Data de Validade</Label>
                <Input
                  id="dataValidade"
                  type="date"
                  value={formData.dataValidade}
                  onChange={(e) => handleChange("dataValidade", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="observacoes">Observações</Label>
              <Textarea
                id="observacoes"
                value={formData.observacoes}
                onChange={(e) => handleChange("observacoes", e.target.value)}
                placeholder="Descreva o problema ou observações sobre o veículo"
                rows={3}
              />
            </div>
          </div>

          {/* Serviços */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Serviços</h3>
              <Button type="button" variant="outline" onClick={addServico}>
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Serviço
              </Button>
            </div>
            <div className="space-y-4">
              {formData.servicos.map((servico: any, index: number) => (
                <Card key={servico.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-medium">Serviço {index + 1}</h4>
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeServico(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Descrição *</Label>
                        <Input
                          value={servico.descricao}
                          onChange={(e) => updateServico(index, "descricao", e.target.value)}
                          placeholder="Descrição do serviço"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Categoria</Label>
                        <Select
                          value={servico.categoria}
                          onValueChange={(value) => updateServico(index, "categoria", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            {categoriesServicos.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Valor Mão de Obra *</Label>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          value={servico.valorMaoObra}
                          onChange={(e) => updateServico(index, "valorMaoObra", Number(e.target.value))}
                          placeholder="0.00"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Tempo Previsto (min)</Label>
                        <Input
                          type="number"
                          min="0"
                          value={servico.tempoPrevisto}
                          onChange={(e) => updateServico(index, "tempoPrevisto", Number(e.target.value))}
                          placeholder="60"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Peças */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Peças</h3>
              <Button type="button" variant="outline" onClick={addPeca}>
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Peça
              </Button>
            </div>
            <div className="space-y-4">
              {formData.pecas.map((peca: any, index: number) => (
                <Card key={peca.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-medium">Peça {index + 1}</h4>
                      <Button type="button" variant="ghost" size="sm" onClick={() => removePeca(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Peça *</Label>
                        <Select
                          value={peca.pecaId.toString()}
                          onValueChange={(value) => updatePeca(index, "pecaId", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            {mockPecas.map((p) => (
                              <SelectItem key={p.id} value={p.id.toString()}>
                                {p.nome}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Quantidade *</Label>
                        <Input
                          type="number"
                          min="1"
                          value={peca.quantidade}
                          onChange={(e) => updatePeca(index, "quantidade", Number(e.target.value))}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Valor Unitário *</Label>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          value={peca.valorUnitario}
                          onChange={(e) => updatePeca(index, "valorUnitario", Number(e.target.value))}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Valor Total</Label>
                        <Input value={`R$ ${peca.valorTotal.toFixed(2)}`} disabled />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Resumo Financeiro */}
          <Card className="bg-muted">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calculator className="w-5 h-5 mr-2" />
                Resumo Financeiro
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Valor Serviços</Label>
                  <div className="text-lg font-semibold">R$ {valorServicos.toFixed(2)}</div>
                </div>
                <div className="space-y-2">
                  <Label>Valor Peças</Label>
                  <div className="text-lg font-semibold">R$ {valorPecas.toFixed(2)}</div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="desconto">Desconto</Label>
                  <Input
                    id="desconto"
                    type="number"
                    step="0.01"
                    min="0"
                    max={valorServicos + valorPecas}
                    value={formData.desconto}
                    onChange={(e) => handleChange("desconto", Number(e.target.value))}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Valor Total</Label>
                  <div className="text-2xl font-bold text-primary">R$ {valorTotal.toFixed(2)}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" disabled={!formData.clienteId || !formData.carroId}>
              {orcamento ? "Atualizar" : "Criar Orçamento"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
