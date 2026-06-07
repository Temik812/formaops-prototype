import * as React from "react"
import {
  Activity,
  ArrowRight,
  Bell,
  Boxes,
  CalendarClock,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Code2,
  Columns3,
  Command,
  Database,
  FilePlus2,
  Filter,
  Gauge,
  Grip,
  History,
  Inbox,
  KanbanSquare,
  Layers3,
  LayoutDashboard,
  ListChecks,
  LockKeyhole,
  MessageSquareText,
  MoreHorizontal,
  PanelRightOpen,
  PencilLine,
  Plus,
  Rocket,
  Search,
  Settings2,
  ShieldCheck,
  Table2,
  UserRound,
  WandSparkles,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

type Screen = "overview" | "create" | "workspace"
type WizardStep = "template" | "schema" | "workflow" | "review"
type WorkspaceView = "table" | "kanban" | "analytics"

type FieldKey =
  | "client"
  | "title"
  | "status"
  | "owner"
  | "priority"
  | "budget"
  | "due"
  | "source"
  | "comment"
  | "sla"

type FieldConfig = {
  key: FieldKey
  label: string
  type: string
  enabled: boolean
  locked?: boolean
}

type RequestItem = {
  id: number
  client: string
  title: string
  status: string
  owner: string
  priority: "critical" | "high" | "medium" | "low"
  budget: number
  due: string
  source: string
  comment: string
  sla: number
}

const initialFields: FieldConfig[] = [
  { key: "client", label: "Клиент", type: "relation", enabled: true, locked: true },
  { key: "title", label: "Заявка", type: "text", enabled: true, locked: true },
  { key: "status", label: "Статус", type: "pipeline", enabled: true, locked: true },
  { key: "owner", label: "Ответственный", type: "user", enabled: true },
  { key: "priority", label: "Приоритет", type: "select", enabled: true },
  { key: "budget", label: "Бюджет", type: "currency", enabled: true },
  { key: "due", label: "Срок", type: "date", enabled: true },
  { key: "source", label: "Источник", type: "select", enabled: true },
  { key: "sla", label: "SLA, ч", type: "number", enabled: true },
  { key: "comment", label: "Комментарий", type: "long text", enabled: false },
]

const initialStatuses = ["Новая", "Квалификация", "В работе", "Ждёт клиента", "Закрыта"]

const initialRequests: RequestItem[] = [
  {
    id: 101,
    client: "Kalin Design",
    title: "Запустить форму заявок для сайта",
    status: "Новая",
    owner: "Артём",
    priority: "critical",
    budget: 90000,
    due: "2026-06-12",
    source: "Сайт",
    comment: "Нужно показать быстрый operational flow",
    sla: 6,
  },
  {
    id: 102,
    client: "Bright Fit",
    title: "Учёт пробных тренировок и обратных звонков",
    status: "Квалификация",
    owner: "Марина",
    priority: "high",
    budget: 56000,
    due: "2026-06-15",
    source: "Telegram",
    comment: "Нужны филиалы и менеджеры",
    sla: 12,
  },
  {
    id: 103,
    client: "AutoPoint",
    title: "Pipeline входящих заявок сервиса",
    status: "В работе",
    owner: "Илья",
    priority: "medium",
    budget: 74000,
    due: "2026-06-18",
    source: "Звонок",
    comment: "Договорились на демо",
    sla: 24,
  },
  {
    id: 104,
    client: "Nord Clinic",
    title: "Заменить Excel администраторов",
    status: "Ждёт клиента",
    owner: "Артём",
    priority: "medium",
    budget: 68000,
    due: "2026-06-20",
    source: "Реферал",
    comment: "Ждём список статусов",
    sla: 18,
  },
  {
    id: 105,
    client: "Fresh Coffee",
    title: "Заявки на корпоративные дегустации",
    status: "Закрыта",
    owner: "Марина",
    priority: "low",
    budget: 42000,
    due: "2026-06-10",
    source: "Instagram",
    comment: "Можно использовать как демо-кейс",
    sla: 48,
  },
]

const templates = [
  {
    id: "requests",
    icon: Inbox,
    title: "Заявки клиентов",
    desc: "Входящие обращения, статусы, ответственные, SLA и бюджет.",
    readiness: 92,
    tags: ["CRM", "Support", "Sales"],
    recommended: true,
  },
  {
    id: "warehouse",
    icon: Boxes,
    title: "Склад и закупки",
    desc: "Остатки, поставщики, заявки на закупку и движения.",
    readiness: 47,
    tags: ["Ops", "Inventory"],
    recommended: false,
  },
  {
    id: "learning",
    icon: ShieldCheck,
    title: "Обучение команды",
    desc: "Модули, сотрудники, проверки, доступы и прогресс.",
    readiness: 38,
    tags: ["HR", "Education"],
    recommended: false,
  },
]

const steps: { id: WizardStep; title: string; desc: string }[] = [
  { id: "template", title: "Шаблон", desc: "Берём стартовую структуру" },
  { id: "schema", title: "Схема", desc: "Настраиваем поля и сущности" },
  { id: "workflow", title: "Workflow", desc: "Статусы, роли, views" },
  { id: "review", title: "Запуск", desc: "Подтверждаем план workspace" },
]

const priorityTone = {
  critical: "border-red-400/40 bg-red-500/10 text-red-200",
  high: "border-orange-400/40 bg-orange-500/10 text-orange-200",
  medium: "border-amber-400/40 bg-amber-500/10 text-amber-100",
  low: "border-emerald-400/40 bg-emerald-500/10 text-emerald-200",
}

const priorityLabel = {
  critical: "Критично",
  high: "Высокий",
  medium: "Средний",
  low: "Низкий",
}

const screenTitle = {
  overview: "Операционные workspace",
  create: "Create Studio",
  workspace: "CRM workspace",
}

function money(value: number) {
  return `${value.toLocaleString("ru-RU")} ₽`
}

function compactMoney(value: number) {
  return `${Math.round(value / 1000)}k`
}

function shortDate(value: string) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
  }).format(new Date(value))
}

