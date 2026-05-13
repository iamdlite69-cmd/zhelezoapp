// Данные для прототипа ЖЕЛЕЗОАПП

export const stats = {
  devicesOnline: 12847,
  aiAgentsActive: 342,
  computeUsed: "847 TFLOPs",
  uptimePercent: 99.97,
  dataProcessed: "2.4 ПБ",
  alertsResolved: 156,
}

export const devices = [
  { id: "dev-001", name: "GPU Кластер Альфа", type: "compute", status: "online", location: "Москва", cpu: 78, memory: 65, uptime: "45д 12ч" },
  { id: "dev-002", name: "Граничный узел СПб", type: "edge", status: "online", location: "Санкт-Петербург", cpu: 45, memory: 52, uptime: "12д 8ч" },
  { id: "dev-003", name: "IoT Шлюз 7", type: "gateway", status: "warning", location: "Казань", cpu: 92, memory: 88, uptime: "3д 4ч" },
  { id: "dev-004", name: "Датчики Лаб-3", type: "sensor", status: "online", location: "Иннополис", cpu: 12, memory: 25, uptime: "89д 2ч" },
  { id: "dev-005", name: "AI Обучающий под", type: "compute", status: "online", location: "Москва", cpu: 95, memory: 82, uptime: "7д 18ч" },
  { id: "dev-006", name: "Эко-монитор", type: "sensor", status: "offline", location: "Новосибирск", cpu: 0, memory: 0, uptime: "0д 0ч" },
  { id: "dev-007", name: "Биотех секвенсор", type: "specialized", status: "online", location: "Татарстан", cpu: 67, memory: 71, uptime: "23д 5ч" },
  { id: "dev-008", name: "Граничный узел 12", type: "edge", status: "online", location: "Екатеринбург", cpu: 56, memory: 48, uptime: "15д 11ч" },
]

export const iotSensors = [
  { id: "sns-001", name: "Датчик температуры A1", value: 24.5, unit: "°C", status: "normal", lastUpdate: "2с назад" },
  { id: "sns-002", name: "Монитор влажности B3", value: 62, unit: "%", status: "normal", lastUpdate: "5с назад" },
  { id: "sns-003", name: "Детектор CO2 Лаб-1", value: 412, unit: "ppm", status: "normal", lastUpdate: "1с назад" },
  { id: "sns-004", name: "Манометр P7", value: 1013.25, unit: "гПа", status: "normal", lastUpdate: "3с назад" },
  { id: "sns-005", name: "Освещенность L2", value: 850, unit: "люкс", status: "warning", lastUpdate: "8с назад" },
  { id: "sns-006", name: "Влажность почвы S4", value: 34, unit: "%", status: "critical", lastUpdate: "12с назад" },
]

export const aiAgents = [
  { id: "ai-001", name: "Предиктивное обслуживание", model: "transformer-v3", status: "running", tasks: 234, accuracy: 94.2 },
  { id: "ai-002", name: "Обнаружение аномалий", model: "autoencoder-xl", status: "running", tasks: 1205, accuracy: 97.8 },
  { id: "ai-003", name: "Оптимизация ресурсов", model: "rl-agent-2", status: "idle", tasks: 89, accuracy: 91.5 },
  { id: "ai-004", name: "Классификатор данных", model: "cnn-resnet", status: "running", tasks: 567, accuracy: 96.1 },
  { id: "ai-005", name: "Обработка речи", model: "whisper-ft", status: "paused", tasks: 45, accuracy: 88.9 },
]

export const infrastructureUsage = [
  { name: "Янв", compute: 4000, storage: 2400, network: 1200 },
  { name: "Фев", compute: 3000, storage: 1398, network: 980 },
  { name: "Мар", compute: 2000, storage: 9800, network: 1500 },
  { name: "Апр", compute: 2780, storage: 3908, network: 1700 },
  { name: "Май", compute: 1890, storage: 4800, network: 1100 },
  { name: "Июн", compute: 2390, storage: 3800, network: 1400 },
  { name: "Июл", compute: 3490, storage: 4300, network: 1800 },
]

export const alerts = [
  { id: 1, type: "warning", title: "Высокая нагрузка CPU", device: "IoT Шлюз 7", time: "5 мин назад", resolved: false },
  { id: 2, type: "critical", title: "Устройство офлайн", device: "Эко-монитор", time: "12 мин назад", resolved: false },
  { id: 3, type: "info", title: "Доступно обновление прошивки", device: "Граничный узел СПб", time: "1 час назад", resolved: false },
  { id: 4, type: "success", title: "Резервное копирование завершено", device: "GPU Кластер Альфа", time: "2 часа назад", resolved: true },
  { id: 5, type: "warning", title: "Мало места на диске", device: "AI Обучающий под", time: "3 часа назад", resolved: true },
]

