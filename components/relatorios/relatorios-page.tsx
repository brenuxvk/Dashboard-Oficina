"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  DollarSignIcon,
  TrendingUpIcon,
  UsersIcon,
  CarIcon,
  PackageIcon,
  ClipboardListIcon,
  DownloadIcon,
  PrinterIcon,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

const faturamentoMensal = [
  { mes: "Jan", valor: 6200, servicos: 25 },
  { mes: "Fev", valor: 7100, servicos: 28 },
  { mes: "Mar", valor: 5800, servicos: 22 },
  { mes: "Abr", valor: 8200, servicos: 35 },
  { mes: "Mai", valor: 7100, servicos: 30 },
  { mes: "Jun", valor: 9800, servicos: 38 },
]

const servicosPorTipo = [
  { tipo: "Revisão", quantidade: 18, valor: 7200, cor: "#3b82f6" },
  { tipo: "Troca de Óleo", quantidade: 32, valor: 4800, cor: "#10b981" },
  { tipo: "Freios", quantidade: 12, valor: 6000, cor: "#f59e0b" },
  { tipo: "Suspensão", quantidade: 8, valor: 8800, cor: "#ef4444" },
  { tipo: "Motor", quantidade: 5, valor: 12500, cor: "#8b5cf6" },
]

const pecasMaisUsadas = [
  { peca: "Óleo Motor 5W30", quantidade: 48, valor: 2400 },
  { peca: "Filtro de Óleo", quantidade: 42, valor: 840 },
  { peca: "Pastilha de Freio", quantidade: 28, valor: 4200 },
  { peca: "Filtro de Ar", quantidade: 22, valor: 660 },
  { peca: "Vela de Ignição", quantidade: 16, valor: 480 },
]

