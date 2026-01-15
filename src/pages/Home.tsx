import { useState } from 'react'
import { callAIAgent } from '@/utils/aiAgent'
import type { NormalizedAgentResponse } from '@/utils/aiAgent'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import {
  TrendingUp,
  User,
  Newspaper,
  AlertCircle,
  Loader2,
  Send,
  RotateCw,
  Save,
  Calendar,
  Mail,
  Building2,
  Search,
  Bell,
  Menu,
  Home as HomeIcon,
  Users,
  Settings,
  Activity,
  ChevronRight,
  ExternalLink,
  Filter
} from 'lucide-react'

// Agent IDs
const OUTREACH_COORDINATOR_AGENT_ID = '6969559a9ea90559bbf3d8ea'
const EMAIL_DELIVERY_AGENT_ID = '696955799ea90559bbf3d8e9'

// TypeScript interfaces based on REAL test response data

// Account Intelligence Agent response
interface KeyDevelopment {
  category: string
  title: string
  description: string
  date: string
  source_url: string
  impact_level: string
}

interface AccountIntelligenceResult {
  company_name: string
  intelligence_summary: string
  key_developments: KeyDevelopment[]
  market_sentiment: string
  competitive_landscape: string
  strategic_opportunities: string[]
}

// Interaction Analyzer Agent response
interface InteractionSummary {
  total_interactions: number
  last_interaction_date: string
  days_since_last_contact: number
  avg_response_time_hours: number
}

interface PatternAnalysis {
  trend: string
  risk_level: string
  engagement_quality: string
}

interface Recommendation {
  priority: string
  action: string
  reasoning: string
}

interface KeyContact {
  name: string
  role: string
  engagement_score: number
  last_interaction: string
}

interface InteractionAnalyzerResult {
  account_health_score: number
  engagement_level: string
  interaction_summary: InteractionSummary
  pattern_analysis: PatternAnalysis
  recommendations: Recommendation[]
  key_contacts: KeyContact[]
}

// Content Strategist Agent response
interface EmailTemplate {
  template_type: string
  subject_line: string
  body: string
  personalization_notes: string
}

interface TalkingPoint {
  topic: string
  key_message: string
  supporting_data: string
  potential_objections: string[]
}

interface AgendaItem {
  item: string
  duration_minutes: number
  notes: string
}

interface MeetingAgenda {
  meeting_title: string
  duration_minutes: number
  objectives: string[]
  agenda_items: AgendaItem[]
  pre_meeting_prep: string[]
  follow_up_items: string[]
}

interface ContentStrategyResult {
  account_name: string
  email_templates: EmailTemplate[]
  talking_points: TalkingPoint[]
  meeting_agenda: MeetingAgenda
  content_strategy_notes: string
  recommended_approach: string
}

// Outreach Coordinator Manager Agent response
interface AccountBrief {
  executive_summary: string
  intelligence_highlights: string[]
  health_assessment: string
  key_opportunities: string[]
  risk_factors: string[]
}

interface SubAgentResults {
  intelligence: AccountIntelligenceResult
  interaction_analysis: InteractionAnalyzerResult | { status: string; message: string }
  content_strategy: ContentStrategyResult
}

interface RecommendedAction {
  priority: string
  action: string
  rationale: string
  owner: string
}

interface OutreachCoordinatorResult {
  account_name: string
  account_brief: AccountBrief
  sub_agent_results: SubAgentResults
  recommended_actions: RecommendedAction[]
  workflow_status: string
  processing_notes: string
}

// Email Delivery Agent response
interface EmailDeliveryResult {
  email_sent: boolean
  recipient_email: string
  subject: string
  sent_at: string
  message_id: string
  delivery_status: string
  error_message?: string
  tracking_enabled: boolean
}

// Demo account data
interface Contact {
  name: string
  role: string
  email: string
}

interface Account {
  id: string
  name: string
  logo: string
  industry: string
  healthScore: number
  healthCategory: 'healthy' | 'at_risk' | 'critical'
  lastContact: string
  signals: string[]
  contacts: Contact[]
}

