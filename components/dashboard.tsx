import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, Users, Wrench, FileText, TrendingUp, Calendar, DollarSign, AlertTriangle } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

const stats = [
  {
    title: "Faturamento Mensal",
    value: "R$ 0,00",
    change: "0%",
    icon: DollarSign,
    color: "text-green-500",
  },
  {
    title: "Clientes Ativos",
    value: "0",
    change: "0",
    icon: Users,
    color: "text-blue-500",
  },
  {
    title: "Carros em Serviço",
    value: "0",
    change: "0",
    icon: Car,
    color: "text-orange-500",
  },
  {
    title: "Orçamentos Pendentes",
    value: "0",
    change: "0",
    icon: FileText,
    color: "text-purple-500",
  },
]

const faturamentoMensal = [
  { mes: "Jan", valor: 0 },
  { mes: "Fev", valor: 0 },
  { mes: "Mar", valor: 0 },
  { mes: "Abr", valor: 0 },
  { mes: "Mai", valor: 0 },
  { mes: "Jun", valor: 0 },
  { mes: "Jul", valor: 0 },
  { mes: "Ago", valor: 0 },
  { mes: "Set", valor: 0 },
  { mes: "Out", valor: 0 },
  { mes: "Nov", valor: 0 },
  { mes: "Dez", valor: 0 },
]

const servicosMensais = [
  { mes: "Jan", servicos: 0 },
  { mes: "Fev", servicos: 0 },
  { mes: "Mar", servicos: 0 },
  { mes: "Abr", servicos: 0 },
  { mes: "Mai", servicos: 0 },
  { mes: "Jun", servicos: 0 },
  { mes: "Jul", servicos: 0 },
  { mes: "Ago", servicos: 0 },
  { mes: "Set", servicos: 0 },
  { mes: "Out", servicos: 0 },
  { mes: "Nov", servicos: 0 },
  { mes: "Dez", servicos: 0 },
]

const recentServices: any[] = []

const alertas: any[] = []

export function Dashboard() {
  return (
    <div className="flex-1 space-y-6 p-6 pt-16 lg:pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral da sua oficina</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Hoje
          </Button>
          <Button size="sm">
            <FileText className="w-4 h-4 mr-2" />
            Novo Orçamento
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-muted-foreground">{stat.change}</span> desde o mês passado
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Faturamento Mensal</CardTitle>
            <CardDescription>Receita nos últimos meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={faturamentoMensal}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="mes" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#F9FAFB",
                  }}
                />
                <Bar dataKey="valor" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Serviços Mensais</CardTitle>
            <CardDescription>Quantidade de serviços realizados por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={servicosMensais}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="mes" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#F9FAFB",
                  }}
                />
                <Line type="monotone" dataKey="servicos" stroke="#3B82F6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Serviços Recentes</CardTitle>
            <CardDescription>Últimos serviços realizados na oficina</CardDescription>
          </CardHeader>
          <CardContent>
            {recentServices.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Wrench className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Nenhum serviço cadastrado ainda</p>
                <p className="text-sm text-muted-foreground">
                  Os serviços aparecerão aqui conforme forem sendo criados
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentServices.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium leading-none">{service.cliente}</p>
                        {service.prioridade === "alta" && <AlertTriangle className="h-3 w-3 text-red-500" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{service.carro}</p>
                      <p className="text-xs text-muted-foreground">{service.servico}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm font-medium">{service.valor}</p>
                      <p
                        className={`text-xs px-2 py-1 rounded-full ${
                          service.status === "Concluído"
                            ? "bg-green-500/10 text-green-500"
                            : service.status === "Em andamento"
                              ? "bg-blue-500/10 text-blue-500"
                              : service.status === "Aguardando aprovação"
                                ? "bg-yellow-500/10 text-yellow-500"
                                : "bg-orange-500/10 text-orange-500"
                        }`}
                      >
                        {service.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alertas</CardTitle>
              <CardDescription>Notificações importantes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {alertas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-4 text-center">
                  <AlertTriangle className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">Nenhum alerta no momento</p>
                </div>
              ) : (
                alertas.map((alerta) => (
                  <div key={alerta.id} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                    <div
                      className={`p-1 rounded-full ${
                        alerta.urgencia === "alta"
                          ? "bg-red-500/10"
                          : alerta.urgencia === "media"
                            ? "bg-yellow-500/10"
                            : "bg-blue-500/10"
                      }`}
                    >
                      <AlertTriangle
                        className={`h-3 w-3 ${
                          alerta.urgencia === "alta"
                            ? "text-red-500"
                            : alerta.urgencia === "media"
                              ? "text-yellow-500"
                              : "text-blue-500"
                        }`}
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{alerta.titulo}</p>
                      <p className="text-xs text-muted-foreground">{alerta.descricao}</p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
              <CardDescription>Acesso rápido às principais funcionalidades</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Users className="w-4 h-4 mr-2" />
                Cadastrar Cliente
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Car className="w-4 h-4 mr-2" />
                Registrar Carro
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Wrench className="w-4 h-4 mr-2" />
                Adicionar Peça
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Criar Orçamento
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <TrendingUp className="w-4 h-4 mr-2" />
                Ver Relatórios
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