export function RelatoriosPage() {
  const [periodo, setPeriodo] = useState("mes")
  const [dataInicio, setDataInicio] = useState("")
  const [dataFim, setDataFim] = useState("")

  const estatisticas = {
    faturamentoTotal: 44100,
    servicosRealizados: 178,
    clientesAtivos: 42,
    carrosCadastrados: 58,
    pecasVendidas: 456,
    orcamentosPendentes: 8,
  }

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
            <h1 className="text-3xl font-bold text-foreground">Relatórios</h1>
            <p className="text-muted-foreground">Análises e estatísticas da oficina</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <PrinterIcon className="h-4 w-4 mr-2" />
            Imprimir
          </Button>
          <Button variant="outline" size="sm">
            <DownloadIcon className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="periodo" className="text-gray-300">
                Período
              </Label>
              <Select value={periodo} onValueChange={setPeriodo}>
                <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600">
                  <SelectItem value="semana">Esta Semana</SelectItem>
                  <SelectItem value="mes">Este Mês</SelectItem>
                  <SelectItem value="trimestre">Este Trimestre</SelectItem>
                  <SelectItem value="ano">Este Ano</SelectItem>
                  <SelectItem value="personalizado">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {periodo === "personalizado" && (
              <>
                <div>
                  <Label htmlFor="dataInicio" className="text-gray-300">
                    Data Início
                  </Label>
                  <Input
                    id="dataInicio"
                    type="date"
                    value={dataInicio}
                    onChange={(e) => setDataInicio(e.target.value)}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="dataFim" className="text-gray-300">
                    Data Fim
                  </Label>
                  <Input
                    id="dataFim"
                    type="date"
                    value={dataFim}
                    onChange={(e) => setDataFim(e.target.value)}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
              </>
            )}
            <div className="flex items-end">
              <Button className="w-full">Aplicar Filtros</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Faturamento</p>
                <p className="text-2xl font-bold text-white">R$ {estatisticas.faturamentoTotal.toLocaleString()}</p>
              </div>
              <DollarSignIcon className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Serviços</p>
                <p className="text-2xl font-bold text-white">{estatisticas.servicosRealizados}</p>
              </div>
              <ClipboardListIcon className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Clientes</p>
                <p className="text-2xl font-bold text-white">{estatisticas.clientesAtivos}</p>
              </div>
              <UsersIcon className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Carros</p>
                <p className="text-2xl font-bold text-white">{estatisticas.carrosCadastrados}</p>
              </div>
              <CarIcon className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Peças Vendidas</p>
                <p className="text-2xl font-bold text-white">{estatisticas.pecasVendidas}</p>
              </div>
              <PackageIcon className="h-8 w-8 text-cyan-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Pendentes</p>
                <p className="text-2xl font-bold text-white">{estatisticas.orcamentosPendentes}</p>
              </div>
              <TrendingUpIcon className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <Tabs defaultValue="faturamento" className="space-y-4">
        <TabsList className="bg-gray-800 border-gray-700">
          <TabsTrigger value="faturamento" className="data-[state=active]:bg-gray-700">
            Faturamento
          </TabsTrigger>
          <TabsTrigger value="servicos" className="data-[state=active]:bg-gray-700">
            Serviços
          </TabsTrigger>
          <TabsTrigger value="pecas" className="data-[state=active]:bg-gray-700">
            Peças
          </TabsTrigger>
          <TabsTrigger value="clientes" className="data-[state=active]:bg-gray-700">
            Clientes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="faturamento" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Faturamento Mensal</CardTitle>
                <CardDescription className="text-gray-400">Evolução do faturamento nos últimos 6 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={faturamentoMensal}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="mes" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151", borderRadius: "8px" }}
                      labelStyle={{ color: "#f3f4f6" }}
                    />
                    <Bar dataKey="valor" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Tendência de Crescimento</CardTitle>
                <CardDescription className="text-gray-400">Comparativo mensal de faturamento</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={faturamentoMensal}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="mes" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151", borderRadius: "8px" }}
                      labelStyle={{ color: "#f3f4f6" }}
                    />
                    <Line type="monotone" dataKey="valor" stroke="#10b981" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="servicos" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Serviços por Tipo</CardTitle>
                <CardDescription className="text-gray-400">
                  Distribuição dos tipos de serviços realizados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={servicosPorTipo}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="quantidade"
                      label={({ tipo, quantidade }) => `${tipo}: ${quantidade}`}
                    >
                      {servicosPorTipo.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.cor} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151", borderRadius: "8px" }}
                      labelStyle={{ color: "#f3f4f6" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Ranking de Serviços</CardTitle>
                <CardDescription className="text-gray-400">Serviços mais realizados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {servicosPorTipo.map((servico, index) => (
                    <div key={servico.tipo} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-gray-600">
                          #{index + 1}
                        </Badge>
                        <div>
                          <p className="text-white font-medium">{servico.tipo}</p>
                          <p className="text-gray-400 text-sm">{servico.quantidade} serviços</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-medium">R$ {servico.valor.toLocaleString()}</p>
                        <p className="text-gray-400 text-sm">faturamento</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pecas" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Peças Mais Utilizadas</CardTitle>
              <CardDescription className="text-gray-400">Ranking das peças mais vendidas no período</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pecasMaisUsadas.map((peca, index) => (
                  <div key={peca.peca} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary" className="bg-gray-600 text-white">
                        #{index + 1}
                      </Badge>
                      <div>
                        <p className="text-white font-medium">{peca.peca}</p>
                        <p className="text-gray-400 text-sm">{peca.quantidade} unidades vendidas</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">R$ {peca.valor.toLocaleString()}</p>
                      <p className="text-gray-400 text-sm">faturamento total</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clientes" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Clientes por Frequência</CardTitle>
                <CardDescription className="text-gray-400">
                  Classificação dos clientes por número de visitas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div>
                      <p className="text-white font-medium">Clientes VIP</p>
                      <p className="text-gray-400 text-sm">Mais de 10 serviços</p>
                    </div>
                    <Badge className="bg-yellow-600">23 clientes</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div>
                      <p className="text-white font-medium">Clientes Frequentes</p>
                      <p className="text-gray-400 text-sm">5 a 10 serviços</p>
                    </div>
                    <Badge className="bg-blue-600">67 clientes</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div>
                      <p className="text-white font-medium">Clientes Regulares</p>
                      <p className="text-gray-400 text-sm">2 a 4 serviços</p>
                    </div>
                    <Badge className="bg-green-600">99 clientes</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Top 5 Clientes</CardTitle>
                <CardDescription className="text-gray-400">Clientes com maior faturamento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { nome: "João Silva", valor: 8500, servicos: 12 },
                    { nome: "Maria Santos", valor: 7200, servicos: 9 },
                    { nome: "Pedro Costa", valor: 6800, servicos: 11 },
                    { nome: "Ana Oliveira", valor: 5900, servicos: 8 },
                    { nome: "Carlos Lima", valor: 5400, servicos: 7 },
                  ].map((cliente, index) => (
                    <div key={cliente.nome} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-gray-600">
                          #{index + 1}
                        </Badge>
                        <div>
                          <p className="text-white font-medium">{cliente.nome}</p>
                          <p className="text-gray-400 text-sm">{cliente.servicos} serviços</p>
                        </div>
                      </div>
                      <p className="text-white font-medium">R$ {cliente.valor.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
