"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Book, 
  Code, 
  Cpu, 
  Network, 
  Shield, 
  Zap,
  ChevronRight,
  ExternalLink,
  Copy,
  CheckCircle2
} from "lucide-react"

export default function DocsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const docCategories = [
    { 
      title: "Getting Started", 
      icon: Zap, 
      description: "Quick start guides and tutorials",
      articles: ["Platform Overview", "First Device Setup", "Quick Start Guide", "Authentication"]
    },
    { 
      title: "Device Management", 
      icon: Cpu, 
      description: "Connect and manage hardware",
      articles: ["Device Registration", "Firmware Updates", "Health Monitoring", "Grouping & Tags"]
    },
    { 
      title: "AI Agents", 
      icon: Network, 
      description: "Deploy and configure AI agents",
      articles: ["Agent Types", "Deployment Guide", "Custom Training", "Performance Tuning"]
    },
    { 
      title: "API Reference", 
      icon: Code, 
      description: "Complete API documentation",
      articles: ["Authentication", "Devices API", "Agents API", "Webhooks", "Rate Limits"]
    },
    { 
      title: "Infrastructure", 
      icon: Network, 
      description: "Clusters and compute resources",
      articles: ["Cluster Setup", "GPU Management", "Scaling", "High Availability"]
    },
    { 
      title: "Security", 
      icon: Shield, 
      description: "Security best practices",
      articles: ["Data Encryption", "Access Control", "Audit Logs", "Compliance"]
    }
  ]

  const codeExamples = {
    auth: `import { ZhelezoClient } from '@zhelezo/sdk';

const client = new ZhelezoClient({
  apiKey: process.env.ZHELEZO_API_KEY,
});

// Authenticate and get session
const session = await client.auth.createSession();`,
    devices: `// List all devices
const devices = await client.devices.list({
  status: 'active',
  limit: 50,
});

// Get device details
const device = await client.devices.get('dev_abc123');

// Update device configuration
await client.devices.update('dev_abc123', {
  name: 'GPU Cluster Alpha',
  tags: ['production', 'ml-training'],
});`,
    agents: `// Deploy an AI agent
const agent = await client.agents.deploy({
  type: 'predictive-maintenance',
  targetDevices: ['dev_abc123', 'dev_xyz789'],
  config: {
    threshold: 0.85,
    interval: '5m',
  },
});

// Check agent status
const status = await agent.getStatus();`
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Documentation</h1>
        <p className="text-muted-foreground">Comprehensive guides and API reference for ZHELEZOAPP</p>
      </div>

      {/* Search */}
      <Card className="border-border/50 bg-gradient-to-r from-primary/10 to-transparent">
        <CardContent className="pt-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search documentation..." 
                className="pl-10 h-12 bg-background/80"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {docCategories.map((category, index) => (
          <Card key={index} className="border-border/50 bg-card/50 hover:border-primary/50 transition-colors cursor-pointer group">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <category.icon className="h-5 w-5 text-primary" />
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <CardTitle className="text-lg mt-2">{category.title}</CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {category.articles.slice(0, 3).map((article, i) => (
                  <li key={i} className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                    {article}
                  </li>
                ))}
                {category.articles.length > 3 && (
                  <li className="text-sm text-primary">+{category.articles.length - 3} more</li>
                )}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* API Quick Start */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>API Quick Start</CardTitle>
              <CardDescription>Get up and running with the ZHELEZOAPP SDK</CardDescription>
            </div>
            <Badge variant="outline">v2.4.0</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Installation */}
          <div>
            <h3 className="font-medium mb-2">Installation</h3>
            <div className="relative">
              <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                <code>npm install @zhelezo/sdk</code>
              </pre>
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2"
                onClick={() => copyCode('npm install @zhelezo/sdk', 'install')}
              >
                {copiedCode === 'install' ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Authentication */}
          <div>
            <h3 className="font-medium mb-2">Authentication</h3>
            <div className="relative">
              <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                <code className="text-muted-foreground">{codeExamples.auth}</code>
              </pre>
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2"
                onClick={() => copyCode(codeExamples.auth, 'auth')}
              >
                {copiedCode === 'auth' ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Device Management */}
          <div>
            <h3 className="font-medium mb-2">Device Management</h3>
            <div className="relative">
              <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                <code className="text-muted-foreground">{codeExamples.devices}</code>
              </pre>
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2"
                onClick={() => copyCode(codeExamples.devices, 'devices')}
              >
                {copiedCode === 'devices' ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* AI Agents */}
          <div>
            <h3 className="font-medium mb-2">AI Agent Deployment</h3>
            <div className="relative">
              <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-sm">
                <code className="text-muted-foreground">{codeExamples.agents}</code>
              </pre>
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2"
                onClick={() => copyCode(codeExamples.agents, 'agents')}
              >
                {copiedCode === 'agents' ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="flex gap-4">
            <Button>
              <Book className="mr-2 h-4 w-4" />
              Full API Reference
            </Button>
            <Button variant="outline">
              <ExternalLink className="mr-2 h-4 w-4" />
              View on GitHub
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Popular Articles */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Popular Articles</CardTitle>
          <CardDescription>Most viewed documentation pages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { title: "Setting up your first GPU cluster", views: "12.4k views", category: "Infrastructure" },
              { title: "Deploying predictive maintenance agents", views: "8.2k views", category: "AI Agents" },
              { title: "Webhook configuration guide", views: "6.7k views", category: "API" },
              { title: "Best practices for device monitoring", views: "5.9k views", category: "Devices" },
              { title: "Understanding usage-based billing", views: "5.1k views", category: "Billing" },
              { title: "Security and compliance overview", views: "4.8k views", category: "Security" }
            ].map((article, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer">
                <div>
                  <p className="font-medium">{article.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{article.category}</Badge>
                    <span className="text-xs text-muted-foreground">{article.views}</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