const demoAccounts: Account[] = [
  {
    id: "1",
    name: "Acme Corp",
    logo: "AC",
    industry: "Technology",
    healthScore: 65,
    healthCategory: "at_risk",
    lastContact: "3 weeks ago",
    signals: ["earnings", "executive"],
    contacts: [{ name: "John Smith", role: "VP Sales", email: "john@acmecorp.com" }]
  },
  {
    id: "2",
    name: "TechStart Inc",
    logo: "TS",
    industry: "SaaS",
    healthScore: 85,
    healthCategory: "healthy",
    lastContact: "2 days ago",
    signals: ["news"],
    contacts: [{ name: "Sarah Lee", role: "CEO", email: "sarah@techstart.com" }]
  },
  {
    id: "3",
    name: "Global Industries",
    logo: "GI",
    industry: "Manufacturing",
    healthScore: 45,
    healthCategory: "critical",
    lastContact: "6 weeks ago",
    signals: ["earnings", "news", "executive"],
    contacts: [{ name: "Mike Chen", role: "CTO", email: "mike@global.com" }]
  }
]

// Activity feed data
interface ActivityItem {
  id: string
  type: 'email' | 'meeting' | 'call' | 'note'
  account: string
  description: string
  time: string
}

const recentActivity: ActivityItem[] = [
  { id: "1", type: "email", account: "TechStart Inc", description: "Sent follow-up email", time: "2 hours ago" },
  { id: "2", type: "meeting", account: "Acme Corp", description: "Discovery call scheduled", time: "5 hours ago" },
  { id: "3", type: "call", account: "Global Industries", description: "Left voicemail for CTO", time: "1 day ago" }
]

// Sub-components
function Sidebar({ currentView, onViewChange }: { currentView: string; onViewChange: (view: string) => void }) {
  return (
    <div className="w-64 bg-[#1a365d] text-white flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold">OutreachIQ</h1>
        <p className="text-sm text-blue-200 mt-1">Intelligent Outreach</p>
      </div>
      <nav className="flex-1 px-4">
        <button
          onClick={() => onViewChange('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            currentView === 'dashboard' ? 'bg-[#3182ce] text-white' : 'text-blue-100 hover:bg-[#2c5282]'
          }`}
        >
          <HomeIcon className="h-5 w-5" />
          <span>Dashboard</span>
        </button>
        <button
          onClick={() => onViewChange('accounts')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            currentView === 'accounts' ? 'bg-[#3182ce] text-white' : 'text-blue-100 hover:bg-[#2c5282]'
          }`}
        >
          <Building2 className="h-5 w-5" />
          <span>Accounts</span>
        </button>
        <button
          onClick={() => onViewChange('activity')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
            currentView === 'activity' ? 'bg-[#3182ce] text-white' : 'text-blue-100 hover:bg-[#2c5282]'
          }`}
        >
          <Activity className="h-5 w-5" />
          <span>Activity</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-blue-100 hover:bg-[#2c5282]">
          <Users className="h-5 w-5" />
          <span>Contacts</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-blue-100 hover:bg-[#2c5282]">
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </button>
      </nav>
    </div>
  )
}

function TopHeader({ onSearch }: { onSearch: (query: string) => void }) {
  return (
    <div className="h-16 bg-white border-b border-gray-200 fixed top-0 left-64 right-0 z-10 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1 max-w-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search accounts, contacts, or activities..."
            className="pl-10"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-gray-100 rounded-lg">
          <Bell className="h-5 w-5 text-gray-600" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="h-8 w-8 bg-[#3182ce] rounded-full flex items-center justify-center text-white text-sm font-semibold">
          U
        </div>
      </div>
    </div>
  )
}

function HealthScoreBadge({ score, category }: { score: number; category: string }) {
  const colorClass = category === 'healthy' ? 'bg-green-100 text-green-800 border-green-300' :
    category === 'at_risk' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
    'bg-red-100 text-red-800 border-red-300'

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${colorClass}`}>
      <div className={`h-2 w-2 rounded-full ${
        category === 'healthy' ? 'bg-green-500' : category === 'at_risk' ? 'bg-yellow-500' : 'bg-red-500'
      }`}></div>
      <span className="font-semibold text-sm">{score}</span>
    </div>
  )
}

