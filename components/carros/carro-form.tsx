"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface CarroFormProps {
  carro?: any
  onSubmit: (carro: any) => void
  onCancel: () => void
}

// Mock data para clientes - em produção viria de uma API
const mockClientes = [
  { id: 1, nome: "João Silva" },
  { id: 2, nome: "Maria Santos" },
  { id: 3, nome: "Pedro Costa" },
]

const marcas = ["Chevrolet", "Fiat", "Ford", "Honda", "Hyundai", "Nissan", "Peugeot", "Renault", "Toyota", "Volkswagen"]

const combustiveis = ["Flex", "Gasolina", "Etanol", "Diesel", "GNV", "Elétrico", "Híbrido"]

const cores = ["Branco", "Prata", "Preto", "Azul", "Vermelho", "Cinza", "Verde", "Amarelo", "Marrom", "Outro"]

export function CarroForm({ carro, onSubmit, onCancel }: CarroFormProps) {
  const [formData, setFormData] = useState({
    placa: carro?.placa || "",
    marca: carro?.marca || "",
    modelo: carro?.modelo || "",
    ano: carro?.ano || new Date().getFullYear(),
    cor: carro?.cor || "",
    combustivel: carro?.combustivel || "",
    quilometragem: carro?.quilometragem || 0,
    chassi: carro?.chassi || "",
    renavam: carro?.renavam || "",
    clienteId: carro?.clienteId || "",
    clienteNome: carro?.clienteNome || "",
    proximaRevisao: carro?.proximaRevisao || "",
    status: carro?.status || "ativo",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const clienteSelecionado = mockClientes.find((c) => c.id === Number(formData.clienteId))
    onSubmit({
      ...formData,
      id: carro?.id,
      clienteNome: clienteSelecionado?.nome || formData.clienteNome,
      quilometragem: Number(formData.quilometragem),
      ano: Number(formData.ano),
      clienteId: Number(formData.clienteId),
    })
  }

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{carro ? "Editar Carro" : "Novo Carro"}</CardTitle>
        <CardDescription>
          {carro ? "Atualize as informações do veículo" : "Preencha os dados do novo veículo"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações Básicas */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Informações Básicas</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="placa">Placa *</Label>
                <Input
                  id="placa"
                  value={formData.placa}
                  onChange={(e) => handleChange("placa", e.target.value.toUpperCase())}
                  placeholder="ABC-1234"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="marca">Marca *</Label>
                <Select value={formData.marca} onValueChange={(value) => handleChange("marca", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a marca" />
                  </SelectTrigger>
                  <SelectContent>
                    {marcas.map((marca) => (
                      <SelectItem key={marca} value={marca}>
                        {marca}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="modelo">Modelo *</Label>
                <Input
                  id="modelo"
                  value={formData.modelo}
                  onChange={(e) => handleChange("modelo", e.target.value)}
                  placeholder="Digite o modelo"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ano">Ano *</Label>
                <Input
                  id="ano"
                  type="number"
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  value={formData.ano}
                  onChange={(e) => handleChange("ano", Number(e.target.value))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cor">Cor *</Label>
                <Select value={formData.cor} onValueChange={(value) => handleChange("cor", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a cor" />
                  </SelectTrigger>
                  <SelectContent>
                    {cores.map((cor) => (
                      <SelectItem key={cor} value={cor}>
                        {cor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="combustivel">Combustível *</Label>
                <Select value={formData.combustivel} onValueChange={(value) => handleChange("combustivel", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {combustiveis.map((combustivel) => (
                      <SelectItem key={combustivel} value={combustivel}>
                        {combustivel}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quilometragem">Quilometragem *</Label>
                <Input
                  id="quilometragem"
                  type="number"
                  min="0"
                  value={formData.quilometragem}
                  onChange={(e) => handleChange("quilometragem", Number(e.target.value))}
                  placeholder="0"
                  required
                />
              </div>
            </div>
          </div>

          {/* Documentação */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Documentação</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="chassi">Chassi *</Label>
                <Input
                  id="chassi"
                  value={formData.chassi}
                  onChange={(e) => handleChange("chassi", e.target.value.toUpperCase())}
                  placeholder="9BWZZZ377VT004251"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="renavam">RENAVAM *</Label>
                <Input
                  id="renavam"
                  value={formData.renavam}
                  onChange={(e) => handleChange("renavam", e.target.value)}
                  placeholder="12345678901"
                  required
                />
              </div>
            </div>
          </div>

          {/* Cliente e Manutenção */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Cliente e Manutenção</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="clienteId">Cliente *</Label>
                <Select
                  value={formData.clienteId.toString()}
                  onValueChange={(value) => handleChange("clienteId", value)}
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
                <Label htmlFor="proximaRevisao">Próxima Revisão</Label>
                <Input
                  id="proximaRevisao"
                  type="date"
                  value={formData.proximaRevisao}
                  onChange={(e) => handleChange("proximaRevisao", e.target.value)}
                />
              </div>
            </div>

            {carro && (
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

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit">{carro ? "Atualizar" : "Cadastrar"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
