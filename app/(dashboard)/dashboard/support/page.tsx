"use client"

import { useState } from "react"
import { useTranslations } from "@/lib/use-i18n"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Search, 
  Book, 
  MessageCircle, 
  Phone, 
  Mail, 
  FileText,
  ExternalLink,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Video,
  Users,
  Zap
} from "lucide-react"

export default function SupportPage() {
  const t = useTranslations()
  const t = useTranslations()
  const [searchQuery, setSearchQuery] = useState("")

  const faqs = [
    {
      category: "Начало работы",
      questions: [
        { q: "Как подключить мое первое устройство?", a: "Перейдите в Устройства > Добавить устройство и следуйте мастеру настройки." },
        { q: "Какие минимальные требования к системе?", a: "Устройства должны иметь стабильный интернет и поддержку нашего агента." },
        { q: "Как пригласить членов команды?", a: "Перейдите в Настройки > Команда и нажмите 'Пригласить'." }
      ]
    },
    {
      category: "AI Агенты",
      questions: [
        { q: "Как развернуть AI агента?", a: "Выберите агента из маркетплейса или создайте пользовательского на странице AI Агентов." },
        { q: "Могу ли я обучать собственные модели?", a: "Да, планы Enterprise поддерживают обучение и дообучение пользовательских моделей." },
        { q: "В чем разница между типами агентов?", a: "Мониторинговые агенты наблюдают, оптимизирующие агенты изменяют, предиктивные агенты прогнозируют." }
      ]
    },
    {
      category: "Биллинг",
      questions: [
        { q: "Как рассчитывается использование?", a: "На основе количества устройств, часов обслуживания и данных, обработанных в месяц." },
        { q: "Могу ли я обновить план в середине цикла?", a: "Да, обновления рассчитываются пропорционально и вступают в силу немедленно." },
        { q: "Какие методы оплаты принимаются?", a: "Мы принимаем все основные кредитные карты, банковские переводы и провода для Enterprise." }
      ]
    }
  ]

  const tickets = [
    { id: "ТКТ-2847", subject: "Проблемы с подключением GPU кластера", status: "open", priority: "high", created: "2 часа назад", updated: "30 мин назад" },
    { id: "ТКТ-2845", subject: "Вопросы о лимитах API", status: "in-progress", priority: "medium", created: "1 день назад", updated: "4 часа назад" },
    { id: "ТКТ-2841", subject: "Уточнение биллинга за Q1", status: "resolved", priority: "low", created: "3 дня назад", updated: "2 дня назад" },
    { id: "ТКТ-2838", subject: "Помощь с развертыванием пользовательского агента", status: "resolved", priority: "medium", created: "5 дней назад", updated: "4 дня назад" }
  ]

  const resources = [
    { title: "Руководство для начинающих", description: "Полное пошаговое руководство для новых пользователей", icon: Book, link: "#" },
    { title: "Документация API", description: "Полный справочник API и примеры", icon: FileText, link: "#" },
    { title: "Видеоуроки", description: "Пошаговые видеогайды", icon: Video, link: "#" },
    { title: "Сообщество", description: "Общайтесь с другими пользователями", icon: Users, link: "#" },
    { title: "Лучшие практики", description: "Советы по оптимизации и паттерны", icon: Zap, link: "#" },
    { title: "История изменений", description: "Последние обновления и изменения", icon: FileText, link: "#" }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "in-progress": return "bg-amber-500/20 text-amber-400 border-amber-500/30"
      case "resolved": return "bg-green-500/20 text-green-400 border-green-500/30"
      default: return "bg-muted text-muted-foreground"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-red-400"
      case "medium": return "text-amber-400"
      case "low": return "text-green-400"
      default: return "text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">{t.support.title}</h1>
        <p className="text-muted-foreground">{t.support.description}</p>
      </div>

      {/* Search */}
      <Card className="border-border/50 bg-gradient-to-r from-primary/10 to-primary/5">
        <CardContent className="pt-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-xl font-semibold">{t.support.title}</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder={t.support.searchPlaceholder}
                className="pl-10 h-12 bg-background/80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              <span className="text-muted-foreground">{t.support.popularLabel}</span>
              <Button variant="link" className="h-auto p-0 text-primary">{t.support.connectDevice}</Button>
              <Button variant="link" className="h-auto p-0 text-primary">{t.support.deployAgent}</Button>
              <Button variant="link" className="h-auto p-0 text-primary">{t.support.apiAuth}</Button>
              <Button variant="link" className="h-auto p-0 text-primary">{t.support.billing}</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Contact Options */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-colors cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{t.support.liveChat}</h3>
                <p className="text-sm text-muted-foreground">{t.support.manageRequests}</p>
                <Badge variant="outline" className="mt-1 text-green-400 border-green-500/30">{t.support.online}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-colors cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{t.support.emailSupport}</h3>
                <p className="text-sm text-muted-foreground">support@zhelezoapp.com</p>
                <p className="text-xs text-muted-foreground mt-1">Ответ в течение 24 ч</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 hover:border-primary/50 transition-colors cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{t.support.phoneSupport}</h3>
                <p className="text-sm text-muted-foreground">+7 (495) 123-45-67</p>
                <p className="text-xs text-muted-foreground mt-1">{t.support.enterpriseOnly}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tickets" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="tickets" className="gap-2">
            <MessageCircle className="h-4 w-4" />
            {t.support.myTickets}
          </TabsTrigger>
          <TabsTrigger value="faq" className="gap-2">
            <HelpCircle className="h-4 w-4" />
            {t.support.faqTab}
          </TabsTrigger>
          <TabsTrigger value="resources" className="gap-2">
            <Book className="h-4 w-4" />
            {t.support.resourcesTab}
        <TabsContent value="tickets" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t.support.supportTickets}</CardTitle>
                <CardDescription>{t.support.manageRequests}</CardDescription>
              </div>
              <Button>
                <MessageCircle className="mr-2 h-4 w-4" />
                {t.support.newTicket}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div>
                        {ticket.status === "resolved" ? (
                          <CheckCircle2 className="h-5 w-5 text-green-400" />
                        ) : ticket.status === "in-progress" ? (
                          <Clock className="h-5 w-5 text-amber-400" />
                        ) : (
                          <AlertCircle className={`h-5 w-5 ${getPriorityColor(ticket.priority)}`} />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-muted-foreground">{ticket.id}</span>
                          <span className="font-medium">{ticket.subject}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>Created: {ticket.created}</span>
                          <span>Updated: {ticket.updated}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={getStatusColor(ticket.status)}>
                        {ticket.status.replace("-", " ")}
                      </Badge>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* New Ticket Form */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>{t.support.submitNewTicket}</CardTitle>
              <CardDescription>{t.support.ticketPlaceholder}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">{t.support.category}</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder={t.support.selectCategory} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">{t.support.technicalIssue}</SelectItem>
                      <SelectItem value="billing">{t.support.billingQuestion}</SelectItem>
                      <SelectItem value="feature">{t.support.featureRequest}</SelectItem>
                      <SelectItem value="account">{t.support.accountIssue}</SelectItem>
                      <SelectItem value="other">{t.support.other}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">{t.support.selectPriority}</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder={t.support.selectPriority} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">{t.support.priorityLow}</SelectItem>
                      <SelectItem value="medium">{t.support.priorityMedium}</SelectItem>
                      <SelectItem value="high">{t.support.priorityHigh}</SelectItem>
                      <SelectItem value="critical">{t.support.priorityCritical}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
              <Label htmlFor="subject">{t.support.subject}</Label>
              <Input id="subject" placeholder="Краткое описание вашей проблемы" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">{t.support.description}</Label>
                <textarea 
                  id="description" 
                  className="w-full min-h-[150px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder={t.support.ticketPlaceholder}
                />
              </div>

              <div className="flex justify-end">
                <Button>{t.support.submitTicketButton}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faq" className="space-y-6">
          {faqs.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg">{category.category}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.questions.map((item, index) => (
                  <div key={index} className="p-4 rounded-lg border border-border/50 bg-muted/20">
                    <div className="flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium">{item.q}</p>
                        <p className="text-sm text-muted-foreground mt-1">{item.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource, index) => (
              <Card key={index} className="border-border/50 bg-card/50 hover:border-primary/50 transition-colors cursor-pointer group">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                      <resource.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">{resource.title}</h3>
                        <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>{t.support.systemStatus}</CardTitle>
              <CardDescription>{t.support.statusDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: t.support.apiServices, status: t.support.operational },
                  { name: t.support.dashboard, status: t.support.operational },
                  { name: t.support.deviceManagement, status: t.support.operational },
                  { name: t.support.aiInference, status: t.support.operational },
                  { name: t.support.dataProcessing, status: t.support.operational }
                ].map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/20">
                    <span>{service.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-sm text-green-400">{service.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  {t.support.viewFullStatus}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