export const marketplaceItems = [
  {
    id: "mkt-001",
    name: { ru: "Lenovo ThinkStation P620", en: "Lenovo ThinkStation P620" },
    provider: { ru: "Поставщик: Lenovo", en: "Provider: Lenovo" },
    type: "Desktop",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    price: 120000,
    unit: "plan",
    available: true,
    specs: { ru: "32 ядра AMD, 128GB RAM, профессиональная графика NVIDIA RTX A5000", en: "32-core AMD, 128GB RAM, NVIDIA RTX A5000" },
  },
  {
    id: "mkt-002",
    name: { ru: "Dell Precision 5680", en: "Dell Precision 5680" },
    provider: { ru: "Поставщик: Dell", en: "Provider: Dell" },
    type: "Laptop",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    price: 89000,
    unit: "plan",
    available: true,
    specs: { ru: "Intel Core i9, 64GB RAM, 16\" экран, оптимизирован для CAD и научных задач", en: "Intel Core i9, 64GB RAM, 16\" display, optimized for CAD and scientific tasks" },
  },
  {
    id: "mkt-003",
    name: { ru: "Полевой планшет Panasonic Toughbook", en: "Panasonic Toughbook Field Tablet" },
    provider: { ru: "Поставщик: Panasonic", en: "Provider: Panasonic" },
    type: "Tablet",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&w=900&q=80",
    price: 45000,
    unit: "plan",
    available: true,
    specs: { ru: "Защищённый 10\" экран, LTE, GPS, до 12 часов автономной работы", en: "Rugged 10\" display, LTE, GPS, up to 12h battery" },
  },
  {
    id: "mkt-004",
    name: { ru: "Дрон DJI Matrice 300 RTK", en: "DJI Matrice 300 RTK" },
    provider: { ru: "Поставщик: DJI", en: "Provider: DJI" },
    type: "Drone",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    price: 220000,
    unit: "plan",
    available: true,
    specs: { ru: "Платформа для агро-/экологического наблюдения, до 55 мин, RTK, 6 литров", en: "Agriculture/environmental drone, 55 min flight, RTK, 6L payload" },
  },
  {
    id: "mkt-005",
    name: { ru: "Биосканер NanoLab X3", en: "NanoLab X3 Bioscanner" },
    provider: { ru: "Поставщик: NanoLab", en: "Provider: NanoLab" },
    type: "BioKit",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
    price: 98000,
    unit: "plan",
    available: true,
    specs: { ru: "Портативный анализатор почвы и воды, 4 сенсора, поддержка лабораторных данных", en: "Portable soil and water analyzer, 4 sensors, lab data support" },
  },
  {
    id: "mkt-006",
    name: { ru: "Рабочая станция ASUS ProArt", en: "ASUS ProArt Workstation" },
    provider: { ru: "Поставщик: ASUS", en: "Provider: ASUS" },
    type: "Desktop",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
    price: 105000,
    unit: "plan",
    available: true,
    specs: { ru: "64GB RAM, 2TB SSD, монитор 27\", цветопередача Delta E<2", en: "64GB RAM, 2TB SSD, 27\" display, Delta E<2 color accuracy" },
  },
]

export const inventoryItems = [
  {
    id: "inv-001",
    name: "GPU Кластер Альфа",
    employee: "Андрей Смирнов",
    role: "ML инженер",
    state: "active",
    status: "online",
    location: "Москва",
    warranty: "до 12.2025",
    maintenance: "Следующее ТО через 14 дней",
    service: "Гарантия + страхование",
  },
  {
    id: "inv-002",
    name: "Граничный узел СПб",
    employee: "Светлана Иванова",
    role: "Оператор сети",
    state: "active",
    status: "online",
    location: "Санкт-Петербург",
    warranty: "до 08.2025",
    maintenance: "Проверка сети через 7 дней",
    service: "Техническое обслуживание",
  },
  {
    id: "inv-003",
    name: "IoT Шлюз 7",
    employee: "Иван Петров",
    role: "Инженер IoT",
    state: "warning",
    status: "warning",
    location: "Казань",
    warranty: "до 05.2025",
    maintenance: "Требуется выездное обслуживание",
    service: "Мониторинг + Wazuh",
  },
  {
    id: "inv-004",
    name: "Эко-монитор",
    employee: "Мария Соколова",
    role: "Аналитик данных",
    state: "offline",
    status: "offline",
    location: "Новосибирск",
    warranty: "до 03.2025",
    maintenance: "Ожидает утилизации",
    service: "Страхование",
  },
]