function App() {
  const [screen, setScreen] = React.useState<Screen>("overview")
  const [wizardStep, setWizardStep] = React.useState<WizardStep>("template")
  const [workspaceView, setWorkspaceView] = React.useState<WorkspaceView>("table")
  const [selectedTemplate, setSelectedTemplate] = React.useState("requests")
  const [fields, setFields] = React.useState(initialFields)
  const [statuses, setStatuses] = React.useState(initialStatuses)
  const [requests, setRequests] = React.useState(initialRequests)
  const [search, setSearch] = React.useState("")
  const [newStatus, setNewStatus] = React.useState("")
  const [selectedRequestId, setSelectedRequestId] = React.useState(101)
  const [newRequestOpen, setNewRequestOpen] = React.useState(false)
  const [notification, setNotification] = React.useState("Workspace готов к клику")
  const [form, setForm] = React.useState({
    client: "Mango Studio",
    title: "Настроить входящие заявки на дизайн-проекты",
    budget: "62000",
    due: "2026-06-22",
  })

  const selectedRequest =
    requests.find((request) => request.id === selectedRequestId) ?? requests[0]
  const activeFields = fields.filter((field) => field.enabled)
  const filteredRequests = requests.filter((request) =>
    [request.client, request.title, request.owner, request.status]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  const totalBudget = requests.reduce((sum, request) => sum + request.budget, 0)
  const openRequests = requests.filter(
    (request) => request.status !== statuses[statuses.length - 1]
  ).length
  const overdueRisk = requests.filter((request) => request.sla <= 12).length

  function flash(message: string) {
    setNotification(message)
  }

  function toggleField(key: FieldKey, checked: boolean) {
    setFields((current) =>
      current.map((field) =>
        field.key === key && !field.locked ? { ...field, enabled: checked } : field
      )
    )
    flash(checked ? "Поле включено в workspace" : "Поле скрыто из views")
  }

  function addStatus() {
    const value = newStatus.trim()
    if (!value || statuses.includes(value)) return
    setStatuses((current) => [...current.slice(0, -1), value, current[current.length - 1]])
    setNewStatus("")
    flash(`Статус “${value}” добавлен в pipeline`)
  }

  function changeStatus(id: number, status: string) {
    setRequests((current) =>
      current.map((request) => (request.id === id ? { ...request, status } : request))
    )
    flash(`Заявка переведена в “${status}”`)
  }

  function advanceStatus(id: number) {
    setRequests((current) =>
      current.map((request) => {
        if (request.id !== id) return request
        const index = statuses.indexOf(request.status)
        return { ...request, status: statuses[Math.min(index + 1, statuses.length - 1)] }
      })
    )
    flash("Статус заявки обновлён")
  }

  function buildWorkspace() {
    setScreen("workspace")
    setWorkspaceView("table")
    flash("Workspace собран из шаблона без AI")
  }

  function addRequest() {
    const created: RequestItem = {
      id: Date.now(),
      client: form.client,
      title: form.title,
      status: statuses[0],
      owner: "Артём",
      priority: "medium",
      budget: Number(form.budget || 0),
      due: form.due,
      source: "Ручной ввод",
      comment: "Создано в prototype-v2",
      sla: 24,
    }
    setRequests((current) => [created, ...current])
    setSelectedRequestId(created.id)
    setNewRequestOpen(false)
    flash("Новая заявка добавлена в таблицу, kanban и аналитику")
  }

  return (
    <TooltipProvider>
      <div className="min-h-svh overflow-hidden bg-background text-foreground">
        <div className="pointer-events-none fixed inset-0 ops-backdrop" />
        <div className="relative grid min-h-svh grid-cols-[280px_minmax(0,1fr)] max-xl:grid-cols-[84px_minmax(0,1fr)] max-md:block">
          <Sidebar screen={screen} setScreen={setScreen} notification={notification} />
          <main className="min-w-0 px-5 py-4 max-md:px-3">
            <Topbar title={screenTitle[screen]} setScreen={setScreen} notification={notification} />
            {screen === "overview" && (
              <Overview
                setScreen={setScreen}
                requests={requests}
                totalBudget={totalBudget}
                openRequests={openRequests}
                overdueRisk={overdueRisk}
                selectedTemplate={selectedTemplate}
                setSelectedTemplate={setSelectedTemplate}
              />
            )}
            {screen === "create" && (
              <CreateStudio
                fields={fields}
                statuses={statuses}
                wizardStep={wizardStep}
                setWizardStep={setWizardStep}
                selectedTemplate={selectedTemplate}
                setSelectedTemplate={setSelectedTemplate}
                toggleField={toggleField}
                newStatus={newStatus}
                setNewStatus={setNewStatus}
                addStatus={addStatus}
                buildWorkspace={buildWorkspace}
              />
            )}
            {screen === "workspace" && (
              <Workspace
                requests={requests}
                fields={fields}
                activeFields={activeFields}
                statuses={statuses}
                search={search}
                setSearch={setSearch}
                filteredRequests={filteredRequests}
                workspaceView={workspaceView}
                setWorkspaceView={setWorkspaceView}
                selectedRequest={selectedRequest}
                setSelectedRequestId={setSelectedRequestId}
                changeStatus={changeStatus}
                advanceStatus={advanceStatus}
                toggleField={toggleField}
                totalBudget={totalBudget}
                openRequests={openRequests}
                overdueRisk={overdueRisk}
                newRequestOpen={newRequestOpen}
                setNewRequestOpen={setNewRequestOpen}
                form={form}
                setForm={setForm}
                addRequest={addRequest}
                setScreen={setScreen}
              />
            )}
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}

function Sidebar({
  screen,
  setScreen,
  notification,
}: {
  screen: Screen
  setScreen: (screen: Screen) => void
  notification: string
}) {
  const nav = [
    { id: "overview" as const, label: "Home", icon: LayoutDashboard },
    { id: "create" as const, label: "Create Studio", icon: WandSparkles },
    { id: "workspace" as const, label: "CRM Workspace", icon: Table2 },
  ]

  return (
    <aside className="sticky top-0 z-20 flex h-svh flex-col border-r border-white/10 bg-black/35 px-3 py-4 backdrop-blur-2xl max-md:static max-md:h-auto max-md:flex-row max-md:items-center max-md:gap-2 max-md:overflow-x-auto max-md:border-b max-md:border-r-0">
      <div className="mb-7 flex items-center gap-3 px-2 max-xl:justify-center max-md:mb-0">
        <div className="grid size-10 place-items-center rounded-xl border border-lime-300/30 bg-lime-300 text-sm font-black text-black shadow-[0_0_40px_rgba(190,255,115,.18)]">
          FO
        </div>
        <div className="max-xl:hidden">
          <div className="text-sm font-semibold tracking-wide">FormaOps</div>
          <div className="font-mono text-[11px] text-muted-foreground">workspace builder</div>
        </div>
      </div>

      <nav className="grid gap-2 max-md:grid-flow-col">
        {nav.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <Button
                variant={screen === item.id ? "secondary" : "ghost"}
                className={cn(
                  "h-10 justify-start gap-3 rounded-xl px-3 text-muted-foreground max-xl:justify-center max-xl:px-0",
                  screen === item.id &&
                    "border border-lime-300/25 bg-lime-300/12 text-lime-100"
                )}
                onClick={() => setScreen(item.id)}
              >
                <item.icon className="size-4" />
                <span className="max-xl:hidden">{item.label}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">{item.label}</TooltipContent>
          </Tooltip>
        ))}
      </nav>

      <div className="mt-auto space-y-3 max-xl:hidden max-md:hidden">
        <Card className="border-white/10 bg-white/[0.03]">
          <CardContent className="p-3">
            <div className="mb-3 flex items-center gap-2">
              <span className="size-2 rounded-full bg-lime-300 shadow-[0_0_18px_rgba(190,255,115,.9)]" />
              <span className="text-xs font-medium text-lime-100">Live prototype</span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{notification}</p>
          </CardContent>
        </Card>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Code2 className="size-3.5" />
            no-AI build mode
          </div>
          <Progress value={73} className="h-1.5" />
        </div>
      </div>
    </aside>
  )
}

