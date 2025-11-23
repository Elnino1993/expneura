"use client"

import { useState } from "react"
import { Search, Heart, ExternalLink, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const categories = [
  "All",
  "DeFi",
  "Lending",
  "LST",
  "Aggregator",
  "Vault",
  "Perp",
  "Bridge",
  "Infra",
  "Launchpad",
  "Wallet",
  "NFT",
  "GameFi",
  "SocialFi",
  "AI",
  "Others",
]

const projects: Array<{
  id: number
  name: string
  description: string
  logo: string
  category: string
  website: string
  twitter: string
  discord: string
}> = [
  {
    id: 1,
    name: "Zotto",
    description: "veDEX combining DEX, Perp DEX & Launchpad; AI-native agents + automated strategies.",
    logo: "/zotto-logo.jpg",
    category: "DeFi",
    website: "https://neuraverse.neuraprotocol.io/?section=zotto",
    twitter: "https://x.com/zottoHQ",
    discord: "https://discord.com/invite/YhChYfbSUW",
  },
  {
    id: 2,
    name: "Genera",
    description: "Genera is Neura's core money market for deep liquidity; vote-escrowed interest-rate governance.",
    logo: "/genera-logo.jpg",
    category: "DeFi",
    website: "https://genera.finance/",
    twitter: "https://x.com/GeneraProtocol",
    discord: "",
  },
  {
    id: 3,
    name: "Quantara",
    description: "Next-gen perp DEX with dynamic liquidity pools.",
    logo: "/quantara-logo.png",
    category: "DeFi",
    website: "https://app.quantara.gg/#/trade",
    twitter: "https://x.com/Quantara_gg",
    discord: "https://discord.gg/KZbvk6wy",
  },
  {
    id: 4,
    name: "SYNAPSE",
    description: "The AI predictive market | Built to keep you winning",
    logo: "/synapse-logo.png",
    category: "Others",
    website: "https://www.synapsemarkets.gg/",
    twitter: "https://x.com/Synapse_Markets",
    discord: "",
  },
  {
    id: 5,
    name: "Neura Knights",
    description: "Web3's pixel RPG x CCG game. Battles, airdrops, and glory awaits.",
    logo: "/images/ysrcyxbt-400x400.png",
    category: "GameFi",
    website: "https://www.neuraknights.gg?startparam=hnl1kyg5di7g0hpe4jpca02t",
    twitter: "https://x.com/neura_knights",
    discord: "",
  },
]

export function EcosystemDirectory() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [watchlist, setWatchlist] = useState<Set<number>>(new Set())

  const toggleWatchlist = (projectId: number) => {
    setWatchlist((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(projectId)) {
        newSet.delete(projectId)
      } else {
        newSet.add(projectId)
      }
      return newSet
    })
  }

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      <header className="relative overflow-hidden border-b border-primary/20 bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,255,180,0.08),transparent_50%)]" />
        <div className="container relative mx-auto px-4 py-20 text-center md:py-28">
          <h1 className="mb-6 font-sans text-5xl font-bold uppercase tracking-tight whitespace-nowrap md:text-7xl lg:text-8xl">
            EXPLORE <span className="text-primary">NEURA</span> ECOSYSTEM
          </h1>
          <p className="mb-8 text-muted-foreground text-balance text-lg md:text-xl">
            Discover the future of decentralized finance
          </p>
          <p className="mb-8 text-sm text-muted-foreground">
            Created by{" "}
            <a
              href="https://x.com/OxVentura"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              OxVentura
            </a>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 py-6 text-base uppercase tracking-wide"
                >
                  List Your Project
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-card border-primary/20">
                <DialogHeader>
                  <DialogTitle className="text-xl">Submit Your Project</DialogTitle>
                </DialogHeader>
                <div className="pt-4 space-y-3 text-sm text-muted-foreground">
                  <div>To list your project in the Neura Ecosystem Directory, please reply to this post:</div>
                  <a
                    href="https://x.com/OxVentura/status/1982794236094255557"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-primary hover:underline font-medium break-all"
                  >
                    https://x.com/OxVentura/status/1982794236094255557
                  </a>
                  <div className="pt-2">
                    <div className="font-semibold mb-2">Include the following information:</div>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Logo</li>
                      <li>Name</li>
                      <li>Category</li>
                      <li>Description</li>
                      <li>Link</li>
                      <li>Twitter</li>
                      <li>Discord</li>
                    </ul>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold">
              ALL PROJECTS <span className="text-primary">({projects.length})</span>
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-80 pl-9 bg-background border-border focus:border-primary"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`cursor-pointer px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-all hover:scale-105 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "border-border hover:border-primary hover:text-primary"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group bg-card border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
            >
              <CardContent className="p-6 flex flex-col h-full">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 overflow-hidden rounded-lg bg-muted border border-border group-hover:border-primary/50 transition-colors">
                      <img
                        src={project.logo || "/placeholder.svg"}
                        alt={project.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                      <Badge
                        variant="secondary"
                        className="mt-2 text-xs font-semibold uppercase bg-muted border border-border"
                      >
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleWatchlist(project.id)}
                    className="rounded-full p-2 hover:bg-primary/10 transition-colors"
                    aria-label="Add to watchlist"
                  >
                    <Heart
                      className={`h-5 w-5 transition-all ${
                        watchlist.has(project.id)
                          ? "fill-primary text-primary scale-110"
                          : "text-muted-foreground hover:text-primary"
                      }`}
                    />
                  </button>
                </div>

                <p className="mb-6 text-sm text-muted-foreground leading-relaxed flex-grow">{project.description}</p>

                <div className="flex items-center justify-end gap-2 mt-auto">
                  {project.twitter && (
                    <a
                      href={project.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-2 hover:bg-primary/10 transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
                    </a>
                  )}
                  {project.discord && (
                    <a
                      href={project.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-2 hover:bg-primary/10 transition-colors"
                      aria-label="Discord"
                    >
                      <svg
                        className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.076.076 0 0 0 .084.028a14.09 14.09 0 0 0 1.226-1.994a.077.077 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
                      </svg>
                    </a>
                  )}
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-2 hover:bg-primary/10 transition-colors"
                      aria-label="Visit website"
                    >
                      <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-muted-foreground text-lg">{"No projects found matching your criteria."}</p>
          </div>
        )}

        {filteredProjects.length > 0 && (
          <div className="mt-12 text-center">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold uppercase tracking-wide bg-transparent"
            >
              Load More
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