export const projects = [
  { id: "prj-001", name: "Биотех Анализ", status: "active", members: 8, devices: 24, budget: 1500000, spent: 875000 },
  { id: "prj-002", name: "Умная ферма IoT", status: "active", members: 12, devices: 156, budget: 4500000, spent: 3210000 },
  { id: "prj-003", name: "Мониторинг климата", status: "paused", members: 5, devices: 89, budget: 1200000, spent: 1120000 },
  { id: "prj-004", name: "AI Исследовательская лаб", status: "active", members: 6, devices: 18, budget: 2800000, spent: 1450000 },
]

export const billingHistory = [
  { id: "inv-001", date: "2024-01-01", amount: 425000, status: "paid", description: "Использование за январь" },
  { id: "inv-002", date: "2024-02-01", amount: 512000, status: "paid", description: "Использование за февраль" },
  { id: "inv-003", date: "2024-03-01", amount: 489000, status: "paid", description: "Использование за март" },
  { id: "inv-004", date: "2024-04-01", amount: 534000, status: "pending", description: "Использование за апрель" },
]

export const teamMembers = [
  { id: "usr-001", name: "Анна Петрова", email: "anna@company.ru", role: "Администратор", avatar: "АП", status: "active" },
  { id: "usr-002", name: "Максим Иванов", email: "maxim@company.ru", role: "Разработчик", avatar: "МИ", status: "active" },
  { id: "usr-003", name: "Елена Козлова", email: "elena@company.ru", role: "Аналитик", avatar: "ЕК", status: "active" },
  { id: "usr-004", name: "Дмитрий Смирнов", email: "dmitry@company.ru", role: "Разработчик", avatar: "ДС", status: "away" },
  { id: "usr-005", name: "Мария Волкова", email: "maria@company.ru", role: "Наблюдатель", avatar: "МВ", status: "offline" },
]

export const activityLog = [
  { id: 1, action: "Устройство подключено", target: "Граничный узел СПб", user: "Система", time: "2 мин назад" },
  { id: 2, action: "AI Агент запущен", target: "Предиктивное обслуживание", user: "Анна Петрова", time: "15 мин назад" },
  { id: 3, action: "Проект обновлен", target: "Биотех Анализ", user: "Максим Иванов", time: "1 час назад" },
  { id: 4, action: "Оповещение закрыто", target: "Высокая нагрузка CPU", user: "Елена Козлова", time: "2 часа назад" },
  { id: 5, action: "Ресурсы выделены", target: "GPU Кластер Альфа", user: "Система", time: "3 часа назад" },
]

export const pricingPlans = [
  {
    name: { ru: "Базовый", en: "Basic" },
    price: 9900,
    description: {
      ru: "Набор для первой рабочей группы: 3 десктопа, гарантия и страхование.",
      en: "Entry bundle for a small team: 3 desktops, warranty, and insurance.",
    },
    features: [
      { ru: "3 рабочих десктопа", en: "3 desktops" },
      { ru: "Гарантия на оборудование", en: "Hardware warranty" },
      { ru: "Страхование на инциденты", en: "Incident insurance" },
      { ru: "Мониторинг состояния", en: "Hardware health monitoring" },
      { ru: "Базовая поддержка", en: "Basic support" },
    ],
    highlighted: false,
  },
  {
    name: { ru: "Сервисный", en: "Maintenance" },
    price: 32900,
    description: {
      ru: "План для компаний с логистикой и регулярным техническим обслуживанием.",
      en: "Designed for companies needing logistics and regular field service.",
    },
    features: [
      { ru: "До 50 устройств", en: "Up to 50 devices" },
      { ru: "Выездное ТО и логистика", en: "Field service and logistics" },
      { ru: "Ремонт на месте", en: "On-site repair" },
      { ru: "Wazuh и безопасность", en: "Wazuh security monitoring" },
      { ru: "Приоритетная поддержка", en: "Priority support" },
    ],
    highlighted: true,
  },
  {
    name: { ru: "AI & Мониторинг", en: "AI & Monitoring" },
    price: 74900,
    description: {
      ru: "Комплексный тариф с мониторингом, AI агентами и предиктивным обслуживанием.",
      en: "Comprehensive tier with monitoring, AI agents, and predictive maintenance.",
    },
    features: [
      { ru: "До 200 устройств", en: "Up to 200 devices" },
      { ru: "Мониторинг инфраструктуры", en: "Infrastructure monitoring" },
      { ru: "AI агенты для предиктивного анализа", en: "AI agents for predictive analysis" },
      { ru: "Wazuh и киберзащита", en: "Wazuh security and SOC" },
      { ru: "Персональный менеджер", en: "Dedicated account manager" },
    ],
    highlighted: false,
  },
  {
    name: { ru: "Гибкий", en: "Flexible" },
    price: null,
    description: {
      ru: "Индивидуальное предложение для нестандартных проектов и крупных парков.",
      en: "Custom offering for bespoke projects and large fleets.",
    },
    features: [
      { ru: "Индивидуальное ценообразование", en: "Custom pricing" },
      { ru: "Сложные интеграции", en: "Complex integrations" },
      { ru: "SLA и сопровождение", en: "SLA and dedicated ops" },
      { ru: "Дополнительные AI решения", en: "Additional AI solutions" },
      { ru: "Выездные сервисы по запросу", en: "Field service on request" },
    ],
    highlighted: false,
  },
]