function Topbar({
  title,
  setScreen,
  notification,
}: {
  title: string
  setScreen: (screen: Screen) => void
  notification: string
}) {
  return (
    <header className="mb-4 flex min-h-14 items-center justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
      <div>
        <div className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-lime-200/70">
          <Command className="size-3.5" />
          диплом как стартап
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden min-w-64 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-muted-foreground lg:flex">
          <Activity className="size-3.5 text-lime-200" />
          {notification}
        </div>
        <Button variant="outline" size="icon" className="rounded-xl border-white/10 bg-white/[0.04]">
          <Bell className="size-4" />
        </Button>
        <Button className="h-9 rounded-xl bg-lime-300 text-black hover:bg-lime-200" onClick={() => setScreen("create")}>
          <Plus className="size-4" />
          Create
        </Button>
      </div>
    </header>
  )
}

function Overview({
  setScreen,
  requests,
  totalBudget,
  openRequests,
  overdueRisk,
  selectedTemplate,
  setSelectedTemplate,
}: {
  setScreen: (screen: Screen) => void
  requests: RequestItem[]
  totalBudget: number
  openRequests: number
  overdueRisk: number
  selectedTemplate: string
  setSelectedTemplate: (id: string) => void
}) {
  return (
    <div className="grid gap-4">
      <section className="grid grid-cols-[minmax(0,1fr)_360px] gap-4 max-lg:grid-cols-1">
        <Card className="overflow-hidden border-white/10 bg-white/[0.04]">
          <CardContent className="grid min-h-[360px] grid-cols-[minmax(0,1fr)_320px] gap-6 p-5 max-lg:grid-cols-1">
            <div className="flex min-w-0 flex-col justify-between">
              <div>
                <Badge className="mb-5 border-lime-300/30 bg-lime-300/10 text-lime-100" variant="outline">
                  no-AI MVP · template-first
                </Badge>
                <h2 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight max-md:text-3xl">
                  Быстрая операционная CRM, которую можно собрать без разработчика.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                  Первый рабочий сценарий: малый бизнес создаёт workspace для заявок клиентов
                  через шаблон, правит структуру и сразу работает с таблицей, kanban и аналитикой.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-2">
                <Button className="h-10 rounded-xl bg-lime-300 text-black hover:bg-lime-200" onClick={() => setScreen("create")}>
                  <Rocket className="size-4" />
                  Собрать workspace
                </Button>
                <Button variant="outline" className="h-10 rounded-xl border-white/10 bg-white/[0.04]" onClick={() => setScreen("workspace")}>
                  <PanelRightOpen className="size-4" />
                  Открыть CRM
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
              <div className="mb-3 flex items-center justify-between">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  workspace preview
                </div>
                <Badge variant="outline" className="border-emerald-300/30 text-emerald-200">
                  active
                </Badge>
              </div>
              <div className="grid gap-2">
                {["Заявки", "Клиенты", "Сотрудники", "События"].map((item, index) => (
                  <div key={item} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="flex items-center gap-3">
                      <div className="grid size-8 place-items-center rounded-lg bg-lime-300/10 text-lime-100">
                        {index + 1}
                      </div>
                      <span className="font-medium">{item}</span>
                    </div>
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
              <Separator className="my-4 bg-white/10" />
              <div className="grid grid-cols-3 gap-2">
                {["Table", "Kanban", "Analytics"].map((item) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center text-xs text-muted-foreground">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-lime-300 text-black">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="size-5" />
              Demo score
            </CardTitle>
            <CardDescription className="text-black/65">
              Насколько прототип уже похож на первый продукт.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="text-6xl font-semibold tracking-tight">78%</div>
              <p className="mt-2 text-sm text-black/65">готово для обсуждения MVP-логики</p>
            </div>
            <div className="grid gap-3 text-sm">
              {[
                ["Flow", 88],
                ["Data model", 76],
                ["UI quality", 81],
                ["Backend scope", 42],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="mb-1 flex justify-between">
                    <span>{label}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-black/20">
                    <div className="h-1.5 rounded-full bg-black" style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-4 gap-4 max-xl:grid-cols-2 max-sm:grid-cols-1">
        <MetricCard icon={ClipboardList} label="Заявок" value={requests.length.toString()} note={`${openRequests} активные`} />
        <MetricCard icon={CircleDollarSign} label="Pipeline" value={compactMoney(totalBudget)} note="потенциальный бюджет" />
        <MetricCard icon={CalendarClock} label="SLA риск" value={overdueRisk.toString()} note="быстрые реакции" />
        <MetricCard icon={Database} label="Сущности" value="5" note="заявки, клиенты, команда" />
      </section>

      <section className="grid grid-cols-[minmax(0,1fr)_420px] gap-4 max-xl:grid-cols-1">
        <Card className="border-white/10 bg-white/[0.04]">
          <CardHeader>
            <div>
              <CardTitle>Шаблоны для первой версии</CardTitle>
              <CardDescription>В v2 делаем не бесконечный конструктор, а сильный стартовый кейс.</CardDescription>
            </div>
            <CardAction>
              <Button variant="outline" className="rounded-xl border-white/10 bg-white/[0.04]" onClick={() => setScreen("create")}>
                Настроить
                <ArrowRight className="size-4" />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3 max-lg:grid-cols-1">
            {templates.map((template) => (
              <button
                key={template.id}
                className={cn(
                  "rounded-2xl border p-4 text-left transition hover:-translate-y-0.5",
                  selectedTemplate === template.id
                    ? "border-lime-300/40 bg-lime-300/10"
                    : "border-white/10 bg-black/20 hover:border-white/20"
                )}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="grid size-11 place-items-center rounded-xl bg-white/[0.06] text-lime-100">
                    <template.icon className="size-5" />
                  </div>
                  {template.recommended && <Badge className="bg-lime-300 text-black">core</Badge>}
                </div>
                <h3 className="font-semibold">{template.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{template.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {template.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="border-white/10 text-muted-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                    <span>readiness</span>
                    <span>{template.readiness}%</span>
                  </div>
                  <Progress value={template.readiness} className="h-1.5" />
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-white/[0.04]">
          <CardHeader>
            <CardTitle>Flow продукта</CardTitle>
            <CardDescription>Как объяснять демо без AI и без лишней магии.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ["01", "Выбор шаблона", "Показываем понятный business use case."],
              ["02", "План workspace", "Сущности, поля, views и роли до сборки."],
              ["03", "Редактирование", "Пользователь меняет структуру и работает с данными."],
              ["04", "Переход к AI", "Позже модель будет заполнять этот же flow."],
            ].map(([num, title, desc]) => (
              <div key={num} className="grid grid-cols-[42px_minmax(0,1fr)] gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
                <div className="font-mono text-sm text-lime-200">{num}</div>
                <div>
                  <div className="font-medium">{title}</div>
                  <div className="text-sm text-muted-foreground">{desc}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: React.ElementType
  label: string
  value: string
  note: string
}) {
  return (
    <Card className="border-white/10 bg-white/[0.04]">
      <CardContent className="p-4">
        <div className="mb-6 flex items-center justify-between">
          <div className="grid size-10 place-items-center rounded-xl bg-white/[0.05] text-lime-100">
            <Icon className="size-5" />
          </div>
          <MoreHorizontal className="size-4 text-muted-foreground" />
        </div>
        <div className="text-3xl font-semibold tracking-tight">{value}</div>
        <div className="mt-1 text-sm text-muted-foreground">{label} · {note}</div>
      </CardContent>
    </Card>
  )
}

function CreateStudio({
  fields,
  statuses,
  wizardStep,
  setWizardStep,
  selectedTemplate,
  setSelectedTemplate,
  toggleField,
  newStatus,
  setNewStatus,
  addStatus,
  buildWorkspace,
}: {
  fields: FieldConfig[]
  statuses: string[]
  wizardStep: WizardStep
  setWizardStep: (step: WizardStep) => void
  selectedTemplate: string
  setSelectedTemplate: (id: string) => void
  toggleField: (key: FieldKey, checked: boolean) => void
  newStatus: string
  setNewStatus: (value: string) => void
  addStatus: () => void
  buildWorkspace: () => void
}) {
  const activeIndex = steps.findIndex((step) => step.id === wizardStep)
  const completeness = 58 + activeIndex * 12

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_390px] gap-4 max-xl:grid-cols-1">
      <Card className="border-white/10 bg-white/[0.04]">
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div>
            <Badge variant="outline" className="mb-3 border-lime-300/30 text-lime-100">
              Create Studio · deterministic mode
            </Badge>
            <CardTitle className="text-2xl">Собрать CRM без AI</CardTitle>
            <CardDescription>
              Пользователь проходит wizard, подтверждает план и получает рабочий workspace.
            </CardDescription>
          </div>
          <Badge className="bg-white text-black">{completeness}%</Badge>
        </CardHeader>
        <CardContent className="grid gap-5">
          <div className="grid grid-cols-4 gap-2 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {steps.map((step, index) => (
              <button
                key={step.id}
                className={cn(
                  "rounded-2xl border p-3 text-left transition",
                  wizardStep === step.id
                    ? "border-lime-300/40 bg-lime-300/10"
                    : "border-white/10 bg-black/20 hover:border-white/20"
                )}
                onClick={() => setWizardStep(step.id)}
              >
                <div className="mb-3 font-mono text-xs text-lime-200">{String(index + 1).padStart(2, "0")}</div>
                <div className="font-semibold">{step.title}</div>
                <div className="text-xs leading-5 text-muted-foreground">{step.desc}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            {wizardStep === "template" && (
              <div>
                <SectionLabel icon={Layers3} title="1. Выбери стартовый сценарий" />
                <div className="grid grid-cols-3 gap-3 max-lg:grid-cols-1">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      className={cn(
                        "rounded-2xl border p-4 text-left",
                        selectedTemplate === template.id
                          ? "border-lime-300/40 bg-lime-300/10"
                          : "border-white/10 bg-white/[0.03]"
                      )}
                      onClick={() => setSelectedTemplate(template.id)}
                    >
                      <template.icon className="mb-4 size-5 text-lime-100" />
                      <div className="font-semibold">{template.title}</div>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{template.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {wizardStep === "schema" && (
              <div>
                <SectionLabel icon={Database} title="2. Схема данных" />
                <div className="grid grid-cols-2 gap-3 max-lg:grid-cols-1">
                  {fields.map((field) => (
                    <label key={field.key} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <div>
                        <div className="font-medium">{field.label}</div>
                        <div className="font-mono text-[11px] text-muted-foreground">{field.type}</div>
                      </div>
                      <Switch
                        checked={field.enabled}
                        disabled={field.locked}
                        onCheckedChange={(checked) => toggleField(field.key, checked)}
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {wizardStep === "workflow" && (
              <div>
                <SectionLabel icon={Columns3} title="3. Pipeline и роли" />
                <div className="grid grid-cols-[minmax(0,1fr)_280px] gap-4 max-lg:grid-cols-1">
                  <div className="space-y-2">
                    {statuses.map((status, index) => (
                      <div key={status} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <div className="flex items-center gap-3">
                          <Grip className="size-4 text-muted-foreground" />
                          <span>{status}</span>
                        </div>
                        <Badge variant="outline" className="border-white/10 text-muted-foreground">
                          step {index + 1}
                        </Badge>
                      </div>
                    ))}
                    <div className="flex gap-2 pt-2">
                      <Input
                        value={newStatus}
                        onChange={(event) => setNewStatus(event.target.value)}
                        placeholder="Новый статус"
                        className="border-white/10 bg-white/[0.04]"
                      />
                      <Button variant="outline" className="border-white/10 bg-white/[0.04]" onClick={addStatus}>
                        <Plus className="size-4" />
                        Add
                      </Button>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    {[
                      ["Менеджер", "создаёт и ведёт заявки"],
                      ["Руководитель", "видит аналитику и нагрузку"],
                      ["Админ", "меняет схему workspace"],
                    ].map(([role, desc]) => (
                      <div key={role} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <div className="font-medium">{role}</div>
                        <div className="text-xs text-muted-foreground">{desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {wizardStep === "review" && (
              <div>
                <SectionLabel icon={Check} title="4. План сборки" />
                <div className="grid grid-cols-2 gap-3 max-lg:grid-cols-1">
                  {[
                    ["5 сущностей", "Заявки, клиенты, сотрудники, статусы, события"],
                    ["3 рабочих вида", "Таблица, kanban, dashboard"],
                    ["10 полей", "Можно включать и выключать без кода"],
                    ["Роли доступа", "Менеджер, руководитель, администратор"],
                  ].map(([title, desc]) => (
                    <div key={title} className="rounded-xl border border-lime-300/20 bg-lime-300/8 p-4">
                      <div className="font-semibold text-lime-100">{title}</div>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{desc}</p>
                    </div>
                  ))}
                </div>
                <Button className="mt-4 h-11 rounded-xl bg-lime-300 text-black hover:bg-lime-200" onClick={buildWorkspace}>
                  <Rocket className="size-4" />
                  Собрать workspace
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/10 bg-white/[0.04]">
        <CardHeader>
          <CardTitle>Live plan</CardTitle>
          <CardDescription>Правая панель должна быть аналогом “плана” перед генерацией.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>Готовность workspace</span>
              <span className="text-lime-200">{completeness}%</span>
            </div>
            <Progress value={completeness} className="h-2" />
          </div>
          <Separator className="bg-white/10" />
          {[
            { icon: Table2, label: "Таблица заявок", value: `${fields.filter((f) => f.enabled).length} полей` },
            { icon: KanbanSquare, label: "Kanban", value: `${statuses.length} статусов` },
            { icon: Gauge, label: "Dashboard", value: "SLA, бюджет, нагрузка" },
            { icon: LockKeyhole, label: "Доступы", value: "простые роли MVP" },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
              <item.icon className="mt-0.5 size-4 text-lime-200" />
              <div>
                <div className="font-medium">{item.label}</div>
                <div className="text-sm text-muted-foreground">{item.value}</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function SectionLabel({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <div className="grid size-8 place-items-center rounded-lg bg-lime-300/10 text-lime-100">
        <Icon className="size-4" />
      </div>
      <h2 className="text-lg font-semibold">{title}</h2>
    </div>
  )
}

function Workspace({
  requests,
  fields,
  activeFields,
  statuses,
  search,
  setSearch,
  filteredRequests,
  workspaceView,
  setWorkspaceView,
  selectedRequest,
  setSelectedRequestId,
  changeStatus,
  advanceStatus,
  toggleField,
  totalBudget,
  openRequests,
  overdueRisk,
  newRequestOpen,
  setNewRequestOpen,
  form,
  setForm,
  addRequest,
  setScreen,
}: {
  requests: RequestItem[]
  fields: FieldConfig[]
  activeFields: FieldConfig[]
  statuses: string[]
  search: string
  setSearch: (value: string) => void
  filteredRequests: RequestItem[]
  workspaceView: WorkspaceView
  setWorkspaceView: (view: WorkspaceView) => void
  selectedRequest: RequestItem
  setSelectedRequestId: (id: number) => void
  changeStatus: (id: number, status: string) => void
  advanceStatus: (id: number) => void
  toggleField: (key: FieldKey, checked: boolean) => void
  totalBudget: number
  openRequests: number
  overdueRisk: number
  newRequestOpen: boolean
  setNewRequestOpen: (open: boolean) => void
  form: { client: string; title: string; budget: string; due: string }
  setForm: React.Dispatch<React.SetStateAction<{ client: string; title: string; budget: string; due: string }>>
  addRequest: () => void
  setScreen: (screen: Screen) => void
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_360px] gap-4 max-2xl:grid-cols-1">
      <Card className="min-w-0 border-white/10 bg-white/[0.04]">
        <CardHeader className="flex-row items-start justify-between gap-4 max-lg:flex-col">
          <div>
            <Badge variant="outline" className="mb-3 border-lime-300/30 text-lime-100">
              live workspace
            </Badge>
            <CardTitle className="text-2xl">CRM: заявки клиентов</CardTitle>
            <CardDescription>
              Тут пользователь уже не “создаёт”, а работает: заявки, pipeline, аналитика, структура.
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="rounded-xl border-white/10 bg-white/[0.04]">
                  <Settings2 className="size-4" />
                  Schema
                </Button>
              </SheetTrigger>
              <SheetContent className="w-[460px] border-white/10 bg-zinc-950/95 sm:max-w-[460px]">
                <SheetHeader>
                  <SheetTitle>Редактор структуры</SheetTitle>
                  <SheetDescription>
                    Важная часть продукта: workspace должен адаптироваться без кода.
                  </SheetDescription>
                </SheetHeader>
                <ScrollArea className="min-h-0 flex-1 px-4 pb-4">
                  <div className="space-y-3">
                    {fields.map((field) => (
                      <label key={field.key} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
                        <div>
                          <div className="font-medium">{field.label}</div>
                          <div className="font-mono text-[11px] text-muted-foreground">{field.type}</div>
                        </div>
                        <Switch
                          checked={field.enabled}
                          disabled={field.locked}
                          onCheckedChange={(checked) => toggleField(field.key, checked)}
                        />
                      </label>
                    ))}
                    <Separator className="bg-white/10" />
                    {["Заявки", "Клиенты", "Сотрудники", "События", "Статусы"].map((entity) => (
                      <div key={entity} className="flex justify-between rounded-xl border border-white/10 p-3">
                        <span>{entity}</span>
                        <Badge variant="outline" className="border-white/10 text-muted-foreground">
                          entity
                        </Badge>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>
            <Button className="rounded-xl bg-lime-300 text-black hover:bg-lime-200" onClick={() => setNewRequestOpen(true)}>
              <FilePlus2 className="size-4" />
              Новая заявка
            </Button>
          </div>
        </CardHeader>
        <CardContent className="min-w-0">
          <div className="mb-4 grid grid-cols-4 gap-3 max-xl:grid-cols-2 max-sm:grid-cols-1">
            <MiniMetric label="Всего" value={requests.length.toString()} icon={ClipboardList} />
            <MiniMetric label="Активные" value={openRequests.toString()} icon={Activity} />
            <MiniMetric label="SLA риск" value={overdueRisk.toString()} icon={CalendarClock} />
            <MiniMetric label="Pipeline" value={compactMoney(totalBudget)} icon={CircleDollarSign} />
          </div>

          <Tabs value={workspaceView} onValueChange={(value) => setWorkspaceView(value as WorkspaceView)} className="min-w-0">
            <div className="mb-3 flex items-center justify-between gap-3 max-lg:flex-col max-lg:items-stretch">
              <TabsList className="w-fit bg-black/30 max-sm:w-full">
                <TabsTrigger value="table" className="gap-2 px-3">
                  <Table2 className="size-4" />
                  Table
                </TabsTrigger>
                <TabsTrigger value="kanban" className="gap-2 px-3">
                  <KanbanSquare className="size-4" />
                  Kanban
                </TabsTrigger>
                <TabsTrigger value="analytics" className="gap-2 px-3">
                  <Gauge className="size-4" />
                  Analytics
                </TabsTrigger>
              </TabsList>
              <div className="flex min-w-0 gap-2">
                <div className="relative min-w-0 flex-1 lg:w-80">
                  <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Поиск по заявкам"
                    className="h-9 border-white/10 bg-white/[0.04] pl-9"
                  />
                </div>
                <Button variant="outline" size="icon" className="rounded-xl border-white/10 bg-white/[0.04]">
                  <Filter className="size-4" />
                </Button>
              </div>
            </div>

            <TabsContent value="table" className="min-w-0">
              <RequestsTable
                requests={filteredRequests}
                fields={activeFields}
                statuses={statuses}
                setSelectedRequestId={setSelectedRequestId}
                changeStatus={changeStatus}
                advanceStatus={advanceStatus}
              />
            </TabsContent>
            <TabsContent value="kanban">
              <KanbanView
                requests={requests}
                statuses={statuses}
                advanceStatus={advanceStatus}
                setSelectedRequestId={setSelectedRequestId}
              />
            </TabsContent>
            <TabsContent value="analytics">
              <AnalyticsView requests={requests} statuses={statuses} totalBudget={totalBudget} setScreen={setScreen} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <RequestDetails request={selectedRequest} statuses={statuses} changeStatus={changeStatus} />

      <Dialog open={newRequestOpen} onOpenChange={setNewRequestOpen}>
        <DialogContent className="border-white/10 bg-zinc-950 text-foreground sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Новая заявка</DialogTitle>
            <DialogDescription>Добавляется сразу в таблицу, kanban и аналитику.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <div className="grid gap-2">
              <Label>Клиент</Label>
              <Input value={form.client} onChange={(event) => setForm((current) => ({ ...current, client: event.target.value }))} />
            </div>
            <div className="grid gap-2">
              <Label>Заявка</Label>
              <Textarea value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
              <div className="grid gap-2">
                <Label>Бюджет</Label>
                <Input value={form.budget} onChange={(event) => setForm((current) => ({ ...current, budget: event.target.value }))} />
              </div>
              <div className="grid gap-2">
                <Label>Срок</Label>
                <Input type="date" value={form.due} onChange={(event) => setForm((current) => ({ ...current, due: event.target.value }))} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewRequestOpen(false)}>
              Отмена
            </Button>
            <Button className="bg-lime-300 text-black hover:bg-lime-200" onClick={addRequest}>
              Добавить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function MiniMetric({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/25 p-3">
      <div className="mb-4 flex justify-between">
        <Icon className="size-4 text-lime-200" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      </div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  )
}

function RequestsTable({
  requests,
  fields,
  statuses,
  setSelectedRequestId,
  changeStatus,
  advanceStatus,
}: {
  requests: RequestItem[]
  fields: FieldConfig[]
  statuses: string[]
  setSelectedRequestId: (id: number) => void
  changeStatus: (id: number, status: string) => void
  advanceStatus: (id: number) => void
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
      <ScrollArea className="w-full">
        <Table className="min-w-[960px]">
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              {fields.map((field) => (
                <TableHead key={field.key} className="text-xs uppercase tracking-wide text-muted-foreground">
                  {field.label}
                </TableHead>
              ))}
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((request) => (
              <TableRow key={request.id} className="border-white/10">
                {fields.map((field) => (
                  <TableCell key={field.key}>{cell(field.key, request, statuses, changeStatus)}</TableCell>
                ))}
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedRequestId(request.id)}>
                        <PanelRightOpen className="size-4" />
                        Открыть карточку
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => advanceStatus(request.id)}>
                        <ArrowRight className="size-4" />
                        Следующий статус
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  )
}

function cell(
  key: FieldKey,
  request: RequestItem,
  statuses: string[],
  changeStatus: (id: number, status: string) => void
) {
  if (key === "client") {
    return (
      <div className="flex items-center gap-2">
        <Avatar className="size-7">
          <AvatarFallback className="bg-lime-300/10 text-[11px] text-lime-100">
            {request.client.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <span className="font-medium">{request.client}</span>
      </div>
    )
  }
  if (key === "title") return <span className="line-clamp-2 max-w-[280px]">{request.title}</span>
  if (key === "status") {
    return (
      <Select value={request.status} onValueChange={(value) => changeStatus(request.id, value)}>
        <SelectTrigger className="w-40 border-white/10 bg-white/[0.04]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {statuses.map((status) => (
            <SelectItem key={status} value={status}>
              {status}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }
  if (key === "priority") {
    return (
      <Badge variant="outline" className={priorityTone[request.priority]}>
        {priorityLabel[request.priority]}
      </Badge>
    )
  }
  if (key === "budget") return <span className="font-mono text-sm">{money(request.budget)}</span>
  if (key === "due") return <span>{shortDate(request.due)}</span>
  if (key === "sla") return <Badge variant="outline" className="border-white/10">{request.sla} ч</Badge>
  return <span className="text-muted-foreground">{request[key]}</span>
}

function KanbanView({
  requests,
  statuses,
  advanceStatus,
  setSelectedRequestId,
}: {
  requests: RequestItem[]
  statuses: string[]
  advanceStatus: (id: number) => void
  setSelectedRequestId: (id: number) => void
}) {
  return (
    <div className="grid grid-cols-5 gap-3 overflow-x-auto pb-2 max-2xl:grid-cols-[repeat(5,260px)]">
      {statuses.map((status) => {
        const items = requests.filter((request) => request.status === status)
        return (
          <div
            key={status}
            data-testid="kanban-column"
            className="min-h-[520px] rounded-2xl border border-white/10 bg-black/25 p-3"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">{status}</h3>
              <Badge variant="outline" className="border-white/10">{items.length}</Badge>
            </div>
            <div className="space-y-2">
              {items.map((request) => (
                <div
                  key={request.id}
                  role="button"
                  tabIndex={0}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left transition hover:border-lime-300/30 hover:bg-lime-300/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300/40"
                  onClick={() => setSelectedRequestId(request.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      setSelectedRequestId(request.id)
                    }
                  }}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <Badge variant="outline" className={priorityTone[request.priority]}>
                      {priorityLabel[request.priority]}
                    </Badge>
                    <span className="font-mono text-[11px] text-muted-foreground">{shortDate(request.due)}</span>
                  </div>
                  <div className="font-medium leading-5">{request.title}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{request.client}</div>
                  <Button
                    variant="outline"
                    className="mt-3 h-7 w-full border-white/10 bg-black/20"
                    onClick={(event) => {
                      event.stopPropagation()
                      advanceStatus(request.id)
                    }}
                  >
                    Дальше
                    <ArrowRight className="size-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function AnalyticsView({
  requests,
  statuses,
  totalBudget,
  setScreen,
}: {
  requests: RequestItem[]
  statuses: string[]
  totalBudget: number
  setScreen: (screen: Screen) => void
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_320px] gap-4 max-lg:grid-cols-1">
      <Card className="border-white/10 bg-black/20">
        <CardHeader>
          <CardTitle>Pipeline distribution</CardTitle>
          <CardDescription>Показываем, зачем workspace нужны не только таблицы.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {statuses.map((status) => {
            const count = requests.filter((request) => request.status === status).length
            const width = requests.length ? Math.max(8, (count / requests.length) * 100) : 0
            return (
              <div key={status} className="grid grid-cols-[130px_minmax(0,1fr)_32px] items-center gap-3">
                <span className="text-sm text-muted-foreground">{status}</span>
                <div className="h-3 rounded-full bg-white/10">
                  <div className="h-3 rounded-full bg-lime-300" style={{ width: `${width}%` }} />
                </div>
                <span className="font-mono text-sm">{count}</span>
              </div>
            )
          })}
        </CardContent>
      </Card>
      <Card className="border-white/10 bg-lime-300 text-black">
        <CardHeader>
          <CardTitle>Экономика use case</CardTitle>
          <CardDescription className="text-black/65">Так можно объяснять ценность малого бизнеса.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <div className="text-5xl font-semibold">{compactMoney(totalBudget)}</div>
            <p className="mt-1 text-sm text-black/65">потенциальный объём заявок</p>
          </div>
          <Button className="w-full bg-black text-lime-100 hover:bg-black/85" onClick={() => setScreen("create")}>
            Улучшить схему
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function RequestDetails({
  request,
  statuses,
  changeStatus,
}: {
  request: RequestItem
  statuses: string[]
  changeStatus: (id: number, status: string) => void
}) {
  return (
    <Card className="border-white/10 bg-white/[0.04]">
      <CardHeader>
        <div className="mb-2 flex items-center justify-between">
          <Badge variant="outline" className="border-lime-300/30 text-lime-100">
            Карточка заявки
          </Badge>
          <Button variant="ghost" size="icon-sm">
            <PencilLine className="size-4" />
          </Button>
        </div>
        <CardTitle className="leading-tight">{request.title}</CardTitle>
        <CardDescription>{request.client} · {money(request.budget)}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label>Статус</Label>
          <Select value={request.status} onValueChange={(value) => changeStatus(request.id, value)}>
            <SelectTrigger className="w-full border-white/10 bg-white/[0.04]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <InfoTile label="Owner" value={request.owner} icon={UserRound} />
          <InfoTile label="SLA" value={`${request.sla} ч`} icon={CalendarClock} />
          <InfoTile label="Due" value={shortDate(request.due)} icon={History} />
          <InfoTile label="Source" value={request.source} icon={MessageSquareText} />
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
          <div className="mb-2 text-sm font-medium">Комментарий</div>
          <p className="text-sm leading-6 text-muted-foreground">{request.comment}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium">
            <ListChecks className="size-4 text-lime-200" />
            Next actions
          </div>
          {["Уточнить требования", "Назначить ответственного", "Обновить статус"].map((item, index) => (
            <label key={item} className="flex items-center gap-2 py-1.5 text-sm text-muted-foreground">
              <Checkbox defaultChecked={index === 1} />
              {item}
            </label>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function InfoTile({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: React.ElementType
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <Icon className="mb-3 size-4 text-lime-200" />
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 font-medium">{value}</div>
    </div>
  )
}

export default App
