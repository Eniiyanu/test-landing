"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Brain, Eye, Bell, Phone, FileText, Monitor, Star, CheckCircle, XCircle } from "lucide-react"

export default function TestGuardLanding() {
  const [email, setEmail] = useState("")
  const [gameState, setGameState] = useState<"playing" | "success" | "wrong">("playing")
  const [draggedItem, setDraggedItem] = useState<string | null>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)

  // Animated headline effect
  const [headlineVisible, setHeadlineVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHeadlineVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallax = document.querySelectorAll(".parallax")
      parallax.forEach((element) => {
        const speed = 0.5
        const yPos = -(scrolled * speed)
        ;(element as HTMLElement).style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      alert("Thank you for joining the waitlist!")
      setEmail("")
    }
  }

  const handleDragStart = (e: React.DragEvent, item: string) => {
    setDraggedItem(item)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (draggedItem === "phone") {
      setGameState("success")
      setTimeout(() => setGameState("playing"), 3000)
    } else {
      setGameState("wrong")
      setTimeout(() => setGameState("playing"), 2000)
    }
    setDraggedItem(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">TESTGUARD</div>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-primary transition-colors">
              Home
            </a>
            <a href="#features" className="hover:text-primary transition-colors">
              Features
            </a>
            <a href="#waitlist" className="hover:text-primary transition-colors">
              Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 parallax">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background">
            {/* AI Network Animation */}
            <div className="absolute inset-0 opacity-20">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-primary rounded-full animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${2 + Math.random() * 2}s`,
                  }}
                />
              ))}
              {/* Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full">
                {[...Array(10)].map((_, i) => (
                  <line
                    key={i}
                    x1={`${Math.random() * 100}%`}
                    y1={`${Math.random() * 100}%`}
                    x2={`${Math.random() * 100}%`}
                    y2={`${Math.random() * 100}%`}
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-primary/30 animate-pulse"
                    style={{ animationDelay: `${Math.random() * 2}s` }}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1
                className={`text-5xl md:text-7xl font-bold transition-all duration-1000 ${
                  headlineVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  The Future of Proctoring is Here
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground font-medium">
                Proctoring for all forms of cheating, all the time.
              </p>

              {/* Waitlist Form */}
              <form
                onSubmit={handleWaitlistSubmit}
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto md:mx-0"
              >
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-card border-border text-foreground"
                  required
                />
                <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                  Join the Waitlist
                </Button>
              </form>
            </div>

            {/* AI Network Visualization */}
            <div className="relative h-96 md:h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl backdrop-blur-sm border border-border">
                <div className="absolute inset-4 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 bg-primary/30 rounded-full animate-pulse flex items-center justify-center">
                      <Brain className="w-16 h-16 text-primary" />
                    </div>
                    {/* Orbiting Elements */}
                    {[Eye, Bell, Monitor].map((Icon, i) => (
                      <div
                        key={i}
                        className="absolute w-12 h-12 bg-card rounded-full border border-border flex items-center justify-center animate-spin"
                        style={{
                          top: "50%",
                          left: "50%",
                          transform: `translate(-50%, -50%) rotate(${i * 120}deg) translateY(-80px) rotate(-${i * 120}deg)`,
                          animationDuration: "10s",
                          animationDelay: `${i * 0.5}s`,
                        }}
                      >
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" ref={featuresRef} className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 parallax bg-gradient-to-b from-background to-card/50" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Advanced AI Detection</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our cutting-edge technology monitors every aspect of the testing environment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="mb-6 relative">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Brain className="w-8 h-8 text-primary animate-pulse" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">AI-Powered Detection</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our AI detects subtle behavioral cues and patterns, from eye movement to keystroke rhythm, ensuring no
                  form of cheating goes unnoticed.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="mb-6 relative">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Eye className="w-8 h-8 text-primary" />
                  </div>
                  {/* Animated connections */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary/30 rounded-full animate-ping" />
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-primary/30 rounded-full animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Multi-Modal Analysis</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We simultaneously analyze video, audio, and screen activity for a comprehensive, real-time proctoring
                  view.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="mb-6 relative">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Bell className="w-8 h-8 text-primary animate-bounce" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">Real-time Alerts</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get instant alerts and detailed reports of any suspicious activity, allowing for immediate
                  intervention.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Game Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Spot the Cheater</h2>
            <p className="text-xl text-muted-foreground">
              Try our interactive demo to see how TESTGUARD detects cheating behaviors
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-card border-border p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Game Area */}
                <div className="text-center">
                  <div
                    className="relative w-64 h-64 mx-auto bg-muted/20 rounded-lg border-2 border-dashed border-border flex items-center justify-center transition-all duration-300"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                  >
                    {/* Student Avatar */}
                    <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center">
                      <div className="text-4xl">👨‍💻</div>
                    </div>

                    {/* Game State Indicators */}
                    {gameState === "success" && (
                      <div className="absolute inset-0 bg-primary/20 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-16 h-16 text-primary animate-bounce" />
                      </div>
                    )}
                    {gameState === "wrong" && (
                      <div className="absolute inset-0 bg-destructive/20 rounded-lg flex items-center justify-center">
                        <XCircle className="w-16 h-16 text-destructive animate-bounce" />
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-muted-foreground">
                    {gameState === "playing" && "Drag the cheating behavior onto the student"}
                    {gameState === "success" && "Caught! Phone usage detected 📱"}
                    {gameState === "wrong" && "Try again! Look for the phone 🔍"}
                  </p>
                </div>

                {/* Draggable Items */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold mb-4">Cheating Behaviors:</h3>

                  {[
                    { id: "phone", icon: Phone, label: "Phone Usage", correct: true },
                    { id: "notes", icon: FileText, label: "Hidden Notes", correct: false },
                    { id: "monitor", icon: Monitor, label: "Second Monitor", correct: false },
                  ].map((item) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, item.id)}
                      className="flex items-center space-x-4 p-4 bg-muted/20 rounded-lg border border-border cursor-grab hover:bg-muted/30 transition-colors active:cursor-grabbing"
                    >
                      <item.icon className="w-6 h-6 text-primary" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Trusted by Educators</h2>
            <p className="text-xl text-muted-foreground">See what institutions are saying about TESTGUARD</p>
          </div>

          {/* Flowing Testimonials */}
          <div className="relative">
            <div className="flex animate-scroll space-x-6">
              {[
                {
                  name: "Dr. Sarah Johnson",
                  company: "MIT",
                  rating: 5,
                  text: "Revolutionary proctoring technology that actually works.",
                },
                {
                  name: "Prof. Michael Chen",
                  company: "Stanford",
                  rating: 5,
                  text: "Caught cheating attempts we never would have noticed.",
                },
                {
                  name: "Lisa Rodriguez",
                  company: "Harvard",
                  rating: 5,
                  text: "The AI detection is incredibly sophisticated and accurate.",
                },
                {
                  name: "Dr. James Wilson",
                  company: "Berkeley",
                  rating: 5,
                  text: "Finally, a proctoring solution that students can't outsmart.",
                },
                {
                  name: "Prof. Emily Davis",
                  company: "Yale",
                  rating: 5,
                  text: "TESTGUARD has transformed our online testing integrity.",
                },
              ].map((testimonial, i) => (
                <Card key={i} className="min-w-80 bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-secondary fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.text}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-primary mb-4">TESTGUARD</div>
              <p className="text-muted-foreground">The future of AI-powered proctoring technology.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Demo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 TESTGUARD. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  )
}