export const testimonials = [
  {
    quote: "Железоапп трансформировал управление инфраструктурой нашей биотех лаборатории. AI-мониторинг сэкономил нам сотни часов.",
    author: "Д-р Александра Берг",
    role: "Технический директор, БиоГенезис",
    avatar: "АБ",
  },
  {
    quote: "Маркетплейс оборудования - это прорыв. Мы масштабировали вычислительные мощности в 10 раз без капитальных вложений.",
    author: "Артем Усов",
    role: "Руководитель разработки, DataFlow AI",
    avatar: "АУ",
  },
  {
    quote: "Мониторинг IoT в реальном времени с предиктивной аналитикой помог нам достичь 99.9% аптайма на всех объектах.",
    author: "Мария Сантос",
    role: "Директор по операциям, GreenTech",
    avatar: "МС",
  },
]

export const features = [
  {
    title: {
      ru: "Управление парком устройств",
      en: "Fleet management",
    },
    description: {
      ru: "Мониторинг и контроль тысяч устройств с единой панелью управления.",
      en: "Monitor and control thousands of devices from a single dashboard.",
    },
    icon: "Monitor",
  },
  {
    title: {
      ru: "Оркестрация AI агентов",
      en: "AI agent orchestration",
    },
    description: {
      ru: "Развертывайте AI-модули на граничных устройствах и управляйте ими централизованно.",
      en: "Deploy AI modules to edge devices and manage them centrally.",
    },
    icon: "Brain",
  },
  {
    title: {
      ru: "Сеть IoT датчиков",
      en: "IoT sensor mesh",
    },
    description: {
      ru: "Подключение любых датчиков через универсальные адаптеры и единый канал данных.",
      en: "Connect any sensors through universal adapters and a unified data pipeline.",
    },
    icon: "Radio",
  },
  {
    title: {
      ru: "Маркетплейс оборудования",
      en: "Equipment marketplace",
    },
    description: {
      ru: "Аренда физических узлов в режиме pay-as-you-go с логистикой и сервисом.",
      en: "Lease physical nodes pay-as-you-go with logistics and service included.",
    },
    icon: "ShoppingCart",
  },
  {
    title: {
      ru: "Предиктивная аналитика",
      en: "Predictive analytics",
    },
    description: {
      ru: "Выявляйте сбои заранее и планируйте обслуживание до простоя.",
      en: "Detect failures before they happen and plan maintenance ahead of downtime.",
    },
    icon: "TrendingUp",
  },
  {
    title: {
      ru: "Корпоративная безопасность",
      en: "Enterprise security",
    },
    description: {
      ru: "Шифрование уровня банков, SSO и соответствие российским стандартам.",
      en: "Bank-grade encryption, SSO and compliance with local standards.",
    },
    icon: "Shield",
  },
]

export const howItWorks = [
  {
    step: 1,
    title: {
      ru: "Установите оборудование",
      en: "Connect devices",
    },
    description: {
      ru: "Зарегистрируйте физические устройства и граничные узлы в платформе одним кликом.",
      en: "Register physical devices and edge nodes into the platform in minutes.",
    },
  },
  {
    step: 2,
    title: {
      ru: "Настройте AI агенты",
      en: "Configure AI agents",
    },
    description: {
      ru: "Выберите готовые модели или разверните собственные на исполнительных узлах.",
      en: "Choose prebuilt models or deploy your own to active nodes.",
    },
  },
  {
    step: 3,
    title: {
      ru: "Мониторинг и масштабирование",
      en: "Monitor and scale",
    },
    description: {
      ru: "Контролируйте состояние парка, планируйте выездное обслуживание и увеличивайте мощность.",
      en: "Track fleet health, schedule field service, and scale capacity.",
    },
  },
  {
    step: 4,
    title: {
      ru: "Анализ и оптимизация",
      en: "Analyze and optimize",
    },
    description: {
      ru: "Получайте отчёты по работе техники, оптимизируйте расходы и сокращайте простои.",
      en: "Get performance reports, optimize costs, and reduce downtime.",
    },
  },
]
