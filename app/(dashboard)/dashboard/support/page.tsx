"use client"

import { useState } from "react"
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
  const [searchQuery, setSearchQuery] = useState("")

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        { q: "How do I connect my first device?", a: "Navigate to Devices > Add Device and follow the setup wizard." },
        { q: "What are the minimum system requirements?", a: "Devices need stable internet and support for our agent protocol." },
        { q: "How do I invite team members?", a: "Go to Settings > Team and click 'Invite Member'." }
      ]
    },
    {
      category: "AI Agents",
      questions: [
        { q: "How do I deploy an AI agent?", a: "Select an agent from the marketplace or create custom from AI Agents page." },
        { q: "Can I train custom models?", a: "Yes, Enterprise plans support custom model training and fine-tuning." },
        { q: "What is the difference between agent types?", a: "Monitoring agents observe, Optimization agents adjust, Predictive agents forecast." }
      ]
    },
    {
      category: "Billing",
      questions: [
        { q: "How is usage calculated?", a: "Based on device count, compute hours, and data processed per month." },
        { q: "Can I upgrade mid-cycle?", a: "Yes, upgrades are prorated and take effect immediately." },
        { q: "What payment methods are accepted?", a: "We accept all major credit cards, ACH, and wire transfers for Enterprise." }
      ]
    }
  ]

  const tickets = [
    { id: "TKT-2847", subject: "GPU cluster connectivity issues", status: "open", priority: "high", created: "2 hours ago", updated: "30 mins ago" },
    { id: "TKT-2845", subject: "API rate limit questions", status: "in-progress", priority: "medium", created: "1 day ago", updated: "4 hours ago" },
    { id: "TKT-2841", subject: "Billing clarification for Q1", status: "resolved", priority: "low", created: "3 days ago", updated: "2 days ago" },
    { id: "TKT-2838", subject: "Custom agent deployment help", status: "resolved", priority: "medium", created: "5 days ago", updated: "4 days ago" }
  ]

  const resources = [
    { title: "Getting Started Guide", description: "Complete walkthrough for new users", icon: Book, link: "#" },
    { title: "API Documentation", description: "Full API reference and examples", icon: FileText, link: "#" },
    { title: "Video Tutorials", description: "Step-by-step video guides", icon: Video, link: "#" },
    { title: "Community Forum", description: "Connect with other users", icon: Users, link: "#" },
    { title: "Best Practices", description: "Optimization tips and patterns", icon: Zap, link: "#" },
    { title: "Release Notes", description: "Latest updates and changes", icon: FileText, link: "#" }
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
        <h1 className="text-2xl font-semibold text-foreground">Support Center</h1>
        <p className="text-muted-foreground">Get help, find answers, and contact our support team</p>
      </div>

      {/* Search */}
      <Card className="border-border/50 bg-gradient-to-r from-primary/10 to-primary/5">
        <CardContent className="pt-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-xl font-semibold">How can we help you today?</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search for help articles, FAQs, or documentation..." 
                className="pl-10 h-12 bg-background/80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              <span className="text-muted-foreground">Popular:</span>
              <Button variant="link" className="h-auto p-0 text-primary">Connect device</Button>
              <Button variant="link" className="h-auto p-0 text-primary">Deploy agent</Button>
              <Button variant="link" className="h-auto p-0 text-primary">API authentication</Button>
              <Button variant="link" className="h-auto p-0 text-primary">Billing</Button>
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
                <h3 className="font-semibold">Live Chat</h3>
                <p className="text-sm text-muted-foreground">Chat with support team</p>
                <Badge variant="outline" className="mt-1 text-green-400 border-green-500/30">Online</Badge>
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
                <h3 className="font-semibold">Email Support</h3>
                <p className="text-sm text-muted-foreground">support@zhelezoapp.com</p>
                <p className="text-xs text-muted-foreground mt-1">Response within 24h</p>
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
                <h3 className="font-semibold">Phone Support</h3>
                <p className="text-sm text-muted-foreground">+1 (888) 555-ZHEL</p>
                <p className="text-xs text-muted-foreground mt-1">Enterprise plan only</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tickets" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="tickets" className="gap-2">
            <MessageCircle className="h-4 w-4" />
            My Tickets
          </TabsTrigger>
          <TabsTrigger value="faq" className="gap-2">
            <HelpCircle className="h-4 w-4" />
            FAQ
          </TabsTrigger>
          <TabsTrigger value="resources" className="gap-2">
            <Book className="h-4 w-4" />
            Resources
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tickets" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Support Tickets</CardTitle>
                <CardDescription>View and manage your support requests</CardDescription>
              </div>
              <Button>
                <MessageCircle className="mr-2 h-4 w-4" />
                New Ticket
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
              <CardTitle>Submit a New Ticket</CardTitle>
              <CardDescription>Describe your issue and we&apos;ll get back to you as soon as possible</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Technical Issue</SelectItem>
                      <SelectItem value="billing">Billing Question</SelectItem>
                      <SelectItem value="feature">Feature Request</SelectItem>
                      <SelectItem value="account">Account Issue</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - General question</SelectItem>
                      <SelectItem value="medium">Medium - Issue affecting work</SelectItem>
                      <SelectItem value="high">High - Service impaired</SelectItem>
                      <SelectItem value="critical">Critical - Service down</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Brief description of your issue" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea 
                  id="description" 
                  className="w-full min-h-[150px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Please provide as much detail as possible, including steps to reproduce the issue, error messages, and any relevant context..."
                />
              </div>

              <div className="flex justify-end">
                <Button>Submit Ticket</Button>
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
              <CardTitle>System Status</CardTitle>
              <CardDescription>Current status of ZHELEZOAPP services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "API Services", status: "operational" },
                  { name: "Dashboard", status: "operational" },
                  { name: "Device Management", status: "operational" },
                  { name: "AI Inference", status: "operational" },
                  { name: "Data Processing", status: "operational" }
                ].map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/20">
                    <span>{service.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-sm text-green-400">Operational</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Full Status Page
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