function SignalIcon({ type }: { type: string }) {
  switch (type) {
    case 'earnings':
      return <TrendingUp className="h-4 w-4" />
    case 'executive':
      return <User className="h-4 w-4" />
    case 'news':
      return <Newspaper className="h-4 w-4" />
    default:
      return <AlertCircle className="h-4 w-4" />
  }
}

function AccountCard({ account, onClick }: { account: Account; onClick: () => void }) {
  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={onClick}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-[#3182ce] rounded-lg flex items-center justify-center text-white font-bold text-lg">
              {account.logo}
            </div>
            <div>
              <CardTitle className="text-lg">{account.name}</CardTitle>
              <CardDescription>{account.industry}</CardDescription>
            </div>
          </div>
          <HealthScoreBadge score={account.healthScore} category={account.healthCategory} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Last Contact:</span>
            <span className="font-medium">{account.lastContact}</span>
          </div>
          {account.signals.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Signals:</span>
              <div className="flex gap-2">
                {account.signals.map((signal, idx) => (
                  <Badge key={idx} variant="outline" className="flex items-center gap-1">
                    <SignalIcon type={signal} />
                    <span className="capitalize">{signal}</span>
                  </Badge>
                ))}
              </div>
            </div>
          )}
          <div className="text-sm text-gray-600">
            <span className="font-medium">{account.contacts.length}</span> contact{account.contacts.length !== 1 ? 's' : ''}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function FilterBar({ onFilterChange }: { onFilterChange: (filters: any) => void }) {
  const [healthFilter, setHealthFilter] = useState<string>('all')
  const [signalFilters, setSignalFilters] = useState<Set<string>>(new Set())

  const handleHealthChange = (value: string) => {
    setHealthFilter(value)
    onFilterChange({ health: value, signals: Array.from(signalFilters) })
  }

  const handleSignalToggle = (signal: string, checked: boolean) => {
    const newSignals = new Set(signalFilters)
    if (checked) {
      newSignals.add(signal)
    } else {
      newSignals.delete(signal)
    }
    setSignalFilters(newSignals)
    onFilterChange({ health: healthFilter, signals: Array.from(newSignals) })
  }

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-600" />
            <span className="font-medium">Filters:</span>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-sm text-gray-600">Health Score:</Label>
            <Select value={healthFilter} onValueChange={handleHealthChange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="healthy">Healthy</SelectItem>
                <SelectItem value="at_risk">At Risk</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center gap-4">
            <Label className="text-sm text-gray-600">Signals:</Label>
            <div className="flex items-center gap-2">
              <Checkbox
                id="earnings"
                onCheckedChange={(checked) => handleSignalToggle('earnings', checked as boolean)}
              />
              <label htmlFor="earnings" className="text-sm flex items-center gap-1 cursor-pointer">
                <TrendingUp className="h-3 w-3" />
                Earnings
              </label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="executive"
                onCheckedChange={(checked) => handleSignalToggle('executive', checked as boolean)}
              />
              <label htmlFor="executive" className="text-sm flex items-center gap-1 cursor-pointer">
                <User className="h-3 w-3" />
                Executive
              </label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="news"
                onCheckedChange={(checked) => handleSignalToggle('news', checked as boolean)}
              />
              <label htmlFor="news" className="text-sm flex items-center gap-1 cursor-pointer">
                <Newspaper className="h-3 w-3" />
                News
              </label>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ActivityFeed() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b last:border-0">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                  activity.type === 'email' ? 'bg-blue-100' :
                  activity.type === 'meeting' ? 'bg-green-100' :
                  activity.type === 'call' ? 'bg-purple-100' : 'bg-gray-100'
                }`}>
                  {activity.type === 'email' && <Mail className="h-4 w-4 text-blue-600" />}
                  {activity.type === 'meeting' && <Calendar className="h-4 w-4 text-green-600" />}
                  {activity.type === 'call' && <Activity className="h-4 w-4 text-purple-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.account}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

function DashboardView({ onAccountClick }: { onAccountClick: (account: Account) => void }) {
  const [filteredAccounts, setFilteredAccounts] = useState(demoAccounts)

  const handleFilterChange = (filters: any) => {
    let filtered = demoAccounts
    if (filters.health !== 'all') {
      filtered = filtered.filter(acc => acc.healthCategory === filters.health)
    }
    if (filters.signals.length > 0) {
      filtered = filtered.filter(acc =>
        filters.signals.some((sig: string) => acc.signals.includes(sig))
      )
    }
    setFilteredAccounts(filtered)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Account Dashboard</h2>
          <p className="text-gray-600 mt-1">Monitor account health and engagement signals</p>
        </div>
        <Button className="bg-[#3182ce] hover:bg-[#2c5282]">
          <Building2 className="h-4 w-4 mr-2" />
          Add Account
        </Button>
      </div>

      <FilterBar onFilterChange={handleFilterChange} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAccounts.map((account) => (
              <AccountCard key={account.id} account={account} onClick={() => onAccountClick(account)} />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}

function AccountDetailView({ account, onBack }: { account: Account; onBack: () => void }) {
  const [loading, setLoading] = useState(false)
  const [briefResponse, setBriefResponse] = useState<NormalizedAgentResponse | null>(null)
  const [showEmailPanel, setShowEmailPanel] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null)

  const generateInsights = async () => {
    setLoading(true)
    try {
      const result = await callAIAgent(
        `Generate complete account brief for ${account.name}`,
        OUTREACH_COORDINATOR_AGENT_ID
      )
      if (result.success) {
        setBriefResponse(result.response)
      }
    } catch (error) {
      console.error('Error generating insights:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTemplateSelect = (template: EmailTemplate) => {
    setSelectedTemplate(template)
    setShowEmailPanel(true)
  }

  const briefResult = briefResponse?.result as OutreachCoordinatorResult | undefined

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onBack}>
          <ChevronRight className="h-4 w-4 rotate-180 mr-2" />
          Back to Dashboard
        </Button>
      </div>

      <Card className="border-l-4 border-l-[#3182ce]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 bg-[#3182ce] rounded-lg flex items-center justify-center text-white font-bold text-2xl">
                {account.logo}
              </div>
              <div>
                <CardTitle className="text-2xl">{account.name}</CardTitle>
                <div className="flex items-center gap-3 mt-2">
                  <Badge variant="outline">{account.industry}</Badge>
                  <HealthScoreBadge score={account.healthScore} category={account.healthCategory} />
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Last Contact</p>
              <p className="font-medium">{account.lastContact}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600">Primary Contact</p>
              <p className="font-medium">{account.contacts[0]?.name}</p>
              <p className="text-sm text-gray-500">{account.contacts[0]?.role}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium text-sm">{account.contacts[0]?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Signals</p>
              <div className="flex gap-2 mt-1">
                {account.signals.map((signal, idx) => (
                  <Badge key={idx} variant="outline" className="flex items-center gap-1">
                    <SignalIcon type={signal} />
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {account.signals.length > 0 && (
        <Card className="border-l-4 border-l-yellow-500 bg-yellow-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              <CardTitle className="text-lg text-yellow-900">Active Signals Detected</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-yellow-800">
              This account has {account.signals.length} active signal{account.signals.length !== 1 ? 's' : ''} requiring attention.
              Generate insights to see personalized recommendations.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center gap-3">
        <Button
          onClick={generateInsights}
          disabled={loading}
          className="bg-[#3182ce] hover:bg-[#2c5282]"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating Insights...
            </>
          ) : (
            <>
              <Activity className="h-4 w-4 mr-2" />
              Generate Insights
            </>
          )}
        </Button>
        <Button variant="outline">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule Meeting
        </Button>
        <Button variant="outline">
          <Activity className="h-4 w-4 mr-2" />
          Log Interaction
        </Button>
      </div>

      {briefResponse && briefResult && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Brief</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-gray-700 mb-2">Executive Summary</h4>
                  <p className="text-sm text-gray-600">{briefResult.account_brief.executive_summary}</p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold text-sm text-gray-700 mb-2">Intelligence Highlights</h4>
                  <ul className="space-y-2">
                    {briefResult.account_brief.intelligence_highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <ChevronRight className="h-4 w-4 text-[#3182ce] mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold text-sm text-gray-700 mb-2">Key Opportunities</h4>
                  <ul className="space-y-2">
                    {briefResult.account_brief.key_opportunities.map((opp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <TrendingUp className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {briefResult.account_brief.risk_factors && briefResult.account_brief.risk_factors.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-2">Risk Factors</h4>
                      <ul className="space-y-2">
                        {briefResult.account_brief.risk_factors.map((risk, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {briefResult.sub_agent_results.intelligence && (
              <Card>
                <CardHeader>
                  <CardTitle>Key Developments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {briefResult.sub_agent_results.intelligence.key_developments?.map((dev, idx) => (
                      <div key={idx} className="border-l-4 border-l-[#3182ce] pl-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="capitalize">{dev.category}</Badge>
                              <Badge
                                className={
                                  dev.impact_level === 'high'
                                    ? 'bg-red-100 text-red-800'
                                    : dev.impact_level === 'medium'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-blue-100 text-blue-800'
                                }
                              >
                                {dev.impact_level} impact
                              </Badge>
                            </div>
                            <h5 className="font-semibold text-gray-900">{dev.title}</h5>
                            <p className="text-sm text-gray-600 mt-1">{dev.description}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <p className="text-xs text-gray-500">
                                {new Date(dev.date).toLocaleDateString()}
                              </p>
                              {dev.source_url && (
                                <a
                                  href={dev.source_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs text-[#3182ce] hover:underline flex items-center gap-1"
                                >
                                  View source
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {briefResult.recommended_actions && briefResult.recommended_actions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recommended Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {briefResult.recommended_actions.map((action, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border-l-4 ${
                          action.priority === 'high'
                            ? 'border-l-red-500 bg-red-50'
                            : action.priority === 'medium'
                            ? 'border-l-yellow-500 bg-yellow-50'
                            : 'border-l-blue-500 bg-blue-50'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge
                                variant="outline"
                                className={
                                  action.priority === 'high'
                                    ? 'border-red-500 text-red-700'
                                    : action.priority === 'medium'
                                    ? 'border-yellow-500 text-yellow-700'
                                    : 'border-blue-500 text-blue-700'
                                }
                              >
                                {action.priority} priority
                              </Badge>
                              <span className="text-xs text-gray-500">{action.owner}</span>
                            </div>
                            <p className="font-medium text-gray-900">{action.action}</p>
                            <p className="text-sm text-gray-600 mt-1">{action.rationale}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Outreach Content</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="templates">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="templates">Templates</TabsTrigger>
                    <TabsTrigger value="talking">Talking Points</TabsTrigger>
                  </TabsList>
                  <TabsContent value="templates" className="space-y-3 mt-4">
                    {briefResult.sub_agent_results.content_strategy?.email_templates?.map((template, idx) => (
                      <Card
                        key={idx}
                        className="cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => handleTemplateSelect(template)}
                      >
                        <CardHeader className="p-4">
                          <Badge variant="outline" className="w-fit capitalize mb-2">
                            {template.template_type}
                          </Badge>
                          <CardTitle className="text-sm">{template.subject_line}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                          <p className="text-xs text-gray-500 line-clamp-2">{template.body}</p>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full mt-3"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleTemplateSelect(template)
                            }}
                          >
                            Use Template
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>
                  <TabsContent value="talking" className="space-y-3 mt-4">
                    {briefResult.sub_agent_results.content_strategy?.talking_points?.map((point, idx) => (
                      <Card key={idx}>
                        <CardHeader className="p-4">
                          <CardTitle className="text-sm">{point.topic}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 space-y-2">
                          <div>
                            <p className="text-xs font-semibold text-gray-700">Key Message:</p>
                            <p className="text-xs text-gray-600">{point.key_message}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-700">Support:</p>
                            <p className="text-xs text-gray-600">{point.supporting_data}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {showEmailPanel && selectedTemplate && (
        <EmailCompositionPanel
          template={selectedTemplate}
          account={account}
          onClose={() => {
            setShowEmailPanel(false)
            setSelectedTemplate(null)
          }}
        />
      )}
    </div>
  )
}

function EmailCompositionPanel({
  template,
  account,
  onClose
}: {
  template: EmailTemplate
  account: Account
  onClose: () => void
}) {
  const [recipient, setRecipient] = useState(account.contacts[0]?.email || '')
  const [subject, setSubject] = useState(template.subject_line)
  const [body, setBody] = useState(template.body)
  const [sending, setSending] = useState(false)
  const [sendResult, setSendResult] = useState<NormalizedAgentResponse | null>(null)

  const handleSend = async () => {
    setSending(true)
    try {
      const result = await callAIAgent(
        `Send email to ${recipient} with subject "${subject}" and body: ${body}`,
        EMAIL_DELIVERY_AGENT_ID
      )
      if (result.success) {
        setSendResult(result.response)
      }
    } catch (error) {
      console.error('Error sending email:', error)
    } finally {
      setSending(false)
    }
  }

  const emailResult = sendResult?.result as EmailDeliveryResult | undefined

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle>Compose Outreach Email</CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <span className="text-lg">×</span>
            </Button>
          </div>
          <CardDescription>
            Template: {template.template_type} | Account: {account.name}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 space-y-4">
              <div>
                <Label htmlFor="recipient">To</Label>
                <Input
                  id="recipient"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="recipient@example.com"
                />
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="body">Message</Label>
                <Textarea
                  id="body"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={12}
                  className="font-mono text-sm"
                />
              </div>

              {sendResult && (
                <Card
                  className={`border-l-4 ${
                    emailResult?.delivery_status === 'failed'
                      ? 'border-l-red-500 bg-red-50'
                      : 'border-l-green-500 bg-green-50'
                  }`}
                >
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm">
                      {emailResult?.delivery_status === 'failed' ? 'Approval Required' : 'Email Sent'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <p className="text-sm">
                      {emailResult?.error_message || emailResult?.message_id || 'Email processed'}
                    </p>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-3">
                <Button
                  onClick={handleSend}
                  disabled={sending || !recipient || !subject || !body}
                  className="bg-[#3182ce] hover:bg-[#2c5282]"
                >
                  {sending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Outreach
                    </>
                  )}
                </Button>
                <Button variant="outline">
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button variant="outline">
                  <RotateCw className="h-4 w-4 mr-2" />
                  Regenerate
                </Button>
              </div>
            </div>

            <div className="col-span-1">
              <Card className="bg-gray-50">
                <CardHeader className="p-4">
                  <CardTitle className="text-sm">Context</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-1">Account Signals</p>
                    <div className="flex flex-wrap gap-1">
                      {account.signals.map((signal, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {signal}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-1">Personalization Notes</p>
                    <p className="text-xs text-gray-600">{template.personalization_notes}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-1">Health Score</p>
                    <HealthScoreBadge score={account.healthScore} category={account.healthCategory} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function Home() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const handleAccountClick = (account: Account) => {
    setSelectedAccount(account)
    setCurrentView('account-detail')
  }

  const handleBackToDashboard = () => {
    setSelectedAccount(null)
    setCurrentView('dashboard')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <TopHeader onSearch={setSearchQuery} />

      <main className="ml-64 mt-16 p-6">
        {currentView === 'dashboard' && <DashboardView onAccountClick={handleAccountClick} />}
        {currentView === 'account-detail' && selectedAccount && (
          <AccountDetailView account={selectedAccount} onBack={handleBackToDashboard} />
        )}
        {currentView === 'activity' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Activity Feed</h2>
            <ActivityFeed />
          </div>
        )}
        {currentView === 'accounts' && <DashboardView onAccountClick={handleAccountClick} />}
      </main>
    </div>
  )
}
